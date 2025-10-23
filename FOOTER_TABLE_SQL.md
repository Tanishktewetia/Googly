# Footer Management System - SQL Setup

## Tables to Create

### 1. Footer Social Links
```sql
CREATE TABLE IF NOT EXISTS footer_social_links (
  id BIGSERIAL PRIMARY KEY,
  platform TEXT NOT NULL UNIQUE,
  url TEXT NOT NULL,
  icon_name TEXT NOT NULL,
  display_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Insert default social links
INSERT INTO footer_social_links (platform, url, icon_name, display_order, is_active)
VALUES 
  ('Facebook', 'https://facebook.com/goooglypet', 'Facebook', 1, true),
  ('Instagram', 'https://instagram.com/goooglypet', 'Instagram', 2, true),
  ('Twitter', 'https://twitter.com/goooglypet', 'Twitter', 3, true)
ON CONFLICT (platform) DO NOTHING;
```

### 2. Footer Services
```sql
CREATE TABLE IF NOT EXISTS footer_services (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  display_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Insert default services
INSERT INTO footer_services (name, description, display_order, is_active)
VALUES 
  ('Pet Boarding', 'Safe and comfortable boarding for your pets', 1, true),
  ('Grooming', 'Professional grooming services', 2, true),
  ('Training', 'Pet training and behavior correction', 3, true),
  ('Veterinary Care', '24/7 emergency veterinary services', 4, true),
  ('Adventure Walks', 'Outdoor adventure activities for pets', 5, true),
  ('Puppy Training', 'Specialized puppy training programs', 6, true),
  ('Senior Dog Care', 'Special care for senior dogs', 7, true)
ON CONFLICT DO NOTHING;
```

### 3. Footer Contact Information
```sql
CREATE TABLE IF NOT EXISTS footer_contact_info (
  id BIGSERIAL PRIMARY KEY,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  postal_code TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT 'India',
  hours_monday_friday TEXT DEFAULT '7:00 AM - 7:00 PM',
  hours_saturday TEXT DEFAULT '8:00 AM - 6:00 PM',
  hours_sunday TEXT DEFAULT '9:00 AM - 5:00 PM',
  emergency_note TEXT DEFAULT '24/7 Emergency Available',
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Insert default contact info
INSERT INTO footer_contact_info 
(phone, email, address, city, state, postal_code, country, hours_monday_friday, hours_saturday, hours_sunday, emergency_note)
VALUES 
(
  '+91 8265838679',
  'goooglypetboarding@gmail.com',
  'UPSIDC Site C, Surajpur',
  'Greater Noida, Tilpata Karanwas',
  'Uttar Pradesh',
  '201311',
  'India',
  '7:00 AM - 7:00 PM',
  '8:00 AM - 6:00 PM',
  '9:00 AM - 5:00 PM',
  '24/7 Emergency Available'
)
ON CONFLICT DO NOTHING;
```

### 4. Footer Legal Pages
```sql
CREATE TABLE IF NOT EXISTS footer_legal_pages (
  id BIGSERIAL PRIMARY KEY,
  page_type TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Insert default legal pages
INSERT INTO footer_legal_pages (page_type, title, content, is_active)
VALUES 
(
  'privacy_policy',
  'Privacy Policy',
  'Your privacy is important to us. We collect and process personal information in accordance with applicable laws. We use your information to improve our services and provide better pet care. We do not share your information with third parties without your consent.',
  true
),
(
  'terms_of_service',
  'Terms of Service',
  'By using our services, you agree to these terms. Our services are provided on an "as-is" basis. We are not liable for any damages arising from the use of our services. You agree to use our services only for lawful purposes. We reserve the right to modify these terms at any time.',
  true
)
ON CONFLICT (page_type) DO NOTHING;
```

### 5. Footer Bottom Bar
```sql
CREATE TABLE IF NOT EXISTS footer_bottom_bar (
  id BIGSERIAL PRIMARY KEY,
  content TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Insert default bottom bar
INSERT INTO footer_bottom_bar (content, is_active)
VALUES ('24/7 Emergency Available', true)
ON CONFLICT DO NOTHING;
```

## Enable RLS and Set Policies

```sql
-- Enable RLS on all tables
ALTER TABLE footer_social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE footer_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE footer_contact_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE footer_legal_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE footer_bottom_bar ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Allow public read" ON footer_social_links FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON footer_services FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON footer_contact_info FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON footer_legal_pages FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON footer_bottom_bar FOR SELECT USING (true);

-- Admin full access
CREATE POLICY "Allow admin full access" ON footer_social_links
  FOR ALL USING (((auth.jwt() ->> 'user_metadata')::json ->> 'role') = 'admin');
CREATE POLICY "Allow admin full access" ON footer_services
  FOR ALL USING (((auth.jwt() ->> 'user_metadata')::json ->> 'role') = 'admin');
CREATE POLICY "Allow admin full access" ON footer_contact_info
  FOR ALL USING (((auth.jwt() ->> 'user_metadata')::json ->> 'role') = 'admin');
CREATE POLICY "Allow admin full access" ON footer_legal_pages
  FOR ALL USING (((auth.jwt() ->> 'user_metadata')::json ->> 'role') = 'admin');
CREATE POLICY "Allow admin full access" ON footer_bottom_bar
  FOR ALL USING (((auth.jwt() ->> 'user_metadata')::json ->> 'role') = 'admin');
```

---

## How to Use

1. Copy and paste all SQL queries into Supabase SQL Editor
2. Click **Run** to execute
3. Verify tables are created in Supabase
4. Backend will automatically fetch this data
5. Frontend will display from database

---

## Table Structure Overview

| Table | Purpose | Fields |
|-------|---------|--------|
| `footer_social_links` | Social media links | platform, url, icon_name, display_order, is_active |
| `footer_services` | Services list | name, description, display_order, is_active |
| `footer_contact_info` | Contact details | phone, email, address, city, state, postal_code, hours, emergency_note |
| `footer_legal_pages` | Terms & Privacy | page_type, title, content, is_active |
| `footer_bottom_bar` | Bottom bar message | content, is_active |

