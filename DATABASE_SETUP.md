# 🗄️ Contact Page Database Setup Guide

## Problem

Frontend is not displaying database-driven data because the Supabase tables haven't been created yet.

## Solution

Follow these steps to set up the database:

### Step 1: Create Tables in Supabase SQL Editor

1. Go to your Supabase dashboard: https://app.supabase.com
2. Select your project
3. Go to **SQL Editor** in the left sidebar
4. Click **New Query**
5. Copy the entire contents of `backend/sql/contact_page.sql`
6. Paste it into the SQL editor
7. Click **Run**

This will create all necessary tables and insert default data.

### Step 2: Verify the Backend is Running

Make sure the backend server is running:

```bash
cd backend
npm install
npm run dev
```

The backend will automatically:
- Check if tables exist
- Attempt to insert default data if tables are empty
- Provide console logs showing initialization status

### Step 3: Test the Frontend

1. Start the frontend dev server:
```bash
cd frontend
npm run dev
```

2. Visit the Contact page
3. Open browser DevTools (F12) → Console
4. You should see logs like:
```
📡 Fetching contact methods...
✅ Contact methods fetched: [...]
📡 Fetching hours...
✅ Hours fetched: [...]
```

## Database Schema

### Tables Created:

1. **contact_methods** - Call Us, Email Us, Visit Us cards
   - Columns: id, method_type, title, primary_text, secondary_text, tertiary_text, button_text, button_link, icon_color, display_order, is_active, timestamps

2. **hours_of_operation** - Business hours
   - Columns: id, day, opening_time, closing_time, status, display_order, is_active, timestamps

3. **quick_facts** - Facility quick facts
   - Columns: id, fact_text, icon_name, display_order, is_active, timestamps

4. **location_info** - Address and map information
   - Columns: id, address_line1, address_line2, address_line3, phone_number, map_embed_url, directions_url, latitude, longitude, is_active, timestamps

5. **contact_faq** - FAQ questions and answers
   - Columns: id, question, answer, display_order, is_active, timestamps

## API Endpoints

### Public Endpoints (No Authentication Required)

- `GET /api/contact/methods` - Fetch all contact methods
- `GET /api/contact/hours` - Fetch operating hours
- `GET /api/contact/quick-facts` - Fetch quick facts
- `GET /api/contact/location` - Fetch location information
- `GET /api/contact/faq` - Fetch FAQ items

## Data Flow

```
Supabase (Database)
        ↓
Backend API Routes (/api/contact/*)
        ↓
Frontend useEffect Hook
        ↓
State Variables (contactMethods, hours, faqs)
        ↓
React Components (Display Data)
```

## Troubleshooting

### Console shows "Failed to fetch contact data"

**Possible causes:**
1. Backend server not running
2. SQL tables not created in Supabase
3. Supabase credentials missing in .env
4. CORS issues

**Solutions:**
- Check backend is running: `npm run dev` in `/backend`
- Run the SQL file in Supabase SQL editor
- Verify `.env` file has `SUPABASE_URL` and `SUPABASE_KEY`
- Check browser console for specific error messages

### Frontend still shows hardcoded data

1. Check browser console for errors
2. Check backend console for database errors
3. Verify tables were created: Go to Supabase → Table Editor → Look for the 5 new tables
4. Clear browser cache and refresh

### Admin changes not appearing on frontend

1. Refresh the Contact page
2. Check if admin panel successfully saved the changes (should show "Saved successfully" message)
3. Make sure backend is running and reading from database
4. Check browser DevTools Network tab to see if `/api/contact/*` endpoints are being called

## Default Data

When tables are created, these defaults are automatically inserted:

**Contact Methods:**
- Call Us: +91 8265838679
- Email Us: goooglypetboarding@gmail.com
- Visit Us: UPSIDC Site C, Surajpur

**Hours:**
- Mon-Fri: 7AM - 7PM
- Saturday: 8AM - 6PM
- Sunday: 9AM - 5PM
- Holidays: Limited Hours

**FAQs:** 5 default questions are inserted

You can edit these through the admin panel after setup is complete.

## Environment Variables Required

Make sure `.env` file in root has:
```
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_anon_key
ADMIN_PASS=your_hashed_password
```

## Next Steps

1. ✅ Create SQL tables (this document)
2. ✅ Start backend with `npm run dev`
3. ✅ Start frontend with `npm run dev`
4. ✅ Visit Contact page
5. ✅ Verify data loads from database
6. Use admin panel to manage content
