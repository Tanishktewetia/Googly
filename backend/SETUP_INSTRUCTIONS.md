# Contact Submissions Database Setup

## ✅ What has been set up:

1. **Backend API**: Contact form endpoint at `/api/contact`
2. **Email**: Form submissions are sent to your email
3. **Supabase Connection**: Backend is connected to Supabase
4. **Database Logic**: Code is ready to save submissions

## ⚠️ Manual Step Required: Create Table in Supabase

Follow these steps to create the contact_submissions table:

### 1. Go to Supabase Dashboard
- Visit: https://app.supabase.com
- Select your project
- Go to **SQL Editor**

### 2. Create the Table
Click "New Query" and paste this SQL:

```sql
-- Create the contact submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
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

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_contact_created_at ON contact_submissions(created_at);
CREATE INDEX IF NOT EXISTS idx_contact_status ON contact_submissions(status);

-- Enable Row Level Security
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Create policy to allow inserts from backend
CREATE POLICY "Allow backend to insert" ON contact_submissions
  FOR INSERT WITH CHECK (true);

-- Create policy to allow reading (for admin dashboard)
CREATE POLICY "Allow reading submissions" ON contact_submissions
  FOR SELECT USING (true);
```

### 3. Click "Run"

### 4. Verify the Table Was Created
- Go to **Database** → **Tables**
- You should see `contact_submissions` table

## ✅ After Table Creation

Your contact form will automatically:
1. ✅ Send email to your inbox
2. ✅ Save submission to `contact_submissions` table
3. ⏰ Data includes: name, email, phone, subject, message, dog_name, service
4. 📅 Timestamp for each submission

## 📊 Auto-Delete Old Submissions (Optional)

To automatically delete submissions older than 30 days, create a Supabase cron job:

1. Go to **Extensions** in Supabase
2. Search for **pg_cron**
3. Enable it
4. Run this SQL in SQL Editor:

```sql
-- Delete submissions older than 30 days every day at 2 AM UTC
SELECT cron.schedule('delete-old-submissions', '0 2 * * *', $$
  DELETE FROM contact_submissions
  WHERE created_at < NOW() - INTERVAL '30 days'
$$);
```
---

That's it! Your contact form database is now ready! 🎉
