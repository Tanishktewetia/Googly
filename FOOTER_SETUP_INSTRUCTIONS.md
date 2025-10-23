# Footer Management System - Setup Instructions

## 🚨 IMPORTANT: Database Setup Required

The footer management system requires database tables to be created first before the backend can work.

---

## ✅ Step 1: Copy SQL from FOOTER_TABLE_SQL.md

Open the file: `FOOTER_TABLE_SQL.md` in your editor and copy **all the SQL code**.

---

## ✅ Step 2: Create Tables in Supabase

1. Go to **[Supabase Dashboard](https://app.supabase.com)**
2. Select your **GooglyPet project**
3. Click **SQL Editor** (left sidebar)
4. Click **New Query** (or paste in existing query area)
5. **Paste the entire SQL** from `FOOTER_TABLE_SQL.md`
6. Click **Run** (blue button at bottom right)

### ⚠️ Expected Output:
```
CREATE TABLE
INSERT 0 X rows
ALTER TABLE
CREATE POLICY
```

If you see errors like:
- `ERROR: relation "footer_social_links" does not exist` → Tables not created yet
- `ERROR: policy already exists` → That's OK, means RLS policies already exist

---

## ✅ Step 3: Verify Tables Created

1. In Supabase, go to **Table Editor** (left sidebar)
2. You should see these new tables:
   - ✅ `footer_social_links`
   - ✅ `footer_services`
   - ✅ `footer_contact_info`
   - ✅ `footer_legal_pages`
   - ✅ `footer_bottom_bar`

3. Click each table to verify data was inserted with defaults

---

## ✅ Step 4: Start Backend Server

Once tables are created:

```bash
cd backend
npm run dev
```

The backend will now be able to fetch footer data from the database.

---

## ✅ Step 5: Access Admin Panel

1. Go to **http://localhost:5174/admin-panel**
2. Navigate to **Footer** in the sidebar
3. Edit:
   - Social links (Facebook, Instagram, Twitter)
   - Services list
   - Contact information
   - Terms of Service & Privacy Policy
   - Bottom bar message (24/7 Emergency Available)

---

## 📋 SQL Commands Quick Reference

### Get all footer data:
```sql
-- Social links
SELECT * FROM footer_social_links ORDER BY display_order;

-- Services
SELECT * FROM footer_services ORDER BY display_order;

-- Contact info
SELECT * FROM footer_contact_info;

-- Legal pages
SELECT * FROM footer_legal_pages;

-- Bottom bar
SELECT * FROM footer_bottom_bar;
```

### Reset data to defaults:
```sql
-- Delete all data (careful!)
DELETE FROM footer_social_links;
DELETE FROM footer_services;
DELETE FROM footer_contact_info;
DELETE FROM footer_legal_pages;
DELETE FROM footer_bottom_bar;

-- Re-run the INSERT statements from FOOTER_TABLE_SQL.md
```

---

## 🆘 Troubleshooting

### "relation does not exist" error
- ✅ Run SQL from FOOTER_TABLE_SQL.md in Supabase SQL Editor

### "RLS policy already exists" warning
- ✅ That's OK - just means policies exist. Continue.

### Admin panel shows empty/default data
- ✅ Verify tables exist in Supabase Table Editor
- ✅ Check that data was inserted

### API returns 404
- ✅ Make sure backend server is running
- ✅ Check backend logs for errors

---

## 📞 API Endpoints

Once setup is complete, these endpoints will be available:

**Public (Read-only):**
- `GET /api/footers/social-links` - Get all social links
- `GET /api/footers/services` - Get all services
- `GET /api/footers/contact-info` - Get contact information
- `GET /api/footers/legal/:type` - Get legal page (privacy_policy or terms_of_service)
- `GET /api/footers/bottom-bar` - Get bottom bar message

**Admin (Protected):**
- `PUT /api/footers/admin/social-links/:id` - Update social link
- `POST /api/footers/admin/social-links` - Create social link
- `DELETE /api/footers/admin/social-links/:id` - Delete social link
- `PUT /api/footers/admin/services/:id` - Update service
- `POST /api/footers/admin/services` - Create service
- `DELETE /api/footers/admin/services/:id` - Delete service
- `PUT /api/footers/admin/contact-info` - Update contact info
- `PUT /api/footers/admin/legal/:type` - Update legal page
- `PUT /api/footers/admin/bottom-bar` - Update bottom bar

---

## ✨ Next Steps

After setup:
1. ✅ Edit footer content in Admin Panel
2. ✅ Frontend will automatically fetch and display updated data
3. ✅ Changes are instant - no page reload needed

