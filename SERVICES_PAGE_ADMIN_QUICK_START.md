# 🚀 Services Page Admin - Quick Start

## 📌 CRITICAL: Run SQL First!

Before doing anything, you MUST run the SQL queries in your Supabase console.

### ✅ SQL QUERIES TO RUN

Copy the exact SQL below and paste into Supabase SQL Editor:

```sql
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
  status TEXT DEFAULT 'active',
  order_position INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO special_services (title, description, price_range, status, order_position, features) 
VALUES 
  (
    'Luxury Day Boarding',
    'Treat your pet to a luxurious day of pampering and care. Our premium boarding facility offers spacious play areas, comfortable rest zones, gourmet meals, and personalized attention to ensure your pet has the best day possible.',
    '₹800-₹1,200 per day',
    'active',
    0,
    '["Spacious luxury suites", "Climate-controlled environment", "Gourmet meal options", "Individual attention & care", "Live camera access", "Premium bedding & toys", "Daily activity reports", "Spa amenities included"]'::jsonb
  ),
  (
    'Adventurous Walk',
    'Take your pet on exciting outdoor adventures with our professional walking service. We offer customized routes, GPS tracking, and regular photo updates to keep you connected while your furry friend explores and exercises.',
    '₹350-₹600 per walk',
    'active',
    1,
    '["Customized walking routes", "GPS tracking and updates", "Weather-appropriate gear", "Solo or group walk options", "Adventure hiking trails", "Photo updates during walks", "Flexible scheduling", "Emergency contact protocols"]'::jsonb
  ),
  (
    'Playing Sessions',
    'Specialized play sessions designed to keep your pet physically active and mentally stimulated. Our trained staff conducts supervised play activities tailored to your pet''s age, breed, and energy level.',
    '₹400-₹700 per session',
    'active',
    2,
    '["Interactive toy games", "Agility training activities", "Mental stimulation exercises", "Supervised group play", "Indoor/outdoor activities", "Energy-appropriate sessions", "Behavioral enrichment", "Progress tracking"]'::jsonb
  ),
  (
    'Pet Relocation',
    'Professional pet relocation services for domestic and international moves. We ensure your pet travels safely and comfortably.',
    'Coming Soon',
    'coming-soon',
    3,
    '["Door-to-door service", "Flight booking assistance", "Health certificate coordination", "Custom travel crates", "Real-time tracking", "Documentation support"]'::jsonb
  );

-- ============================================
-- 3. PREMIUM ADD-ONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS services_premium_addons (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  price TEXT,
  status TEXT DEFAULT 'active',
  order_position INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO services_premium_addons (title, description, price, status, order_position) 
VALUES 
  ('Photo & Video Package', 'Professional photos and videos of your pet', '₹150', 'active', 0),
  ('Medication Administration', 'Safe medication management', NULL, 'coming-soon', 1),
  ('Special Diet Preparation', 'Custom meal preparation', '₹80/day', 'active', 2),
  ('Training Reinforcement', 'Basic obedience practice', NULL, 'coming-soon', 3),
  ('Spa Bath Upgrade', 'Aromatherapy and premium products', '₹250', 'active', 4),
  ('Extended Playtime', 'Additional one-on-one attention', '₹150', 'active', 5);

-- ============================================
-- 4. VERIFY DATA
-- ============================================
SELECT * FROM services_page_stats;
SELECT * FROM special_services;
SELECT * FROM services_premium_addons;
```

## 🔧 Installation Steps

### 1. Run SQL Queries ⭐ MOST IMPORTANT
- Go to: https://app.supabase.com/project/YOUR_PROJECT_ID/sql
- Click "New Query"
- Copy and paste the SQL above
- Click "RUN"
- Verify tables appear in left sidebar

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Start Backend
```bash
cd backend
npm run dev
```

Wait for: `Server running on port 5002`

### 4. Start Admin Panel (separate terminal)
```bash
cd Admin
npm run dev
```

### 5. Open Browser
Go to: http://localhost:5174

### 6. Navigate to Services Admin
- Click "🎯 Services" in sidebar
- You should see three tabs:
  1. 📊 Statistics
  2. 🎯 Special Services
  3. ✨ Premium Add-Ons

## 📊 What Each Section Does

### Statistics Tab
- Edit the 4 stats shown on Services page
- Each stat has a value (e.g., "8+") and label (e.g., "Service Categories")
- Click edit icon → update → click save
- Changes appear immediately

### Special Services Tab
- Manage 4 special services
- Each has title, description, price range, image, and features
- Upload image to Supabase OR paste Unsplash URL
- Old images auto-deleted when replaced
- Set status: active/coming-soon
- Click edit or delete buttons

### Premium Add-Ons Tab
- Manage 6 premium packages
- Each has title, description, optional price
- Create, edit, delete add-ons
- Set status: active/coming-soon
- Grid layout (3 per row)

## 🎨 Admin UI Features

✅ **Dark Theme**: Blackish background with emerald accents  
✅ **Light Theme**: Compatible (auto-detects)  
✅ **Responsive**: Works on mobile, tablet, desktop  
✅ **Status Badges**: Shows active/coming-soon/inactive  
✅ **Image Preview**: Shows image before saving  
✅ **Auto-cleanup**: Deletes old images from Supabase  
✅ **Error Handling**: User-friendly error messages  
✅ **Loading States**: Disabled buttons while saving  

## 📝 Database Structure

### services_page_stats
```
id (1-4)
stat_value (string: "8+", "500+", etc)
stat_label (string: "Service Categories", etc)
order_position (0-3)
created_at, updated_at
```

### special_services
```
id (auto)
title (string)
description (text)
price_range (string: "₹800-₹1,200 per day")
image_url (string: URL)
features (array: JSONB)
status (active/coming-soon/inactive)
order_position (0-3)
created_at, updated_at
```

### services_premium_addons
```
id (auto)
title (string)
description (text)
price (string: "₹150" or NULL)
status (active/coming-soon/inactive)
order_position (0-5)
created_at, updated_at
```

## 🌐 API Endpoints

All endpoints available at: `http://localhost:5002/api/services-page`

**Public (No Auth):**
- `GET /stats` - Get all statistics
- `GET /special-services` - Get all special services
- `GET /premium-addons` - Get all premium add-ons

**Admin Only (Auth Required):**
- `PUT /stats/:id` - Update a statistic
- `POST /special-services` - Create special service
- `PUT /special-services/:id` - Update special service
- `DELETE /special-services/:id` - Delete special service
- `POST /premium-addons` - Create add-on
- `PUT /premium-addons/:id` - Update add-on
- `DELETE /premium-addons/:id` - Delete add-on

## ✅ Verification

After setup, verify everything works:

1. **Backend Running**: 
   - Terminal shows `Server running on port 5002`

2. **Database Tables Created**:
   - Go to Supabase
   - Check Tables section
   - Should see: `services_page_stats`, `special_services`, `services_premium_addons`

3. **Admin Panel Loads**:
   - Go to http://localhost:5174
   - Login with your admin password
   - Click "🎯 Services" in sidebar
   - Should see all three tabs with data

4. **Can Edit Data**:
   - Try editing a statistic
   - Try uploading an image
   - Try adding a new add-on
   - Changes should save and persist

## 🐛 Common Issues

### "Table does not exist"
→ Run the SQL queries in Supabase first!

### "Can't upload image"
→ Check multer is installed: `npm list multer`

### "Backend not responding"
→ Make sure backend is running: `npm run dev` in backend/ folder

### "Can't see admin page"
→ Make sure Admin is running: `npm run dev` in Admin/ folder

### "403 Unauthorized"
→ Make sure you're logged in (check admin token in browser storage)

## 📚 Full Documentation

For detailed setup guide see: `SERVICES_PAGE_ADMIN_SETUP_GUIDE.md`

## 🎯 Next: Frontend Display

After admin setup works, create frontend pages to display:
- Services page stats
- Special services cards
- Premium add-ons grid

Use the public API endpoints to fetch data!

---

**Setup Complete!** 🎉 Your Services Page Admin is ready!
