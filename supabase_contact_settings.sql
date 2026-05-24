-- 1. Create Contact Settings table
CREATE TABLE IF NOT EXISTS contact_settings (
  id INT PRIMARY KEY DEFAULT 1,
  whatsapp TEXT,
  phone TEXT,
  email TEXT
);

-- 2. Insert initial data if not exists
INSERT INTO contact_settings (id, whatsapp, phone, email) 
VALUES (1, '6281234567890', '+6281234567890', 'info@dartek.co.id')
ON CONFLICT (id) DO NOTHING;

-- 3. Policy
ALTER TABLE contact_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read contacts" ON contact_settings FOR SELECT USING (true);
CREATE POLICY "Admin manage contacts" ON contact_settings USING (auth.role() = 'authenticated');
