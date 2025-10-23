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

// ============================================================
// CONTACT METHODS - DATABASE OPERATIONS
// ============================================================

export async function getAllContactMethods() {
  try {
    const { data, error } = await supabase
      .from('contact_methods')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching contact methods:', error);
    throw error;
  }
}

export async function getContactMethodById(id) {
  try {
    const { data, error } = await supabase
      .from('contact_methods')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching contact method:', error);
    throw error;
  }
}

export async function updateContactMethod(id, updates) {
  try {
    const { data, error } = await supabase
      .from('contact_methods')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error updating contact method:', error);
    throw error;
  }
}

// ============================================================
// HOURS OF OPERATION - DATABASE OPERATIONS
// ============================================================

export async function getAllHours() {
  try {
    const { data, error } = await supabase
      .from('hours_of_operation')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching hours:', error);
    throw error;
  }
}

export async function getHourById(id) {
  try {
    const { data, error } = await supabase
      .from('hours_of_operation')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching hour:', error);
    throw error;
  }
}

export async function updateHour(id, updates) {
  try {
    const { data, error } = await supabase
      .from('hours_of_operation')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error updating hour:', error);
    throw error;
  }
}

// ============================================================
// QUICK FACTS - DATABASE OPERATIONS
// ============================================================

export async function getAllQuickFacts() {
  try {
    const { data, error } = await supabase
      .from('quick_facts')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching quick facts:', error);
    throw error;
  }
}

export async function getQuickFactById(id) {
  try {
    const { data, error } = await supabase
      .from('quick_facts')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching quick fact:', error);
    throw error;
  }
}

export async function updateQuickFact(id, updates) {
  try {
    const { data, error } = await supabase
      .from('quick_facts')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error updating quick fact:', error);
    throw error;
  }
}

// ============================================================
// LOCATION INFO - DATABASE OPERATIONS
// ============================================================

export async function getLocationInfo() {
  try {
    const { data, error } = await supabase
      .from('location_info')
      .select('*')
      .eq('is_active', true)
      .limit(1)
      .single();

    if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows found
    return data || null;
  } catch (error) {
    console.error('Error fetching location info:', error);
    throw error;
  }
}

export async function updateLocationInfo(id, updates) {
  try {
    const { data, error } = await supabase
      .from('location_info')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error updating location info:', error);
    throw error;
  }
}

// ============================================================
// CONTACT FAQ - DATABASE OPERATIONS
// ============================================================

export async function getAllFAQ() {
  try {
    const { data, error } = await supabase
      .from('contact_faq')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching FAQ:', error);
    throw error;
  }
}

export async function getFAQById(id) {
  try {
    const { data, error } = await supabase
      .from('contact_faq')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching FAQ item:', error);
    throw error;
  }
}

export async function createFAQ(question, answer, displayOrder = 999) {
  try {
    const { data, error } = await supabase
      .from('contact_faq')
      .insert([
        {
          question,
          answer,
          display_order: displayOrder,
          is_active: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error creating FAQ:', error);
    throw error;
  }
}

export async function updateFAQ(id, updates) {
  try {
    const { data, error } = await supabase
      .from('contact_faq')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error updating FAQ:', error);
    throw error;
  }
}

export async function deleteFAQ(id) {
  try {
    const { error } = await supabase
      .from('contact_faq')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error('Error deleting FAQ:', error);
    throw error;
  }
}

// ============================================================
// COMBINED ENDPOINT - GET ALL CONTACT PAGE DATA
// ============================================================

export async function getAllContactPageData() {
  try {
    const [methods, hours, quickFacts, location, faq] = await Promise.all([
      getAllContactMethods(),
      getAllHours(),
      getAllQuickFacts(),
      getLocationInfo(),
      getAllFAQ(),
    ]);

    return {
      methods: methods || [],
      hours: hours || [],
      quickFacts: quickFacts || [],
      location: location || null,
      faq: faq || [],
    };
  } catch (error) {
    console.error('Error fetching all contact page data:', error);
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
  getAllContactMethods,
  getContactMethodById,
  updateContactMethod,
  getAllHours,
  getHourById,
  updateHour,
  getAllQuickFacts,
  getQuickFactById,
  updateQuickFact,
  getLocationInfo,
  updateLocationInfo,
  getAllFAQ,
  getFAQById,
  createFAQ,
  updateFAQ,
  deleteFAQ,
  getAllContactPageData,
};
