-- Contact Us Page Tables

-- Table for contact methods (Call Us, Email Us, Visit Us)
CREATE TABLE IF NOT EXISTS contact_methods (
  id INT PRIMARY KEY AUTO_INCREMENT,
  method_type ENUM('phone', 'email', 'location') NOT NULL UNIQUE,
  title VARCHAR(50) NOT NULL,
  primary_text VARCHAR(100) NOT NULL,
  secondary_text VARCHAR(150),
  tertiary_text VARCHAR(150),
  button_text VARCHAR(50) NOT NULL,
  button_link VARCHAR(255) NOT NULL,
  icon_color VARCHAR(50),
  display_order INT DEFAULT 1,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table for hours of operation
CREATE TABLE IF NOT EXISTS hours_of_operation (
  id INT PRIMARY KEY AUTO_INCREMENT,
  day VARCHAR(50) NOT NULL UNIQUE,
  opening_time TIME NOT NULL,
  closing_time TIME NOT NULL,
  status ENUM('Open', 'Limited Hours', 'Call') DEFAULT 'Open',
  display_order INT DEFAULT 1,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table for quick facts
CREATE TABLE IF NOT EXISTS quick_facts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  fact_text VARCHAR(255) NOT NULL,
  icon_name VARCHAR(50),
  display_order INT DEFAULT 1,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table for location/map information
CREATE TABLE IF NOT EXISTS location_info (
  id INT PRIMARY KEY AUTO_INCREMENT,
  address_line1 VARCHAR(100) NOT NULL,
  address_line2 VARCHAR(100),
  address_line3 VARCHAR(100),
  phone_number VARCHAR(20),
  map_embed_url LONGTEXT,
  directions_url VARCHAR(500),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table for FAQ items
CREATE TABLE IF NOT EXISTS contact_faq (
  id INT PRIMARY KEY AUTO_INCREMENT,
  question VARCHAR(300) NOT NULL,
  answer LONGTEXT NOT NULL,
  display_order INT DEFAULT 1,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert default contact methods
INSERT INTO contact_methods (method_type, title, primary_text, secondary_text, tertiary_text, button_text, button_link, display_order) VALUES
('phone', 'Call Us', '+91 8265838679', 'Mon-Sun: 7AM - 7PM', '24/7 Emergency Available', 'Call Now', 'tel:+918265838679', 1),
('email', 'Email Us', 'goooglypetboarding@gmail.com', 'Quick Response', 'We reply within 24 hours', 'Send Email', 'mailto:goooglypetboarding@gmail.com', 2),
('location', 'Visit Us', 'UPSIDC Site C, Surajpur', 'Greater Noida, Tilpata Karanwas', 'Uttar Pradesh 201311', 'Get Directions', 'https://www.google.com/maps/place/Googlypet/@28.522009,77.533879,16z/data=!4m6!3m5!1s0x390cebdee1fb682b:0x9822d36f82241f7!8m2!3d28.5220092!4d77.5338793!16s%2Fg%2F11ykh84_kn!5m1!1e1?hl=en&entry=ttu&g_ep=EgoyMDI1MTAyMC4wIKXMDSoASAFQAw%3D%3D', 3);

-- Insert default hours of operation
INSERT INTO hours_of_operation (day, opening_time, closing_time, status, display_order) VALUES
('Monday - Friday', '07:00:00', '19:00:00', 'Open', 1),
('Saturday', '08:00:00', '18:00:00', 'Open', 2),
('Sunday', '09:00:00', '17:00:00', 'Open', 3),
('Holidays', '10:00:00', '16:00:00', 'Call', 4);

-- Insert default quick facts
INSERT INTO quick_facts (fact_text, display_order) VALUES
('Licensed & insured facility', 1),
('Free initial consultation', 2),
('24/7 emergency support', 3),
('Real-time photo updates', 4),
('Certified staff members', 5),
('Free parking available', 6);

-- Insert default location info
INSERT INTO location_info (address_line1, address_line2, address_line3, phone_number, directions_url, latitude, longitude) VALUES
('UPSIDC Site C, Surajpur', 'Greater Noida, Tilpata Karanwas', 'Uttar Pradesh 201311', '+91 8265838679', 'https://www.google.com/maps/place/Googlypet/@28.522009,77.533879,16z/data=!4m6!3m5!1s0x390cebdee1fb682b:0x9822d36f82241f7!8m2!3d28.5220092!4d77.5338793!16s%2Fg%2F11ykh84_kn!5m1!1e1?hl=en&entry=ttu&g_ep=EgoyMDI1MTAyMC4wIKXMDSoASAFQAw%3D%3D', 28.522009, 77.533879);

-- Insert default FAQ items
INSERT INTO contact_faq (question, answer, display_order) VALUES
('What should I bring for my pet\'s first visit?', 'Please bring current vaccination records (rabies, DHPP, bordetella), any medications, your pet\'s favorite toy or blanket, and emergency contact information.', 1),
('How do you handle pets with special dietary needs?', 'We create custom meal plans and can accommodate any dietary restrictions or special feeding schedules. Our staff is trained in nutrition management and medication administration.', 2),
('What\'s your cancellation policy?', 'We require 24 hours notice for cancellations. Same-day cancellations may incur a fee unless it\'s an emergency situation.', 3),
('Do you offer tours of the facility?', 'Absolutely! We encourage all new clients to tour our facility. Free tours are available during business hours, and we can schedule special appointments for your convenience.', 4),
('What safety protocols do you have in place?', 'We maintain strict safety protocols including 24/7 monitoring, secure facility access, health screenings, emergency procedures, and certified staff training.', 5);

-- Create indexes for better query performance
CREATE INDEX idx_contact_methods_active ON contact_methods(is_active);
CREATE INDEX idx_hours_active ON hours_of_operation(is_active);
CREATE INDEX idx_quick_facts_active ON quick_facts(is_active);
CREATE INDEX idx_faq_active ON contact_faq(is_active);
CREATE INDEX idx_faq_display_order ON contact_faq(display_order);
