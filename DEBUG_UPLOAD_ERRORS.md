# Debug: "Error saving service: Failed to fetch"

## What This Error Means

The browser couldn't reach the backend API endpoint to upload the image. This typically happens when:

1. ❌ Backend server is NOT running
2. ❌ `.env` file is missing Supabase credentials
3. ❌ Backend dependencies not installed (`multer` missing)
4. ❌ CORS preflight request failed
5. ❌ Wrong port or URL in frontend

## Step-by-Step Debugging

### Step 1: Verify Backend is Running

Open a terminal in the `backend/` folder and run:

```powershell
npm run dev
```

You should see:
```
Server running on http://localhost:5000
```

**If you see errors**, check Step 2 and 3.

### Step 2: Check Environment Variables

Open `.env` file at the root and verify:

```env
SUPABASE_URL=https://mpmrnxbdbouauyphqgic.supabase.co  ✅ Should exist
SUPABASE_KEY=eyJ...                                      ❌ Should NOT be template
ADMIN_PASS=$2b$10$...                                   ❌ Should NOT be template
```

**If any are template values** (like `your_supabase_key_here`), fill them in from Supabase:
1. Go to: https://app.supabase.com/project/mpmrnxbdbouauyphqgic/settings/api
2. Copy "Anon public key"
3. Paste into `SUPABASE_KEY` in `.env`

**After editing .env**, restart the backend!

### Step 3: Verify Dependencies

In `backend/` folder, run:

```powershell
npm list multer
```

If missing, install it:

```powershell
npm install
```

Should show:
```
multer@1.4.5
```

### Step 4: Check CORS Configuration

In `backend/src/server.js`, verify CORS settings (lines 39-46):

```javascript
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5174', 'http://localhost:5175'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']  // ✅ MUST have this
}));
```

If missing the last two lines, it might cause CORS errors.

### Step 5: Check Upload Route

In `backend/src/server.js`, verify the route is registered (around line 352):

```javascript
app.use('/api/upload', uploadRoutes);  // ✅ Should exist
```

### Step 6: Test Backend Directly

Open browser console (F12) and run:

```javascript
fetch('http://localhost:5000/api/health')
  .then(r => r.json())
  .then(d => console.log('✅ Backend OK:', d))
  .catch(e => console.error('❌ Backend not running:', e))
```

Should show:
```
✅ Backend OK: {status: 'ok', timestamp: '...'}
```

If you see `❌ Backend not running`, verify Step 1.

### Step 7: Check Browser Console

1. Open Admin Panel: `http://localhost:5175`
2. Press `F12` to open Developer Tools
3. Go to "Console" tab
4. Try uploading an image
5. Look for detailed error messages

Common errors to look for:
- `Failed to fetch` → Backend not running
- `CORS error` → CORS not configured properly
- `403/401` → Authentication issue
- `413 Payload Too Large` → File too big
- `415 Unsupported Media Type` → File type not allowed

### Step 8: Check Network Tab

1. Open Developer Tools (F12)
2. Go to "Network" tab
3. Try uploading an image
4. Look for the request to `http://localhost:5000/api/upload/supabase`

**Check the request:**
- Status code (200 = success, 4xx = client error, 5xx = server error)
- Response body (should show error message)
- Headers (check Authorization header is present)

**Check if preflight OPTIONS request passes:**
- Look for OPTIONS request before POST
- Status should be 200

## Quick Checklist

Before trying to upload again:

- [ ] Backend running? (`npm run dev` in backend/)
- [ ] .env has real SUPABASE_KEY? (not template)
- [ ] multer installed? (`npm list multer`)
- [ ] CORS configured? (allowedHeaders includes Authorization)
- [ ] Upload route registered? (app.use('/api/upload', uploadRoutes))
- [ ] No errors in backend console?
- [ ] Browser console shows detailed error? (F12)

## If Still Failing

Please check backend terminal for errors and share:

1. Full error message from admin panel
2. Full error message from backend terminal
3. What you see in browser console (F12)
4. What you see in Network tab (F12)

## Common Solutions

### "Missing SUPABASE_URL or SUPABASE_KEY environment variables"
→ Update .env and restart backend

### "Failed to fetch"
→ Backend not running: `npm run dev` in backend/

### "CORS error"
→ Restart backend after installing multer

### "413 Payload Too Large"
→ File is too big (>10MB), try smaller image

### "404 Not Found"
→ Upload route not registered in server.js

### "401 Unauthorized"
→ Admin token missing or expired, re-login

## Manual Test

Run this test script:

```bash
node backend/test-upload.js
```

This will test:
1. If backend is running
2. If CORS preflight works
3. If upload endpoint responds

## Restart Everything

If nothing works, do a complete restart:

```powershell
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Admin (in separate terminal)
cd Admin
npm run dev

# Then try uploading in browser
```

Remember to:
- Wait for "Server running" message
- Wait for "ready in" message
- Then try upload in browser
- Check F12 console for errors
