/**
 * Setup script to create contact_submissions table in Supabase
 * Run this once to initialize the database table
 */

import supabase from './src/config/supabase.js'

async function setupDatabase() {
  try {
    console.log('🔍 Checking if contact_submissions table exists...\n')

    // Try to insert a test record to verify table exists
    const { data, error } = await supabase
      .from('contact_submissions')
      .select('count')
      .limit(0)

    if (error && error.message.includes('not found')) {
      console.log('❌ Table does not exist!')
      console.log('\n📋 Please create the table manually in Supabase:')
      console.log('\n1. Go to https://app.supabase.com')
      console.log('2. Select your project')
      console.log('3. Go to SQL Editor')
      console.log('4. Create a new query and paste this SQL:')
      console.log(`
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

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_contact_created_at ON contact_submissions(created_at);
CREATE INDEX IF NOT EXISTS idx_contact_status ON contact_submissions(status);

-- Enable RLS
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Allow inserting submissions" ON contact_submissions
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow reading submissions" ON contact_submissions
  FOR SELECT USING (true);

CREATE POLICY "Allow deleting submissions" ON contact_submissions
  FOR DELETE USING (true);
      `)
      return false
    }

    if (error) {
      throw error
    }

    console.log('✅ Table exists and is accessible!')
    return true
  } catch (error) {
    console.error('❌ Error:', error.message)
    return false
  }
}

setupDatabase()
