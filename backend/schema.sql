-- Home Page Landing Page Stats
CREATE TABLE IF NOT EXISTS home_page_stats (
  id SERIAL PRIMARY KEY,
  stat_key VARCHAR(50) UNIQUE NOT NULL,
  label VARCHAR(255) NOT NULL,
  icon VARCHAR(50) NOT NULL,
  color VARCHAR(50) NOT NULL,
  gradient_from VARCHAR(50) NOT NULL,
  gradient_to VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Home Page Services
CREATE TABLE IF NOT EXISTS home_page_services (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  subtitle VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  icon VARCHAR(50) NOT NULL,
  old_price VARCHAR(50) NOT NULL,
  price VARCHAR(50) NOT NULL,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Home Page Service Features
CREATE TABLE IF NOT EXISTS home_page_service_features (
  id SERIAL PRIMARY KEY,
  service_id INTEGER NOT NULL REFERENCES home_page_services(id) ON DELETE CASCADE,
  feature_text VARCHAR(255) NOT NULL,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Home Page Memberships
CREATE TABLE IF NOT EXISTS home_page_memberships (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  price VARCHAR(100) NOT NULL,
  duration VARCHAR(100) NOT NULL,
  is_popular BOOLEAN DEFAULT FALSE,
  gradient_from VARCHAR(50) NOT NULL,
  gradient_to VARCHAR(50) NOT NULL,
  whatsapp_enabled BOOLEAN DEFAULT TRUE,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Home Page Membership Features
CREATE TABLE IF NOT EXISTS home_page_membership_features (
  id SERIAL PRIMARY KEY,
  membership_id INTEGER NOT NULL REFERENCES home_page_memberships(id) ON DELETE CASCADE,
  feature_text VARCHAR(255) NOT NULL,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default stats
INSERT INTO home_page_stats (stat_key, label, icon, color, gradient_from, gradient_to) VALUES
('pets_served', '500+', 'Heart', 'red', 'pink-500', 'rose-500'),
('client_retention', '97%', 'Star', 'yellow', 'yellow-500', 'amber-500'),
('emergency_care', '24/7', 'Shield', 'blue', 'blue-500', 'cyan-500'),
('years_experience', '8+', 'Award', 'purple', 'violet-500', 'purple-500')
ON CONFLICT (stat_key) DO NOTHING;

-- Insert default services
INSERT INTO home_page_services (title, subtitle, description, image_url, icon, old_price, price, display_order) VALUES
('Bath & Brush', 'Essential grooming — quick & thorough', 'Our Bath & Brush service provides essential grooming to keep your pet clean, fresh, and comfortable. Includes professional shampooing, conditioning, thorough drying, and a basic haircut to maintain their coat.', 'https://images.unsplash.com/photo-1597603413826-cd1c06b05222?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBiYXRoJTIwZ3Jvb21pbmd8ZW58MXx8fHwxNzYwODA1NzU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', 'Shield', '₹999', '₹699', 1),
('Full Grooming', 'Complete salon-style grooming', 'Experience our comprehensive Full Grooming package that includes everything your pet needs for a complete makeover. From luxurious bath and conditioning to professional full-body haircut, hygiene trimming, and nail care.', 'https://images.unsplash.com/photo-1730403257848-a38a393f1b60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBmdWxsJTIwZ3Jvb21pbmclMjBzYWxvbnxlbnwxfHx8fDE3NjA4MDU3NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', 'Star', '₹1499', '₹999', 2),
('Hair Cut', 'Simple haircut & tidy-up', 'Quick and professional haircut service that keeps your pet looking neat and tidy. Includes precision cutting, nail clipping, ear cleaning, and detailed attention to face and paw grooming.', 'https://images.unsplash.com/photo-1590503347339-ccd768ad83d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBoYWlyY3V0JTIwdHJpbW1pbmd8ZW58MXx8fHwxNzYwODA1NzU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', 'Users', '₹999', '₹799', 3),
('Pet Park', 'Safe outdoor play area', 'Let your pet enjoy our secure, supervised outdoor play area. Perfect for exercise, socialization, and fun in a safe environment with trained staff supervision and complimentary refreshments.', 'https://images.unsplash.com/photo-1681541017597-ebc9051f8b28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBwYXJrJTIwcGxheWluZ3xlbnwxfHx8fDE3NjA4MDU3NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', 'Heart', '₹699', '₹499', 4),
('Night Stay', 'Comfortable overnight care', 'Comfortable overnight boarding with cozy bedding and personalized care. Your pet will enjoy evening walks, comfortable sleeping arrangements, and you''ll receive regular photo updates for peace of mind.', 'https://images.unsplash.com/photo-1554745006-8b25b7aeb7cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBzbGVlcGluZyUyMGNvbWZvcnRhYmxlJTIwYmVkfGVufDF8fHx8MTc2MDgwNTc1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', 'Clock', '₹999', '₹799', 5),
('Day Care', 'Long-term care in a home-like setting', 'Professional day care services providing a home-like environment for your pet. Includes personalized daily routines, regular exercise, play time, and comfortable resting areas with loving care throughout the day.', 'https://images.unsplash.com/photo-1743763959056-41bbb557272d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBib2FyZGluZyUyMGNhcmV8ZW58MXx8fHwxNzYwODA1NzU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', 'Award', '₹1299', '₹899', 6)
ON CONFLICT DO NOTHING;

-- Insert default service features
INSERT INTO home_page_service_features (service_id, feature_text, display_order) VALUES
(1, 'Bath With Shampoo', 1),
(1, 'Conditioning', 2),
(1, 'Blow Drying', 3),
(1, 'Basic Haircut', 4),
(2, 'Bath With Shampoo & Conditioner', 1),
(2, 'Full Body Haircut', 2),
(2, 'Hygiene Haircut', 3),
(2, 'Nail Trimming', 4),
(3, 'Dog Hair Cut', 1),
(3, 'Nail Clipping', 2),
(3, 'Ear Cleaning', 3),
(3, 'Face & Paws Haircut', 4),
(4, 'Supervised Play', 1),
(4, 'Secure Fenced Area', 2),
(4, 'Refreshments', 3),
(5, 'Cozy Bedding', 1),
(5, 'Daily Walks', 2),
(5, 'Photo Updates', 3),
(6, 'Personalized Routines', 1),
(6, 'Daily Exercise', 2),
(6, 'Comfortable Stays', 3)
ON CONFLICT DO NOTHING;

-- Insert default memberships
INSERT INTO home_page_memberships (title, price, duration, is_popular, gradient_from, gradient_to, display_order) VALUES
('Monthly Plan', '₹10,000', '1 Month', FALSE, 'violet-500', 'purple-500', 1),
('Quarterly Plan', '₹20,000', '3 Months', TRUE, 'cyan-500', 'blue-500', 2),
('Half-Yearly Plan', '₹35,000', '6 Months', FALSE, 'pink-500', 'rose-500', 3),
('Boarding Special', '₹1,500/day', 'Flexible', FALSE, 'orange-500', 'amber-500', 4)
ON CONFLICT DO NOTHING;

-- Insert default membership features
INSERT INTO home_page_membership_features (membership_id, feature_text, display_order) VALUES
(1, '4 Full Grooming Sessions', 1),
(1, '8 Park Visits', 2),
(1, 'Daily Updates', 3),
(1, 'Priority Booking', 4),
(1, '10% Discount on Add-ons', 5),
(2, '12 Full Grooming Sessions', 1),
(2, 'Unlimited Park Visits', 2),
(2, 'Daily Photo/Video Updates', 3),
(2, 'Priority Booking', 4),
(2, '15% Discount on Add-ons', 5),
(2, 'Free Health Check', 6),
(3, '24 Full Grooming Sessions', 1),
(3, 'Unlimited Park Visits', 2),
(3, '24/7 Photo/Video Access', 3),
(3, 'VIP Priority Booking', 4),
(3, '20% Discount on All Services', 5),
(3, 'Free Monthly Health Check', 6),
(3, 'Complimentary Training Sessions', 7),
(4, '24/7 Supervision', 1),
(4, 'Climate Controlled Room', 2),
(4, '3 Meals + Snacks', 3),
(4, 'Daily Exercise', 4),
(4, 'Photo Updates', 5),
(4, 'Emergency Vet Access', 6)
ON CONFLICT DO NOTHING;
