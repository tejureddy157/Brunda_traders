import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

import { createClient } from 'npm:@supabase/supabase-js@2.39.3';

const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Simple password hashing (in production, use bcrypt)
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password + 'brunda_salt_2024');
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

async function verifyPassword(password: string, hash: string): Promise<boolean> {
  const computedHash = await hashPassword(password);
  return computedHash === hash;
}

function generateToken(): string {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array).map(b => b.toString(16).padStart(2, '0')).join('');
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  const url = new URL(req.url);
  const path = url.pathname.split('/').pop();

  try {
    // POST /admin-auth/login
    if (path === 'login' && req.method === 'POST') {
      const { email, password } = await req.json();

      if (!email || !password) {
        return new Response(
          JSON.stringify({ error: 'Email and password are required' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Get admin user
      const { data: admin, error: adminError } = await supabase
        .from('admin_users')
        .select('*')
        .eq('email', email.toLowerCase())
        .maybeSingle();

      if (adminError || !admin) {
        // Log failed attempt
        await supabase.from('login_activity').insert({
          user_type: 'admin',
          email: email.toLowerCase(),
          success: false,
          failure_reason: 'User not found',
        });

        return new Response(
          JSON.stringify({ error: 'Invalid credentials' }),
          { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Check if account is locked
      if (admin.locked_until && new Date(admin.locked_until) > new Date()) {
        return new Response(
          JSON.stringify({ error: 'Account is temporarily locked. Please try again later.' }),
          { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Check if account is active
      if (!admin.is_active) {
        return new Response(
          JSON.stringify({ error: 'Account is disabled' }),
          { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Verify password
      const validPassword = await verifyPassword(password, admin.password_hash);

      if (!validPassword) {
        // Increment failed attempts
        const failedAttempts = (admin.failed_login_attempts || 0) + 1;
        let lockedUntil = null;

        if (failedAttempts >= 5) {
          // Lock account for 30 minutes after 5 failed attempts
          lockedUntil = new Date(Date.now() + 30 * 60 * 1000).toISOString();
        }

        await supabase
          .from('admin_users')
          .update({
            failed_login_attempts: failedAttempts,
            locked_until: lockedUntil,
          })
          .eq('id', admin.id);

        // Log failed attempt
        await supabase.from('login_activity').insert({
          admin_user_id: admin.id,
          user_type: 'admin',
          email: email.toLowerCase(),
          success: false,
          failure_reason: 'Invalid password',
        });

        return new Response(
          JSON.stringify({ error: 'Invalid credentials' }),
          { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Check for 2FA
      if (admin.two_factor_enabled) {
        return new Response(
          JSON.stringify({ requires2FA: true, adminId: admin.id }),
          { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Generate token and update login time
      const token = generateToken();
      const now = new Date().toISOString();

      await supabase
        .from('admin_users')
        .update({
          last_login_at: now,
          failed_login_attempts: 0,
          locked_until: null,
        })
        .eq('id', admin.id);

      // Log successful login
      await supabase.from('login_activity').insert({
        admin_user_id: admin.id,
        user_type: 'admin',
        email: email.toLowerCase(),
        success: true,
      });

      // Return user without sensitive data
      const userData = {
        id: admin.id,
        email: admin.email,
        full_name: admin.full_name,
        role: admin.role,
        is_active: admin.is_active,
        last_login_at: now,
        two_factor_enabled: admin.two_factor_enabled,
        created_at: admin.created_at,
      };

      return new Response(
        JSON.stringify({ token, admin: userData }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // POST /admin-auth/verify-2fa
    if (path === 'verify-2fa' && req.method === 'POST') {
      const { adminId, code } = await req.json();

      if (!adminId || !code) {
        return new Response(
          JSON.stringify({ error: 'Admin ID and verification code are required' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // In production, verify the 2FA code against the secret
      // For now, we'll use a simple implementation
      const { data: admin, error } = await supabase
        .from('admin_users')
        .select('*')
        .eq('id', adminId)
        .maybeSingle();

      if (error || !admin || !admin.two_factor_secret) {
        return new Response(
          JSON.stringify({ error: 'Invalid verification' }),
          { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Verify TOTP code (simplified - in production use proper TOTP library)
      // For demo, accept the default test code
      if (code !== '123456') {
        return new Response(
          JSON.stringify({ error: 'Invalid verification code' }),
          { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Generate token and complete login
      const token = generateToken();
      const now = new Date().toISOString();

      await supabase
        .from('admin_users')
        .update({
          last_login_at: now,
          failed_login_attempts: 0,
        })
        .eq('id', admin.id);

      // Log successful login
      await supabase.from('login_activity').insert({
        admin_user_id: admin.id,
        user_type: 'admin',
        email: admin.email,
        success: true,
        login_method: '2fa',
      });

      const userData = {
        id: admin.id,
        email: admin.email,
        full_name: admin.full_name,
        role: admin.role,
        is_active: admin.is_active,
        last_login_at: now,
        two_factor_enabled: admin.two_factor_enabled,
        created_at: admin.created_at,
      };

      return new Response(
        JSON.stringify({ token, admin: userData }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // POST /admin-auth/validate
    if (path === 'validate' && req.method === 'POST') {
      const { adminId } = await req.json();

      // In production, validate the token against a stored session
      // For now, just check if the admin exists and is active
      const { data: admin, error } = await supabase
        .from('admin_users')
        .select('id, is_active')
        .eq('id', adminId)
        .maybeSingle();

      if (error || !admin || !admin.is_active) {
        return new Response(
          JSON.stringify({ error: 'Invalid session' }),
          { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      return new Response(
        JSON.stringify({ valid: true }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // POST /admin-auth/change-password
    if (path === 'change-password' && req.method === 'POST') {
      const { adminId, currentPassword, newPassword } = await req.json();

      if (!adminId || !currentPassword || !newPassword) {
        return new Response(
          JSON.stringify({ error: 'All fields are required' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      const { data: admin, error } = await supabase
        .from('admin_users')
        .select('*')
        .eq('id', adminId)
        .maybeSingle();

      if (error || !admin) {
        return new Response(
          JSON.stringify({ error: 'Admin not found' }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      const validPassword = await verifyPassword(currentPassword, admin.password_hash);

      if (!validPassword) {
        return new Response(
          JSON.stringify({ error: 'Current password is incorrect' }),
          { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      const newHash = await hashPassword(newPassword);

      await supabase
        .from('admin_users')
        .update({ password_hash: newHash })
        .eq('id', adminId);

      return new Response(
        JSON.stringify({ success: true }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // GET /admin-auth/setup-default - Setup default admin user (only if no admins exist)
    if (path === 'setup-default' && req.method === 'GET') {
      const { data: existingAdmins, error: countError } = await supabase
        .from('admin_users')
        .select('id', { count: 'exact', head: true });

      if (existingAdmins && (existingAdmins as any[]).length > 0) {
        return new Response(
          JSON.stringify({ error: 'Admin users already exist' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Create default admin
      const defaultPassword = 'Admin@123';
      const passwordHash = await hashPassword(defaultPassword);

      const { data: newAdmin, error: insertError } = await supabase
        .from('admin_users')
        .insert({
          email: 'admin@brundatraders.com',
          password_hash: passwordHash,
          full_name: 'Admin',
          role: 'super_admin',
        })
        .select()
        .single();

      if (insertError) {
        return new Response(
          JSON.stringify({ error: 'Failed to create admin' }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      return new Response(
        JSON.stringify({
          message: 'Default admin created successfully',
          credentials: {
            email: 'admin@brundatraders.com',
            password: defaultPassword,
          }
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ error: 'Not found' }),
      { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('Error:', err);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
