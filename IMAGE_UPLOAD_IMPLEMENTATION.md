# Image Upload Implementation Guide

## Overview

This document outlines the image upload feature implemented for the landing page services in the GooglyPet admin panel.

## What Was Implemented

### 1. **Backend Upload API** (`backend/src/routes/upload.js`)

Created a new backend route handler with two endpoints:

#### **POST `/api/upload/supabase`** - Upload image file
- **Purpose**: Handle file uploads to Supabase storage
- **Accepts**: 
  - `file`: Image file (multipart/form-data)
  - `path`: File path in Supabase (e.g., `landing-page-services/filename.jpg`)
  - `bucket`: Bucket name (e.g., `services-photos`)
- **Returns**: 
  ```json
  {
    "success": true,
    "data": {
      "path": "landing-page-services/timestamp-random-filename.jpg",
      "publicUrl": "https://mpmrnxbdbouauyphqgic.supabase.co/storage/v1/object/public/services-photos/landing-page-services/...",
      "bucketPath": "services-photos/landing-page-services/..."
    }
  }
  ```
- **Features**:
  - Validates image file type (only image/* MIME types)
  - Enforces 10MB file size limit
  - Uses memory storage for fast processing
  - Automatically generates public URL

#### **DELETE `/api/upload/supabase`** - Delete image file
- **Purpose**: Remove old images from Supabase storage
- **Accepts**:
  - `path`: File path to delete (can be full URL or just path)
  - `bucket`: Bucket name
- **Returns**:
  ```json
  {
    "success": true,
    "message": "File deleted successfully"
  }
  ```
- **Features**:
  - Handles both full URLs and file paths
  - Automatically extracts path from full URLs
  - Graceful error handling

### 2. **Frontend Upload Utilities** (`Admin/src/utils/supabaseUpload.ts`)

Created utility functions for frontend integration:

#### **`uploadImageToSupabase(file, folderPath)`**
- Generates unique filename (timestamp + random + original name)
- Sends multipart/form-data to backend
- Handles authentication with admin token
- Returns `{ path, publicUrl }`

#### **`deleteImageFromSupabase(imageUrl)`**
- Extracts file path from URL or uses direct path
- Sends DELETE request to backend
- Handles both full URLs and simple paths

### 3. **Admin Panel UI Update** (`Admin/src/admin_panel/pages/HomePageManager.tsx`)

Enhanced the service form with dual-image management:

#### **ServiceForm Component Changes**
- **Added Image URL Input Field**: For pasting Unsplash or any external image URLs
- **Kept File Upload Input**: For uploading new images to Supabase
- **Visual Indicator**: Green border shows when file is selected for upload
- **Helper Text**: Explains both input options with emoji

#### **Enhanced Save Logic (`handleSaveService()`)**

Smart image handling that:
1. Validates that either image URL OR file is provided
2. If file uploaded:
   - Deletes old Supabase image (if exists)
   - Uploads new file to Supabase
   - Uses returned public URL
3. If only URL provided:
   - Uses the URL directly (Unsplash case)
4. Saves the database with the appropriate URL
5. Provides comprehensive error messages

### 4. **Environment Configuration** (`.env`)

Created template environment file with required variables:
```env
# Supabase Configuration
SUPABASE_URL=https://mpmrnxbdbouauyphqgic.supabase.co
SUPABASE_KEY=your_supabase_anon_key_here
SUPABASE_JWT_SECRET=your_jwt_secret_here

# Admin Authentication
ADMIN_PASS=your_admin_password_here
```

### 5. **Backend Dependencies** (`backend/package.json`)

Added required packages:
- `multer@^1.4.5` - For multipart form data handling
- No uuid needed (removed)

## How It Works - User Flow

### **Scenario 1: Using External Image URL (Unsplash)**
1. Admin enters Unsplash URL in "Image URL" field
2. Clicks "Save"
3. URL saved directly to database
4. Frontend displays Unsplash image

### **Scenario 2: Uploading New Image to Supabase**
1. Admin clicks file upload input
2. Selects image from computer
3. Image name and preview shown
4. Clicks "Save"
5. Backend:
   - Deletes old Supabase image (if exists)
   - Uploads new file to Supabase with unique filename
   - Returns public URL
6. Public URL saved to database
7. Frontend displays Supabase image

### **Scenario 3: Switching from Unsplash to Supabase**
1. Service currently has Unsplash URL
2. Admin selects new file for upload
3. Clicks "Save"
4. Backend:
   - Skips deletion (Unsplash URL, not in Supabase)
   - Uploads new file to Supabase
   - Returns public URL
5. URL replaced in database
6. Frontend now displays Supabase image

### **Scenario 4: Replacing Supabase Image with Another Supabase Image**
1. Service has existing Supabase image
2. Admin selects different file for upload
3. Clicks "Save"
4. Backend:
   - **Deletes old image from Supabase**
   - Uploads new file to Supabase
   - Returns public URL
5. URL replaced in database
6. Frontend displays new Supabase image
7. Old image cleaned up from storage

## API Endpoints

### Base URL
- Development: `http://localhost:5000/api`
- Production: (depends on deployment)

### Endpoints
- `POST /upload/supabase` - Upload image
- `DELETE /upload/supabase` - Delete image

### Headers
- `Authorization: Bearer {adminToken}` - From admin login
- `Content-Type`: Automatic for multipart, JSON for DELETE

## Supabase Configuration

### Storage Bucket
- **Name**: `services-photos`
- **Public**: Yes (anyone can view URLs)
- **Folder**: `landing-page-services/`

### File Path Format
```
{SUPABASE_URL}/storage/v1/object/public/services-photos/landing-page-services/FILENAME
```

### File Naming Convention
- Generated filename format: `{timestamp}-{random-string}-{original-filename}`
- Example: `1704067200000-a7x9k2f-profile.jpg`
- Prevents filename collisions and tracks upload time

## Database Integration

### Table: `home_page_services`

#### Field: `image_url`
- Type: TEXT/VARCHAR
- Stores: Full public URL
- Source: Can be Unsplash or Supabase
- No distinction made in database

### Examples
```
https://images.unsplash.com/photo-xxx (Unsplash)
https://mpmrnxbdbouauyphqgic.supabase.co/storage/v1/object/public/services-photos/... (Supabase)
```

## Error Handling

### Frontend (Admin Panel)
- Shows user-friendly error messages
- Validates inputs before submission
- Handles network errors gracefully
- Provides retry capability

### Backend Upload Endpoint
- Validates file type (images only)
- Enforces size limit (10MB)
- Returns descriptive error messages
- Logs errors to console

### Backend Delete Endpoint
- Handles missing files gracefully
- Accepts multiple path formats
- Returns success even if file already deleted

## Testing Checklist

After implementation, verify:

- [ ] **Upload New Image**
  - [ ] Select image file
  - [ ] Preview shows selected image
  - [ ] Click Save
  - [ ] Image uploaded to Supabase
  - [ ] URL saved to database
  - [ ] Frontend displays image

- [ ] **Use Unsplash URL**
  - [ ] Paste Unsplash URL in URL field
  - [ ] Click Save
  - [ ] URL saved directly (no upload)
  - [ ] Frontend displays Unsplash image

- [ ] **Replace Supabase Image**
  - [ ] Service has existing Supabase image
  - [ ] Select different image file
  - [ ] Click Save
  - [ ] Old image deleted from Supabase
  - [ ] New image uploaded
  - [ ] URL updated in database

- [ ] **Switch from Unsplash to Supabase**
  - [ ] Service has Unsplash URL
  - [ ] Select image file
  - [ ] Click Save
  - [ ] Unsplash URL not used
  - [ ] New image uploaded to Supabase
  - [ ] URL in database updated

- [ ] **Error Handling**
  - [ ] Try uploading non-image file
  - [ ] Try uploading file > 10MB
  - [ ] Try saving without image
  - [ ] Check error messages display

## Deployment Notes

1. **Environment Variables**: Ensure `.env` file has actual values:
   - `SUPABASE_URL` - From Supabase project settings
   - `SUPABASE_KEY` - Anon key from Supabase API keys
   - `ADMIN_PASS` - Strong password for admin login

2. **CORS Configuration**: Backend already configured to allow:
   - `http://localhost:3000` (dev)
   - `http://localhost:5174` (dev)
   - `http://localhost:5175` (dev)
   - Update for production URLs

3. **Supabase Setup**:
   - Ensure `services-photos` bucket exists
   - Set bucket to public
   - Verify RLS policies allow your use case

4. **Dependencies**: Install new packages
   ```bash
   cd backend
   npm install
   ```

## File Manifest

### New Files Created
- `backend/src/routes/upload.js` - Backend upload handler
- `.env` - Environment configuration template
- `Admin/src/utils/supabaseUpload.ts` - Frontend utilities (from previous phase)

### Files Modified
- `backend/src/server.js` - Added upload route import and registration
- `backend/package.json` - Added multer dependency
- `Admin/src/admin_panel/pages/HomePageManager.tsx` - Updated service form UI and save logic (from previous phase)
- `Admin/src/utils/supabaseUpload.ts` - Updated API ports (from previous phase)

## Next Steps

1. **Get Supabase Credentials**:
   - Go to Supabase project settings
   - Copy SUPABASE_URL (already in code)
   - Get SUPABASE_KEY (anon key)
   - Get JWT_SECRET if needed

2. **Update .env File**:
   - Fill in actual values (NOT template values)
   - Set `ADMIN_PASS` to secure password

3. **Install Backend Dependencies**:
   ```bash
   cd backend
   npm install
   ```

4. **Start Backend**:
   ```bash
   npm run dev  # development with nodemon
   # or
   npm start    # production
   ```

5. **Start Admin Panel**:
   ```bash
   cd Admin
   npm run dev
   ```

6. **Test Image Upload**:
   - Navigate to Landing Page in admin panel
   - Try all scenarios from testing checklist
   - Verify images display correctly

## Troubleshooting

### "Missing SUPABASE_URL or SUPABASE_KEY"
- Check `.env` file has correct values
- Restart backend server after .env changes
- Verify dotenv loads from correct path

### "Only image files are allowed"
- File must have image/* MIME type
- Try different image format (jpg, png, webp)

### "File deleted successfully" but image still shows
- Browser cache - hard refresh (Ctrl+Shift+R)
- CDN cache - may take time to propagate

### Upload hangs/times out
- Check file size (10MB limit)
- Verify Supabase bucket is accessible
- Check network connection

### 401 Unauthorized
- Admin token missing or expired
- Re-login to admin panel
- Check localStorage for adminToken

## Security Considerations

1. **File Validation**:
   - Only image files accepted
   - 10MB size limit enforced
   - Unique filenames prevent overwrites

2. **Authentication**:
   - Admin token required for uploads
   - Backend verifies token on each request

3. **Supabase RLS**:
   - Using anon key (SUPABASE_KEY)
   - RLS policies should enforce security
   - Verify bucket permissions

4. **CORS**:
   - Limited to known origins
   - Add production URLs before deploying

## Summary

The image upload feature is now fully integrated with:
- ✅ Backend API endpoints for upload/delete
- ✅ Frontend utilities for Supabase integration  
- ✅ Admin UI with dual-input (URL + file)
- ✅ Smart save logic with automatic cleanup
- ✅ Comprehensive error handling
- ✅ Unique filename generation
- ✅ Support for both Unsplash and Supabase images

Users can now manage landing page service images through the admin panel, choosing between external URLs or uploading to Supabase storage!
