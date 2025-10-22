# API Testing & Troubleshooting Guide

## 🧪 Testing the API Endpoints

### Prerequisites
1. Admin must be logged in and have a valid JWT token
2. Token is stored in browser localStorage as `adminToken`
3. Backend must be running on port 5002

### Using JavaScript (Frontend)

```javascript
// Get admin token from localStorage
const token = localStorage.getItem('adminToken');

// Fetch all submissions
fetch('http://localhost:5002/api/admin/contact-submissions?page=1&pageSize=10', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
.then(r => r.json())
.then(data => console.log(data));

// Get statistics
fetch('http://localhost:5002/api/admin/contact-submissions/stats', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
.then(r => r.json())
.then(data => console.log(data));

// Delete single submission (ID 1)
fetch('http://localhost:5002/api/admin/contact-submissions/1', {
  method: 'DELETE',
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
.then(r => r.json())
.then(data => console.log(data));

// Delete all submissions
fetch('http://localhost:5002/api/admin/contact-submissions', {
  method: 'DELETE',
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
.then(r => r.json())
.then(data => console.log(data));

// Update submission status
fetch('http://localhost:5002/api/admin/contact-submissions/1/status', {
  method: 'PATCH',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ status: 'read' })
})
.then(r => r.json())
.then(data => console.log(data));
```

### Using Postman or cURL

```bash
# Get token first (login)
curl -X POST http://localhost:5002/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"password":"YOUR_PASSWORD"}'

# Copy token from response, then use it in next requests:

# Get all submissions
curl -X GET "http://localhost:5002/api/admin/contact-submissions?page=1&pageSize=10" \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get statistics
curl -X GET http://localhost:5002/api/admin/contact-submissions/stats \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get single submission
curl -X GET http://localhost:5002/api/admin/contact-submissions/1 \
  -H "Authorization: Bearer YOUR_TOKEN"

# Delete single submission
curl -X DELETE http://localhost:5002/api/admin/contact-submissions/1 \
  -H "Authorization: Bearer YOUR_TOKEN"

# Delete all submissions
curl -X DELETE http://localhost:5002/api/admin/contact-submissions \
  -H "Authorization: Bearer YOUR_TOKEN"

# Update status
curl -X PATCH http://localhost:5002/api/admin/contact-submissions/1/status \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status":"read"}'
```

---

## ❌ Troubleshooting

### Issue: "No token provided" Error

**Problem:** Getting 401 unauthorized error
**Solution:**
1. Make sure admin is logged in
2. Check that token exists: `localStorage.getItem('adminToken')`
3. Token expires after 2 hours - login again if needed
4. Use correct format: `Authorization: Bearer TOKEN_VALUE`

### Issue: "Invalid token" Error

**Problem:** Getting 401 invalid token error
**Solution:**
1. Check token has not expired
2. Verify Supabase JWT secret is correct in .env
3. Login again to get new token
4. Clear browser storage: `localStorage.removeItem('adminToken')`

### Issue: Backend not responding

**Problem:** Connection refused error
**Solution:**
1. Check if backend is running: `npm run dev` in /backend
2. Verify port 5002 is not in use
3. Check .env file is configured
4. Restart backend: `npm run dev`

### Issue: No submissions showing in UI

**Problem:** Frontend shows empty list even after form submissions
**Solution:**
1. Verify contact_submissions table exists in Supabase
2. Check table has data: Go to Supabase Dashboard → Tables → contact_submissions
3. Verify frontend is making API call (check browser console)
4. Check admin token is valid

### Issue: Delete not working

**Problem:** Delete button shows error
**Solution:**
1. Verify you're logged in as admin
2. Check admin token is valid
3. Verify submission ID exists
4. Check browser console for error details

### Issue: 500 Server Error

**Problem:** Backend returning 500 error
**Solution:**
1. Check backend console for error message
2. Verify Supabase connection is working
3. Check .env has SUPABASE_URL and SUPABASE_KEY
4. Restart backend: Stop with Ctrl+C, then `npm run dev`

---

## 📊 Response Examples

### Get All Submissions - Success
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "123-456-7890",
      "subject": "Pet Boarding",
      "message": "I need boarding for my dog",
      "dog_name": "Max",
      "service": "Boarding",
      "status": "new",
      "created_at": "2025-10-23T10:00:00+00:00"
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 10,
    "total": 50,
    "totalPages": 5
  }
}
```

### Delete Single - Success
```json
{
  "success": true,
  "message": "Submission deleted"
}
```

### Delete All - Success
```json
{
  "success": true,
  "message": "All submissions deleted",
  "deletedCount": 50
}
```

### Get Stats - Success
```json
{
  "success": true,
  "stats": {
    "total": 50,
    "new": 35,
    "read": 15
  }
}
```

### Error Response
```json
{
  "message": "Invalid token"
}
```

---

## 🔍 Debugging Tips

### Enable Console Logging
Add this to ContactSubmissionsPage.tsx to debug:

```javascript
// In useEffect after fetchSubmissions
const fetchSubmissions = async (page = 1) => {
  try {
    console.log('📍 Fetching submissions...');
    const token = localStorage.getItem('adminToken');
    console.log('🔑 Token:', token?.substring(0, 20) + '...');
    
    const response = await fetch(
      `http://localhost:5002/api/admin/contact-submissions?page=${page}&pageSize=10`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );

    console.log('📊 Response status:', response.status);
    const data = await response.json();
    console.log('💾 Data:', data);
    
    setSubmissions(data.data || []);
    setPagination(data.pagination);
  } catch (error) {
    console.error('❌ Error:', error);
  }
};
```

### Check Backend Logs
Watch backend console output:
```bash
cd backend
npm run dev
# Look for logs like:
# [timestamp] Saving contact submission to database...
# [timestamp] Deleting submission...
```

### Check Network Tab
In browser DevTools (F12):
1. Go to Network tab
2. Perform action
3. Look for request to `localhost:5002`
4. Check request headers for Authorization
5. Check response status code
6. Check response body for error message

---

## 📈 Performance Tips

### Optimize Large Datasets
If you have thousands of submissions:

```javascript
// Use smaller page size for initial load
const fetchSubmissions = async (page = 1) => {
  const response = await fetch(
    `http://localhost:5002/api/admin/contact-submissions?page=${page}&pageSize=5`,
    // pageSize=5 for faster load on mobile
  );
};
```

### Add Filtering
Future enhancement - filter by date range:

```javascript
// Get last 7 days
fetch('http://localhost:5002/api/admin/contact-submissions?days=7');

// Get specific status
fetch('http://localhost:5002/api/admin/contact-submissions?status=new');
```

---

## 🆘 Need Help?

Check these files for more information:
1. `CONTACT_MANAGEMENT_SETUP.md` - Complete setup guide
2. `SETUP_INSTRUCTIONS.md` - Table creation instructions
3. Backend: `/src/routes/admin.js` - Endpoint definitions
4. Backend: `/src/utils/contact-submissions.js` - Database operations
5. Frontend: `/src/admin_panel/components/pages/ContactSubmissionsPage.tsx` - UI code

---

**Happy Testing! 🚀**
