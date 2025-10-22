# Contact Submissions Management System - Complete Setup

## ✅ What's Been Created

### Backend (Node.js/Express)

#### 1. **Database Utilities** (`/backend/src/utils/contact-submissions.js`)
- `getAllSubmissions()` - Fetch paginated submissions
- `getSubmissionById()` - Get single submission
- `deleteSubmissionById()` - Delete individual submission
- `deleteAllSubmissions()` - Delete all submissions at once
- `updateSubmissionStatus()` - Mark submissions as read/new
- `getSubmissionsStats()` - Get statistics

#### 2. **API Endpoints** (Protected - Requires Admin JWT Token)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/contact-submissions?page=1&pageSize=10` | Get paginated submissions |
| GET | `/api/admin/contact-submissions/stats` | Get statistics |
| GET | `/api/admin/contact-submissions/:id` | Get single submission |
| DELETE | `/api/admin/contact-submissions/:id` | Delete single submission |
| DELETE | `/api/admin/contact-submissions` | Delete all submissions |
| PATCH | `/api/admin/contact-submissions/:id/status` | Update submission status |

#### 3. **Contact Form Submission Flow**
1. User submits contact form on frontend
2. Backend receives form data at `/api/contact`
3. Email is sent to admin inbox
4. Submission is saved to `contact_submissions` table
5. Admin can view/manage submissions in admin panel

### Frontend (React/Admin Panel)

#### 1. **New Component** (`/Admin/src/admin_panel/components/pages/ContactSubmissionsPage.tsx`)

**Features:**
- ✅ Display all contact submissions in beautiful card layout
- ✅ Paginated view (10 items per page)
- ✅ Expand individual submissions to see full details
- ✅ Delete single submission with confirmation
- ✅ Delete all submissions with modal confirmation
- ✅ Dark/Light theme support
- ✅ Loading states
- ✅ Real-time update after deletion
- ✅ Status badges (new/read)
- ✅ Formatted timestamps
- ✅ Responsive design (mobile-friendly)
- ✅ Statistics dashboard (total, page info)

#### 2. **Updated Routing**
- `/admin-panel/bookings` now shows **Contact Submissions** instead of placeholder
- Sidebar automatically links to this page

---

## 🚀 How to Use

### For Admin Users

1. **Login to Admin Panel**
   - Go to: `http://localhost:5174/admin-panel`
   - Enter admin password

2. **View Submissions**
   - Click "Bookings/queries" in sidebar
   - See all contact submissions
   - Data shows: Name, Email, Phone, Message, Status, Date

3. **Expand Submission Details**
   - Click on any submission card
   - See full message and all details
   - Dog name, service type, etc.

4. **Delete Submission**
   - Click trash icon on any submission
   - Confirm deletion
   - Submission removed from database

5. **Delete All Submissions**
   - Click "Delete All Submissions" button
   - Confirm in modal
   - All submissions deleted at once

6. **Pagination**
   - Use Previous/Next buttons
   - Navigate through pages
   - Shows current page and total

### For Frontend Users

1. **Contact Form Submission**
   - Fill out contact form on website
   - Click submit
   - Email sent to admin
   - Data saved to database ✅

---

## 📊 Database Table Schema

```sql
CREATE TABLE contact_submissions (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  dog_name TEXT,
  service TEXT,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

**Columns:**
- `id` - Unique submission ID
- `name` - Submitter's name
- `email` - Submitter's email
- `phone` - Optional phone number
- `subject` - Submission subject
- `message` - Main message content
- `dog_name` - Name of dog (if applicable)
- `service` - Service type requested
- `status` - 'new' or 'read'
- `created_at` - Submission timestamp
- `updated_at` - Last update timestamp

---

## 🔐 Security

✅ **All admin endpoints are protected by JWT authentication**
- Requires valid admin token in Authorization header
- Token generated on successful login with admin password
- Token includes admin role and 2-hour expiration
- Uses Supabase JWT secret for signing

---

## 📋 API Examples

### Get All Submissions
```bash
curl -X GET http://localhost:5002/api/admin/contact-submissions?page=1&pageSize=10 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Delete Single Submission
```bash
curl -X DELETE http://localhost:5002/api/admin/contact-submissions/1 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Delete All Submissions
```bash
curl -X DELETE http://localhost:5002/api/admin/contact-submissions \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 🎨 UI Features

- **Beautiful Card Layout** - Modern, clean design
- **Dark/Light Mode** - Full theme support
- **Status Badges** - Visual indicators (new/read)
- **Expandable Details** - Click to see full message
- **Action Buttons** - Delete individual submissions
- **Bulk Delete** - Delete all with confirmation
- **Pagination** - Navigate through submissions
- **Loading States** - Spinner while fetching
- **Responsive Design** - Works on mobile, tablet, desktop
- **Stats Dashboard** - Shows totals and current page info

---

## ⚙️ Configuration

**Backend Server**
- Port: 5002
- Base URL: `http://localhost:5002`
- API Prefix: `/api/admin`

**Admin Frontend**
- Port: 5174
- Bookings URL: `http://localhost:5174/admin-panel/bookings`
- Token stored in: `localStorage` as `adminToken`

---

## 📝 Files Created/Modified

### Created Files:
- ✅ `/Admin/src/admin_panel/components/pages/ContactSubmissionsPage.tsx`
- ✅ `/backend/src/utils/contact-submissions.js`
- ✅ `/backend/src/routes/admin.js` (updated)

### Modified Files:
- ✅ `/Admin/src/admin_panel/AdminPanel.tsx` (added import, updated route)

---

## 🔄 Workflow Summary

```
User submits form on website
        ↓
Backend receives submission
        ↓
Email sent to admin ✅
        ↓
Data saved to contact_submissions table ✅
        ↓
Admin logs into admin panel
        ↓
Admin goes to /admin-panel/bookings
        ↓
Admin sees all submissions
        ↓
Admin can delete individual or all submissions
        ↓
Submissions removed from database
```

---

## 🎯 Next Steps (Optional)

1. **Add Export to CSV** - Export submissions as CSV file
2. **Add Filters** - Filter by date, status, service type
3. **Add Search** - Search by name, email, message
4. **Add Auto-Reply** - Send auto-reply to contact person
5. **Add Notifications** - Desktop notifications for new submissions
6. **Add Archive** - Archive old submissions instead of deleting
7. **Add Reply Feature** - Reply to submissions directly from admin panel

---

**✅ Everything is set up and ready to use!**
