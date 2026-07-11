/*
# Admin Portal Schema for M/s Brunda Traders

## Overview
Complete enterprise admin portal database schema.

## New Tables
- admin_profiles: marks Supabase auth users as admins
- products: product catalog with stock and pricing
- customers: customer directory
- orders / order_items: order management
- inventory_history: stock audit trail
- notifications: real-time notification store
- site_content: CMS key-value store
- business_settings: business configuration
- audit_logs: admin action log

## Security
RLS enabled on every table. is_admin() helper function created after admin_profiles table.
Public tables (products, site_content) readable by anon for customer website.
*/

-- ─────────────────────────────────────────────────────────
-- Table: admin_profiles (must be created before is_admin())
-- ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS admin_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT 'Admin',
  role text NOT NULL DEFAULT 'owner',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE admin_profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_select_profiles" ON admin_profiles;
CREATE POLICY "admin_select_profiles" ON admin_profiles FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "admin_insert_profiles" ON admin_profiles;
CREATE POLICY "admin_insert_profiles" ON admin_profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

-- ─────────────────────────────────────────────────────────
-- Helper: is_admin() — created after admin_profiles exists
-- ─────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1 FROM admin_profiles
    WHERE user_id = auth.uid()
  );
$$;

-- ─────────────────────────────────────────────────────────
-- Table: products
-- ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  brand text NOT NULL,
  category text NOT NULL DEFAULT 'Rice',
  description text,
  image_url text,
  sku text UNIQUE,
  retail_price numeric(10,2) NOT NULL DEFAULT 0,
  wholesale_price numeric(10,2) NOT NULL DEFAULT 0,
  original_price numeric(10,2) NOT NULL DEFAULT 0,
  stock_quantity integer NOT NULL DEFAULT 0,
  reserved_stock integer NOT NULL DEFAULT 0,
  min_stock_level integer NOT NULL DEFAULT 10,
  weight_variants jsonb DEFAULT '[]'::jsonb,
  tags text[] DEFAULT '{}',
  featured boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'published' CHECK (status IN ('draft','published','archived','hidden')),
  badge text,
  variety text,
  weight text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_products" ON products;
CREATE POLICY "anon_select_products" ON products FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_products" ON products;
CREATE POLICY "admin_insert_products" ON products FOR INSERT
  TO authenticated WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_update_products" ON products;
CREATE POLICY "admin_update_products" ON products FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_products" ON products;
CREATE POLICY "admin_delete_products" ON products FOR DELETE
  TO authenticated USING (is_admin());

-- ─────────────────────────────────────────────────────────
-- Table: customers
-- ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  address text,
  customer_type text NOT NULL DEFAULT 'retail' CHECK (customer_type IN ('retail','wholesale')),
  total_orders integer NOT NULL DEFAULT 0,
  lifetime_spending numeric(12,2) NOT NULL DEFAULT 0,
  last_purchase_at timestamptz,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','blocked')),
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_select_customers" ON customers;
CREATE POLICY "admin_select_customers" ON customers FOR SELECT
  TO authenticated USING (is_admin());

DROP POLICY IF EXISTS "anon_insert_customers" ON customers;
CREATE POLICY "anon_insert_customers" ON customers FOR INSERT
  TO anon WITH CHECK (true);

DROP POLICY IF EXISTS "admin_insert_customers" ON customers;
CREATE POLICY "admin_insert_customers" ON customers FOR INSERT
  TO authenticated WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_update_customers" ON customers;
CREATE POLICY "admin_update_customers" ON customers FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_customers" ON customers;
CREATE POLICY "admin_delete_customers" ON customers FOR DELETE
  TO authenticated USING (is_admin());

-- ─────────────────────────────────────────────────────────
-- Table: orders
-- ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text UNIQUE NOT NULL DEFAULT ('ORD-' || UPPER(SUBSTRING(gen_random_uuid()::text, 1, 8))),
  customer_id uuid REFERENCES customers(id) ON DELETE SET NULL,
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  customer_email text,
  customer_address text,
  source text NOT NULL DEFAULT 'website' CHECK (source IN ('website','whatsapp','phone','retail')),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','accepted','preparing','packed','dispatched','delivered','cancelled')),
  payment_status text NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending','paid','partial','refunded')),
  subtotal numeric(12,2) NOT NULL DEFAULT 0,
  delivery_charges numeric(10,2) NOT NULL DEFAULT 0,
  tax_amount numeric(10,2) NOT NULL DEFAULT 0,
  total_amount numeric(12,2) NOT NULL DEFAULT 0,
  notes text,
  whatsapp_notified boolean NOT NULL DEFAULT false,
  email_notified boolean NOT NULL DEFAULT false,
  delivered_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_select_orders" ON orders;
CREATE POLICY "admin_select_orders" ON orders FOR SELECT
  TO authenticated USING (is_admin());

DROP POLICY IF EXISTS "anon_insert_orders" ON orders;
CREATE POLICY "anon_insert_orders" ON orders FOR INSERT
  TO anon WITH CHECK (true);

DROP POLICY IF EXISTS "admin_insert_orders" ON orders;
CREATE POLICY "admin_insert_orders" ON orders FOR INSERT
  TO authenticated WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_update_orders" ON orders;
CREATE POLICY "admin_update_orders" ON orders FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_orders" ON orders;
CREATE POLICY "admin_delete_orders" ON orders FOR DELETE
  TO authenticated USING (is_admin());

-- ─────────────────────────────────────────────────────────
-- Table: order_items
-- ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES products(id) ON DELETE SET NULL,
  product_name text NOT NULL,
  product_sku text,
  quantity integer NOT NULL DEFAULT 1,
  unit_price numeric(10,2) NOT NULL DEFAULT 0,
  total_price numeric(12,2) NOT NULL DEFAULT 0,
  weight text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_select_order_items" ON order_items;
CREATE POLICY "admin_select_order_items" ON order_items FOR SELECT
  TO authenticated USING (is_admin());

DROP POLICY IF EXISTS "anon_insert_order_items" ON order_items;
CREATE POLICY "anon_insert_order_items" ON order_items FOR INSERT
  TO anon WITH CHECK (true);

DROP POLICY IF EXISTS "admin_insert_order_items" ON order_items;
CREATE POLICY "admin_insert_order_items" ON order_items FOR INSERT
  TO authenticated WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_update_order_items" ON order_items;
CREATE POLICY "admin_update_order_items" ON order_items FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_order_items" ON order_items;
CREATE POLICY "admin_delete_order_items" ON order_items FOR DELETE
  TO authenticated USING (is_admin());

-- ─────────────────────────────────────────────────────────
-- Table: inventory_history
-- ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS inventory_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  product_name text NOT NULL,
  change_type text NOT NULL CHECK (change_type IN ('add','remove','adjust','sale','return')),
  quantity_before integer NOT NULL,
  quantity_change integer NOT NULL,
  quantity_after integer NOT NULL,
  reason text,
  actor_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE inventory_history ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_select_inventory" ON inventory_history;
CREATE POLICY "admin_select_inventory" ON inventory_history FOR SELECT
  TO authenticated USING (is_admin());

DROP POLICY IF EXISTS "admin_insert_inventory" ON inventory_history;
CREATE POLICY "admin_insert_inventory" ON inventory_history FOR INSERT
  TO authenticated WITH CHECK (is_admin());

-- ─────────────────────────────────────────────────────────
-- Table: notifications
-- ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL CHECK (type IN ('new_order','low_stock','out_of_stock','new_customer','message','failed_order','system')),
  title text NOT NULL,
  message text NOT NULL,
  data jsonb DEFAULT '{}'::jsonb,
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_select_notifications" ON notifications;
CREATE POLICY "admin_select_notifications" ON notifications FOR SELECT
  TO authenticated USING (is_admin());

DROP POLICY IF EXISTS "anon_insert_notifications" ON notifications;
CREATE POLICY "anon_insert_notifications" ON notifications FOR INSERT
  TO anon WITH CHECK (true);

DROP POLICY IF EXISTS "admin_insert_notifications" ON notifications;
CREATE POLICY "admin_insert_notifications" ON notifications FOR INSERT
  TO authenticated WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_update_notifications" ON notifications;
CREATE POLICY "admin_update_notifications" ON notifications FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_notifications" ON notifications;
CREATE POLICY "admin_delete_notifications" ON notifications FOR DELETE
  TO authenticated USING (is_admin());

-- ─────────────────────────────────────────────────────────
-- Table: site_content
-- ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS site_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  label text NOT NULL,
  value text,
  content_type text NOT NULL DEFAULT 'text' CHECK (content_type IN ('text','html','json','url','boolean')),
  section text NOT NULL DEFAULT 'general',
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_site_content" ON site_content;
CREATE POLICY "anon_select_site_content" ON site_content FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_site_content" ON site_content;
CREATE POLICY "admin_insert_site_content" ON site_content FOR INSERT
  TO authenticated WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_update_site_content" ON site_content;
CREATE POLICY "admin_update_site_content" ON site_content FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_site_content" ON site_content;
CREATE POLICY "admin_delete_site_content" ON site_content FOR DELETE
  TO authenticated USING (is_admin());

-- ─────────────────────────────────────────────────────────
-- Table: business_settings
-- ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS business_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  label text NOT NULL,
  value text,
  category text NOT NULL DEFAULT 'general',
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE business_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_select_business_settings" ON business_settings;
CREATE POLICY "admin_select_business_settings" ON business_settings FOR SELECT
  TO authenticated USING (is_admin());

DROP POLICY IF EXISTS "admin_insert_business_settings" ON business_settings;
CREATE POLICY "admin_insert_business_settings" ON business_settings FOR INSERT
  TO authenticated WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_update_business_settings" ON business_settings;
CREATE POLICY "admin_update_business_settings" ON business_settings FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

-- ─────────────────────────────────────────────────────────
-- Table: audit_logs
-- ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  action text NOT NULL,
  resource_type text,
  resource_id text,
  details jsonb DEFAULT '{}'::jsonb,
  ip_address text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_select_audit_logs" ON audit_logs;
CREATE POLICY "admin_select_audit_logs" ON audit_logs FOR SELECT
  TO authenticated USING (is_admin());

DROP POLICY IF EXISTS "admin_insert_audit_logs" ON audit_logs;
CREATE POLICY "admin_insert_audit_logs" ON audit_logs FOR INSERT
  TO authenticated WITH CHECK (is_admin());

-- ─────────────────────────────────────────────────────────
-- Indexes
-- ─────────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_customer_id ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_inventory_history_product_id ON inventory_history(product_id);
CREATE INDEX IF NOT EXISTS idx_notifications_read ON notifications(read);
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON notifications(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);
CREATE INDEX IF NOT EXISTS idx_customers_phone ON customers(phone);

-- ─────────────────────────────────────────────────────────
-- Seed: business settings
-- ─────────────────────────────────────────────────────────
INSERT INTO business_settings (key, label, value, category) VALUES
  ('business_name', 'Business Name', 'M/s. Brunda Traders', 'general'),
  ('gst_number', 'GST Number', '29XXXXX0000X1ZX', 'legal'),
  ('fssai_license', 'FSSAI License No.', '11220305000031', 'legal'),
  ('phone_primary', 'Primary Phone', '+91 95382 23311', 'contact'),
  ('phone_secondary', 'Secondary Phone', '+91 94401 94431', 'contact'),
  ('email_primary', 'Primary Email', 'blybruntr@gmail.com', 'contact'),
  ('whatsapp_number', 'WhatsApp Number', '919538223311', 'contact'),
  ('address_marketing', 'Marketing Address', 'Reddy Street, B.D. Halli - 583 117, Ballari', 'address'),
  ('address_mill', 'Mill Address', '#4A/2, Kannekal Road, Near Bypass, Ballari - 583 102', 'address'),
  ('delivery_charge_local', 'Local Delivery Charge (₹)', '200', 'pricing'),
  ('delivery_charge_outstation', 'Outstation Delivery Charge (₹)', '500', 'pricing'),
  ('tax_rate', 'Tax Rate (%)', '5', 'pricing'),
  ('upi_id', 'UPI ID', 'blybruntr@upi', 'payment')
ON CONFLICT (key) DO NOTHING;

-- ─────────────────────────────────────────────────────────
-- Seed: site content
-- ─────────────────────────────────────────────────────────
INSERT INTO site_content (key, label, value, section, content_type) VALUES
  ('hero_title', 'Hero Title', 'Premium Rice From Farm to Your Table', 'hero', 'text'),
  ('hero_subtitle', 'Hero Subtitle', 'M/s. Brunda Traders brings you the finest quality rice — naturally grown, carefully processed, and packed fresh.', 'hero', 'text'),
  ('about_title', 'About Title', 'Trusted Since Generations — M/s. Brunda Traders', 'about', 'text'),
  ('about_body', 'About Body', 'Founded in Ballari, Karnataka, M/s. Brunda Traders (YPR & Sons) has been synonymous with premium quality rice for over two decades.', 'about', 'text'),
  ('contact_phone', 'Contact Phone', '+91 95382 23311', 'contact', 'text'),
  ('contact_email', 'Contact Email', 'blybruntr@gmail.com', 'contact', 'text'),
  ('contact_address', 'Contact Address', 'Reddy Street, B.D. Halli - 583 117, Ballari', 'contact', 'text'),
  ('social_facebook', 'Facebook URL', '#', 'social', 'url'),
  ('social_instagram', 'Instagram URL', '#', 'social', 'url'),
  ('privacy_policy', 'Privacy Policy', 'Your privacy is important to us.', 'legal', 'html'),
  ('terms_conditions', 'Terms & Conditions', 'By using our services, you agree to these terms.', 'legal', 'html')
ON CONFLICT (key) DO NOTHING;

-- ─────────────────────────────────────────────────────────
-- Seed: products
-- ─────────────────────────────────────────────────────────
INSERT INTO products (name, brand, category, description, image_url, sku, retail_price, wholesale_price, original_price, stock_quantity, min_stock_level, weight, variety, badge, status, featured)
VALUES
  ('Bullet Brand Premium', 'Bullet Brand', 'Jeera Rice',
   'Premium Gold quality Lachkari Wada Kolam Jeera Rice with a distinctive aroma and perfect texture. Silver-coated 4D packaging ensures freshness.',
   '/images/products/6.jpeg', 'BB-JR-26KG', 1849, 1650, 2100, 150, 20, '26 kg',
   'Jai Shree Ram Gold Lachkari Wada Kolam Jeera Rice', 'New Silver Coated 4D Pack', 'published', true),
  ('Brunda Bullet', 'Brunda Bullet', 'Jeera Rice',
   'The Healthy Rice — Brunda Bullet Lachkari Kolam Jeera Rice. Fine quality grains with a signature taste perfect for all seasons.',
   '/images/products/5.jpeg', 'BR-JR-25KG', 1749, 1550, 1999, 200, 20, '25 kg',
   'Lachkari Kolam Rice — Jeera Rice', 'Value For Money', 'published', true),
  ('Life Line', 'Life Line', 'Sona Masoori',
   'Life Line Sona Masoori Rice — The Healthy Rice. Rich aroma, original taste, and 100% pure quality.',
   '/images/products/4.jpeg', 'LL-SM-26KG', 1649, 1450, 1850, 8, 20, '26 kg',
   'Sona Masoori Rice', 'Bestseller', 'published', true),
  ('Brunda Gold', 'Brunda Gold', 'Sona Masoori',
   'Brunda Gold Sona Masoori — The Healthy Rice. Premium quality grains with fine texture.',
   '/images/products/3.jpeg', 'BG-SM-26KG', 1699, 1500, 1950, 0, 20, '26 kg',
   'Sona Masoori Rice', 'Premium Quality', 'published', true)
ON CONFLICT (sku) DO NOTHING;

-- ─────────────────────────────────────────────────────────
-- Seed: sample notifications
-- ─────────────────────────────────────────────────────────
INSERT INTO notifications (type, title, message, data) VALUES
  ('low_stock', 'Low Stock Alert', 'Life Line (LL-SM-26KG) stock is below minimum level (8 bags remaining)', '{"product_sku":"LL-SM-26KG","stock":8}'),
  ('out_of_stock', 'Out of Stock', 'Brunda Gold (BG-SM-26KG) is out of stock', '{"product_sku":"BG-SM-26KG","stock":0}'),
  ('system', 'Admin Portal Ready', 'Your enterprise admin portal has been set up successfully.', '{}');
