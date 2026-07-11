-- WhatsApp Orders table
CREATE TABLE IF NOT EXISTS whatsapp_orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT,
  customer_address TEXT NOT NULL,
  customer_city TEXT NOT NULL,
  customer_state TEXT DEFAULT 'Karnataka',
  customer_pincode TEXT NOT NULL,
  business_name TEXT,
  gst_number TEXT,
  order_notes TEXT,
  subtotal_amount DECIMAL(10,2) NOT NULL,
  delivery_charges DECIMAL(10,2) DEFAULT 0,
  total_amount DECIMAL(10,2) NOT NULL,
  order_status TEXT DEFAULT 'waiting_whatsapp_confirmation',
  payment_status TEXT DEFAULT 'pending',
  items JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  confirmed_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ
);

-- Enable RLS
ALTER TABLE whatsapp_orders ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (since customers place orders without auth)
CREATE POLICY "anyone_can_insert_orders" ON whatsapp_orders
  FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE POLICY "anyone_can_read_orders_by_phone" ON whatsapp_orders
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "admin_can_update_orders" ON whatsapp_orders
  FOR UPDATE TO authenticated USING (EXISTS (
    SELECT 1 FROM admin_profiles WHERE id = auth.uid()
  ));

-- Create index for faster lookups
CREATE INDEX idx_whatsapp_orders_phone ON whatsapp_orders(customer_phone);
CREATE INDEX idx_whatsapp_orders_status ON whatsapp_orders(order_status);
CREATE INDEX idx_whatsapp_orders_created ON whatsapp_orders(created_at DESC);
