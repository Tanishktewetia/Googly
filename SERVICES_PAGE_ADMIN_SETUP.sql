-- SQL Setup for Services Page Admin Section
-- Run these queries in your Supabase PostgreSQL console

-- ============================================
-- 1. SERVICES PAGE STATS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS services_page_stats (
  id BIGINT PRIMARY KEY DEFAULT 1,
  stat_value TEXT NOT NULL,
  stat_label TEXT NOT NULL,
  order_position INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Insert default stats (you can edit these in admin panel)
INSERT INTO services_page_stats (id, stat_value, stat_label, order_position) 
VALUES 
  (1, '8+', 'Service Categories', 0),
  (2, '500+', 'Pets Cared For', 1),
  (3, '15+', 'Certified Staff', 2),
  (4, '24/7', 'Emergency Care', 3)
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- 2. SPECIAL SERVICES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS special_services (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  price_range TEXT NOT NULL,
  image_url TEXT,
  features JSONB DEFAULT '[]'::jsonb,
  status TEXT DEFAULT 'active', -- 'active', 'coming-soon', 'inactive'
  order_position INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Insert default special services
INSERT INTO special_services (title, description, price_range, status, order_position, features) 
VALUES 
  (
    'Luxury Day Boarding',
    'Treat your pet to a luxurious day of pampering and care. Our premium boarding facility offers spacious play areas, comfortable rest zones, gourmet meals, and personalized attention to ensure your pet has the best day possible.',
    '₹800-₹1,200 per day',
    'active',
    0,
    '[
      "Spacious luxury suites",
      "Climate-controlled environment",
      "Gourmet meal options",
      "Individual attention & care",
      "Live camera access",
      "Premium bedding & toys",
      "Daily activity reports",
      "Spa amenities included"
    ]'::jsonb
  ),
  (
    'Adventurous Walk',
    'Take your pet on exciting outdoor adventures with our professional walking service. We offer customized routes, GPS tracking, and regular photo updates to keep you connected while your furry friend explores and exercises.',
    '₹350-₹600 per walk',
    'active',
    1,
    '[
      "Customized walking routes",
      "GPS tracking and updates",
      "Weather-appropriate gear",
      "Solo or group walk options",
      "Adventure hiking trails",
      "Photo updates during walks",
      "Flexible scheduling",
      "Emergency contact protocols"
    ]'::jsonb
  ),
  (
    'Playing Sessions',
    'Specialized play sessions designed to keep your pet physically active and mentally stimulated. Our trained staff conducts supervised play activities tailored to your pet''s age, breed, and energy level.',
    '₹400-₹700 per session',
    'active',
    2,
    '[
      "Interactive toy games",
      "Agility training activities",
      "Mental stimulation exercises",
      "Supervised group play",
      "Indoor/outdoor activities",
      "Energy-appropriate sessions",
      "Behavioral enrichment",
      "Progress tracking"
    ]'::jsonb
  ),
  (
    'Pet Relocation',
    'Professional pet relocation services for domestic and international moves. We ensure your pet travels safely and comfortably.',
    'Coming Soon',
    'coming-soon',
    3,
    '[
      "Door-to-door service",
      "Flight booking assistance",
      "Health certificate coordination",
      "Custom travel crates",
      "Real-time tracking",
      "Documentation support"
    ]'::jsonb
  );

-- ============================================
-- 3. PREMIUM ADD-ONS TABLE (For Services Page)
-- ============================================
CREATE TABLE IF NOT EXISTS services_premium_addons (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  price TEXT,
  status TEXT DEFAULT 'active', -- 'active', 'coming-soon', 'inactive'
  order_position INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Insert default add-ons
INSERT INTO services_premium_addons (title, description, price, status, order_position) 
VALUES 
  (
    'Photo & Video Package',
    'Professional photos and videos of your pet',
    '₹150',
    'active',
    0
  ),
  (
    'Medication Administration',
    'Safe medication management',
    NULL,
    'coming-soon',
    1
  ),
  (
    'Special Diet Preparation',
    'Custom meal preparation',
    '₹80/day',
    'active',
    2
  ),
  (
    'Training Reinforcement',
    'Basic obedience practice',
    NULL,
    'coming-soon',
    3
  ),
  (
    'Spa Bath Upgrade',
    'Aromatherapy and premium products',
    '₹250',
    'active',
    4
  ),
  (
    'Extended Playtime',
    'Additional one-on-one attention',
    '₹150',
    'active',
    5
  );

-- ============================================
-- 4. VERIFY DATA (Run to check)
-- ============================================
SELECT * FROM services_page_stats;
SELECT * FROM special_services;
SELECT * FROM services_premium_addons;

-- ============================================
-- 5. ENABLE ROW LEVEL SECURITY (Optional but Recommended)
-- ============================================
ALTER TABLE services_page_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE special_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE services_premium_addons ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access (for frontend)
CREATE POLICY "services_stats_public_read" ON services_page_stats
  FOR SELECT USING (true);

CREATE POLICY "special_services_public_read" ON special_services
  FOR SELECT USING (true);

CREATE POLICY "services_addons_public_read" ON services_premium_addons
  FOR SELECT USING (true);
