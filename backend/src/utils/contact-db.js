import supabase from '../config/supabase.js';

/**
 * Saves a contact form submission to the Supabase database
 * @param {Object} contactData - The contact form data
 * @param {string} contactData.name - Contact person name
 * @param {string} contactData.email - Contact email
 * @param {string} contactData.subject - Submission subject
 * @param {string} contactData.message - Main message
 * @param {string} [contactData.phone] - Optional phone number
 * @param {string} [contactData.dogName] - Optional dog name
 * @param {string} [contactData.service] - Optional service type
 * @returns {Promise<Object>} Response with id and success status
 */
export async function saveContactSubmission(contactData) {
  try {
    console.log('💾 Saving contact submission to database...');

    const { data, error } = await supabase
      .from('contact_submissions')
      .insert([
        {
          name: contactData.name,
          email: contactData.email,
          phone: contactData.phone || null,
          subject: contactData.subject,
          message: contactData.message,
          dog_name: contactData.dogName || null,
          service: contactData.service || null,
          status: 'new',
        },
      ])
      .select();

    if (error) {
      console.error('❌ Database error:', error);
      throw new Error(`Failed to save submission: ${error.message}`);
    }

    console.log('✅ Submission saved successfully, ID:', data[0]?.id);
    return {
      success: true,
      id: data[0]?.id,
      message: 'Submission saved to database',
    };
  } catch (error) {
    console.error('❌ Error saving contact submission:', error);
    throw error;
  }
}

/**
 * Retrieves all contact submissions (admin only)
 * @returns {Promise<Array>} Array of contact submissions
 */
export async function getContactSubmissions() {
  try {
    const { data, error } = await supabase
      .from('contact_submissions')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching submissions:', error);
    throw error;
  }
}

/**
 * Updates a submission status
 * @param {number} id - Submission ID
 * @param {string} status - New status (new, read, replied)
 * @returns {Promise<Object>} Updated submission
 */
export async function updateSubmissionStatus(id, status) {
  try {
    const { data, error } = await supabase
      .from('contact_submissions')
      .update({ status, updated_at: new Date() })
      .eq('id', id)
      .select();

    if (error) throw error;
    return data[0];
  } catch (error) {
    console.error('Error updating submission status:', error);
    throw error;
  }
}

/**
 * Deletes a specific submission
 * @param {number} id - Submission ID
 * @returns {Promise<boolean>} Success status
 */
export async function deleteSubmission(id) {
  try {
    const { error } = await supabase
      .from('contact_submissions')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error deleting submission:', error);
    throw error;
  }
}

/**
 * Deletes all submissions from the database
 * @returns {Promise<number>} Number of deleted records
 */
export async function deleteAllSubmissions() {
  try {
    console.log('🗑️  Deleting all submissions...');
    
    const { data, error } = await supabase
      .from('contact_submissions')
      .delete()
      .neq('id', -1)
      .select();

    if (error) throw error;
    
    const deletedCount = data?.length || 0;
    console.log(`✅ Deleted ${deletedCount} submissions`);
    return deletedCount;
  } catch (error) {
    console.error('Error deleting all submissions:', error);
    throw error;
  }
}

/**
 * Manually triggers cleanup of expired submissions
 * @returns {Promise<number>} Number of deleted records
 */
export async function cleanupExpiredSubmissions() {
  try {
    console.log('🗑️  Cleaning up expired submissions...');
    
    const { data, error } = await supabase
      .from('contact_submissions')
      .delete()
      .lt('expires_at', new Date())
      .select();

    if (error) throw error;
    
    const deletedCount = data?.length || 0;
    console.log(`✅ Deleted ${deletedCount} expired submissions`);
    return deletedCount;
  } catch (error) {
    console.error('Error cleaning up expired submissions:', error);
    throw error;
  }
}

export default {
  saveContactSubmission,
  getContactSubmissions,
  updateSubmissionStatus,
  deleteSubmission,
  deleteAllSubmissions,
  cleanupExpiredSubmissions,
};
