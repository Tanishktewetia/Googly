# SETUP REQUIRED - Next Steps

## What Was Implemented ✅
- Backend API for image upload/delete
- Frontend utilities for Supabase integration
- Admin UI with dual-input (URL + file upload)
- Smart save logic with automatic cleanup
- Database integration ready

## What You Need To Do 🔧

### 1. **Update `.env` File** (CRITICAL)
Located at: `c:\Users\tanis\Downloads\googlypet_1937_191025\.env`

Replace template values with actual Supabase credentials:

```env
# Get these from Supabase Project Settings
SUPABASE_URL=https://mpmrnxbdbouauyphqgic.supabase.co  # Already filled
SUPABASE_KEY=YOUR_ANON_KEY_HERE  # 👈 Need from Supabase

# Get these from Supabase API & Auth settings
SUPABASE_JWT_SECRET=YOUR_JWT_SECRET_HERE  # 👈 Need from Supabase

# Admin password - use something secure
ADMIN_PASS=your_admin_password_here  # 👈 Change this!

# Email (optional - if you need contact form notifications)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password_here
```

### 2. **Get Supabase Credentials**

Go to: `https://app.supabase.com/project/mpmrnxbdbouauyphqgic/settings/api`

**Copy these values:**
1. **Project URL** → `SUPABASE_URL` (already in .env)
2. **Anon public key** → `SUPABASE_KEY` 
3. **JWT Secret** → `SUPABASE_JWT_SECRET`

### 3. **Verify Supabase Bucket**

Go to: `https://app.supabase.com/project/mpmrnxbdbouauyphqgic/storage/buckets`

Make sure:
- [ ] Bucket `services-photos` exists
- [ ] It's set to **PUBLIC** (not private)
- [ ] You can create/delete files in it

### 4. **Install Backend Dependencies**

Open terminal in: `backend/` folder

```powershell
npm install
```

This installs the new `multer` package needed for file uploads.

### 5. **Start Backend Server**

In the `backend/` folder:

```powershell
npm run dev
```

Should show: `Server running on http://localhost:5000`

### 6. **Start Admin Panel**

In the `Admin/` folder (separate terminal):

```powershell
npm run dev
```

Should show: `VITE v4.x.x  ready in xxx ms`

### 7. **Test Image Upload**

1. Open admin panel: `http://localhost:5175`
2. Login with your admin password
3. Go to "Landing Page" section
4. Click edit on a service
5. Try uploading an image or paste an Unsplash URL
6. Click Save
7. Verify image displays

## Verification Checklist ✓

Before going live:

- [ ] `.env` file has real Supabase keys (not template values)
- [ ] Backend installs successfully (`npm install`)
- [ ] Backend starts without errors (`npm run dev`)
- [ ] Admin panel starts successfully
- [ ] Can login to admin panel
- [ ] Can navigate to "Landing Page" section
- [ ] Can edit a service
- [ ] Can upload an image (see upload progress)
- [ ] Image saves successfully
- [ ] Image displays on the page
- [ ] Can paste Unsplash URL instead
- [ ] Old image deletes when replaced

## Troubleshooting

### Backend won't start
```
Error: Missing required environment variable: SUPABASE_KEY
```
→ Fill in `.env` file with real values

### "No such file or directory: ../env"
→ `.env` file should be at root level (same folder as `backend/`)

### Upload fails silently
→ Check browser console (F12) and backend logs
→ Verify Supabase bucket is public
→ Check SUPABASE_KEY is correct

### File appears to upload but doesn't show
→ Hard refresh browser (Ctrl+Shift+R)
→ Check if file is actually in Supabase bucket

## File Locations

- `.env` - Root directory (needs your credentials)
- `backend/src/routes/upload.js` - New backend endpoint
- `Admin/src/utils/supabaseUpload.ts` - Frontend utilities
- `Admin/src/admin_panel/pages/HomePageManager.tsx` - Updated UI

## Documentation

Full documentation: `IMAGE_UPLOAD_IMPLEMENTATION.md`

For detailed info about:
- How the API works
- Database schema
- File path formats
- Error handling
- Security considerations

## Support

If you run into issues:

1. Check the `.env` file has real values
2. Check backend is running on port 5000
3. Check Supabase credentials are correct
4. Check browser console for errors (F12)
5. Check backend terminal for error messages
6. Verify `services-photos` bucket is public in Supabase

---

**Status**: Ready for deployment ✅ (once credentials are added)
