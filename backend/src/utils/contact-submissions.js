import supabase from '../config/supabase.js';

/**
 * Get all contact submissions with optional pagination
 */
export async function getAllSubmissions(page = 1, pageSize = 10) {
  try {
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    const { data, error, count } = await supabase
      .from('contact_submissions')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(from, to);

    if (error) throw error;

    return {
      success: true,
      data,
      pagination: {
        page,
        pageSize,
        total: count,
        totalPages: Math.ceil(count / pageSize),
      },
    };
  } catch (error) {
    console.error('❌ Error fetching submissions:', error);
    throw error;
  }
}

/**
 * Get a single submission by ID
 */
export async function getSubmissionById(id) {
  try {
    const { data, error } = await supabase
      .from('contact_submissions')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error) {
    console.error('❌ Error fetching submission:', error);
    throw error;
  }
}

/**
 * Delete a single submission by ID
 */
export async function deleteSubmissionById(id) {
  try {
    console.log(`🗑️  Deleting submission ${id}...`);

    const { error } = await supabase
      .from('contact_submissions')
      .delete()
      .eq('id', id);

    if (error) throw error;

    console.log(`✅ Submission ${id} deleted successfully`);
    return { success: true, message: 'Submission deleted' };
  } catch (error) {
    console.error('❌ Error deleting submission:', error);
    throw error;
  }
}

/**
 * Delete all submissions
 */
export async function deleteAllSubmissions() {
  try {
    console.log('🗑️  Deleting all submissions...');

    const { data: allIds, error: fetchError } = await supabase
      .from('contact_submissions')
      .select('id');

    if (fetchError) throw fetchError;

    if (allIds.length === 0) {
      return { success: true, message: 'No submissions to delete', deletedCount: 0 };
    }

    const { error: deleteError } = await supabase
      .from('contact_submissions')
      .delete()
      .neq('id', -1); // Delete all rows

    if (deleteError) throw deleteError;

    console.log(`✅ All ${allIds.length} submissions deleted successfully`);
    return { success: true, message: 'All submissions deleted', deletedCount: allIds.length };
  } catch (error) {
    console.error('❌ Error deleting all submissions:', error);
    throw error;
  }
}

/**
 * Update submission status
 */
export async function updateSubmissionStatus(id, status) {
  try {
    const { error } = await supabase
      .from('contact_submissions')
      .update({ status, updated_at: new Date() })
      .eq('id', id);

    if (error) throw error;

    return { success: true, message: 'Status updated' };
  } catch (error) {
    console.error('❌ Error updating status:', error);
    throw error;
  }
}

/**
 * Get submissions statistics
 */
export async function getSubmissionsStats() {
  try {
    const { data: allData, error } = await supabase
      .from('contact_submissions')
      .select('status');

    if (error) throw error;

    const stats = {
      total: allData.length,
      new: allData.filter((s) => s.status === 'new').length,
      read: allData.filter((s) => s.status === 'read').length,
    };

    return { success: true, stats };
  } catch (error) {
    console.error('❌ Error fetching stats:', error);
    throw error;
  }
}
