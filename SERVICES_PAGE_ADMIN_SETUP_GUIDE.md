# Services Page Admin Section - Complete Setup Guide

## 📋 Overview

The Services Page Admin section allows you to manage three key areas:
1. **Statistics** - Edit service page stats (8+, 500+, 15+, 24/7)
2. **Special Services** - Manage luxury boarding, adventure walks, playing sessions, and pet relocation
3. **Premium Add-Ons** - Create and manage premium add-on packages

## 🗄️ Database Setup

### Step 1: Run SQL Queries

Copy and paste the entire content of `SERVICES_PAGE_ADMIN_SETUP.sql` into your Supabase PostgreSQL console:

1. Go to: https://app.supabase.com/project/YOUR_PROJECT_ID/sql
2. Click "New Query"
3. Paste the SQL content
4. Click "Run"

This creates three tables:
- `services_page_stats` - Service statistics
- `special_services` - Special service offerings
- `services_premium_addons` - Premium add-on packages

### Step 2: Verify Tables

Run the verification queries at the bottom of the SQL file to confirm data was inserted:

```sql
SELECT * FROM services_page_stats;
SELECT * FROM special_services;
SELECT * FROM services_premium_addons;
```

You should see data for each table.

## 🔧 Backend Setup

### Step 1: Backend Routes

The backend routes file has been created:
- **File**: `backend/src/routes/services-page.js`
- **Endpoints**:
  - `GET /api/services-page/stats` - Fetch all stats
  - `PUT /api/services-page/stats/:id` - Update a stat
  - `GET /api/services-page/special-services` - Fetch all services
  - `POST /api/services-page/special-services` - Create service
  - `PUT /api/services-page/special-services/:id` - Update service
  - `DELETE /api/services-page/special-services/:id` - Delete service
  - `GET /api/services-page/premium-addons` - Fetch all add-ons
  - `POST /api/services-page/premium-addons` - Create add-on
  - `PUT /api/services-page/premium-addons/:id` - Update add-on
  - `DELETE /api/services-page/premium-addons/:id` - Delete add-on

### Step 2: Server Registration

The route has already been registered in `backend/src/server.js`:
- Import: `import servicesPageRoutes from './routes/services-page.js'`
- Registration: `app.use('/api/services-page', servicesPageRoutes)`

## 🎨 Admin UI Setup

### File Location
`Admin/src/admin_panel/pages/ServicesPageManager.tsx`

### Features

#### 📊 Statistics Tab
- Edit 4 key statistics
- Each stat has value and label
- Real-time preview
- Dark/light theme support

#### 🎯 Special Services Tab
- View all 4 special services
- Edit service details:
  - Title
  - Description (rich text)
  - Price range
  - Image URL (Unsplash/external) OR file upload
  - Features list (stored as JSONB array)
  - Status (active/coming-soon/inactive)
- Image preview with URL or file upload
- Auto-delete old Supabase images when replaced

#### ✨ Premium Add-Ons Tab
- Create new add-ons with "Add New" button
- Edit existing add-ons:
  - Title
  - Description
  - Price (optional)
  - Status (active/coming-soon/inactive)
- Grid layout (3 columns on desktop)
- Easy delete functionality

### UI Theme
- **Dark theme default** with gradient backgrounds
- Emerald accent colors (emerald-400, emerald-500)
- Slate gray backgrounds (slate-800, slate-900)
- Responsive design (mobile, tablet, desktop)
- Smooth transitions and hover effects
- Status badges (green for active, yellow for coming-soon, red for inactive)

## 🚀 Installation Steps

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Update .env File
Verify your `.env` file has:
```env
SUPABASE_URL=https://mpmrnxbdbouauyphqgic.supabase.co
SUPABASE_KEY=your_anon_key_here
ADMIN_PASS=your_hashed_password
PORT=5002
```

### Step 3: Start Backend
```bash
cd backend
npm run dev
```

Should show:
```
Server running on port 5002
```

### Step 4: Start Admin Panel
In another terminal:
```bash
cd Admin
npm run dev
```

Should show:
```
VITE v4.x.x ready in xxx ms
```

### Step 5: Test in Browser

1. Go to: `http://localhost:5174`
2. Login with admin password
3. Click "🎯 Services" in sidebar
4. You should see the Services Page Manager with three tabs

## 📝 Usage Guide

### Managing Statistics

1. Click "📊 Statistics" tab
2. Click edit icon on any stat
3. Update the value (e.g., "8+") and label (e.g., "Service Categories")
4. Click "Save"
5. Changes save to database immediately

### Managing Special Services

1. Click "🎯 Special Services" tab
2. To edit: Click "Edit" button
3. Update fields:
   - **Title**: Service name
   - **Description**: Detailed description
   - **Price Range**: e.g., "₹800-₹1,200 per day"
   - **Image**: Paste Unsplash URL or upload file
   - **Status**: Set to active/coming-soon
4. Click "Save"
5. To delete: Click "Delete" and confirm

### Managing Premium Add-Ons

1. Click "✨ Premium Add-Ons" tab
2. Click "➕ Add New" button
3. Fill in:
   - **Title**: Add-on name
   - **Description**: Short description
   - **Price**: e.g., "₹150" (optional)
   - **Status**: active/coming-soon
4. Click "Save"
5. Edit existing: Click "Edit" on card
6. Delete existing: Click "Delete" on card

## 🔐 Authentication

All POST, PUT, DELETE operations require admin authentication:
- Token sent in `Authorization: Bearer {adminToken}` header
- GET operations are public (no auth required)
- Middleware checks: `verifyAdmin` on all write operations

## 🖼️ Image Handling

### Special Services Images
- Two options:
  1. **URL Input**: Paste Unsplash or external image URL
  2. **File Upload**: Upload to Supabase `services-photos` bucket

- Image Preview:
  - Shows current image
  - Updates when URL changes
  - Updates when file selected

- Auto-Cleanup:
  - Old Supabase images deleted when replaced
  - Unsplash URLs left unchanged
  - Folder path: `special-services/`

## ✅ Verification Checklist

After setup, verify:

- [ ] Database tables created successfully
  - Check Supabase Tables section
  - Should show: `services_page_stats`, `special_services`, `services_premium_addons`

- [ ] Backend routes accessible
  - Backend running on port 5002
  - No errors in backend console

- [ ] Admin UI displays correctly
  - All three tabs visible: Statistics, Special Services, Add-Ons
  - Data loads from database
  - No console errors (F12)

- [ ] Can edit statistics
  - Click stat edit button
  - Update value and label
  - Click Save
  - Change persists after refresh

- [ ] Can manage services
  - Click edit on service
  - Update title/description
  - Upload or paste image
  - Click Save
  - Changes persist

- [ ] Can manage add-ons
  - Click "Add New"
  - Fill form fields
  - Click Save
  - New add-on appears in grid

## 🐛 Troubleshooting

### Services not loading
- Check backend is running: `npm run dev` in backend/
- Check .env has SUPABASE_KEY
- Check tables exist in Supabase
- Check browser console (F12) for errors

### Image upload fails
- Verify multer is installed: `npm list multer`
- Check file is image type
- Check file size < 10MB
- Verify SUPABASE_KEY is valid

### Can't login
- Clear browser cache (Ctrl+Shift+R)
- Verify admin token in localStorage (F12 > Storage > Local Storage)
- Try logging in again

### Database errors
- Verify RLS policies allow read access
- Check table names match exactly
- Verify Supabase URL and key are correct

## 📊 API Response Examples

### Get Stats
```bash
GET /api/services-page/stats
```

Response:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "stat_value": "8+",
      "stat_label": "Service Categories",
      "order_position": 0,
      "created_at": "2025-10-24T...",
      "updated_at": "2025-10-24T..."
    }
  ]
}
```

### Create Special Service
```bash
POST /api/services-page/special-services
Content-Type: application/json
Authorization: Bearer {token}

{
  "title": "Luxury Day Boarding",
  "description": "Treat your pet...",
  "price_range": "₹800-₹1,200 per day",
  "image_url": "https://...",
  "features": ["Spacious luxury suites", "Climate-controlled..."],
  "status": "active"
}
```

### Delete Add-On
```bash
DELETE /api/services-page/premium-addons/5
Authorization: Bearer {token}
```

## 🎯 Next Steps

1. **Publish to Frontend**:
   - Create frontend components to display stats
   - Create frontend components to display special services
   - Create frontend components to display add-ons
   - Fetch data from `/api/services-page` endpoints

2. **Styling**:
   - Match frontend theme with admin UI
   - Implement loading states
   - Add animations

3. **Testing**:
   - Test full CRUD operations
   - Test image uploads
   - Test image deletion
   - Test status changes

## 📞 Support

If you encounter issues:
1. Check this guide's troubleshooting section
2. Check browser console (F12) for errors
3. Check backend console for error messages
4. Verify all prerequisites are installed
5. Verify database tables exist and have data

---

**Setup Complete!** Your Services Page Admin section is ready to use. 🎉
