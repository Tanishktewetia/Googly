import supabase from '../config/supabase.js';

/**
 * Gets all deals content from database
 * @returns {Promise<Array>} Array of deals
 */
export async function getDeals() {
  try {
    const { data, error } = await supabase
      .from('deals')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('❌ Database error fetching deals:', error);
      throw new Error(`Failed to fetch deals: ${error.message}`);
    }

    return data || [];
  } catch (error) {
    console.error('❌ Error fetching deals:', error);
    throw error;
  }
}

/**
 * Gets a specific deal by ID
 * @param {number} id - Deal ID
 * @returns {Promise<Object>} Deal object
 */
export async function getDealById(id) {
  try {
    const { data, error } = await supabase
      .from('deals')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('❌ Database error fetching deal:', error);
      throw new Error(`Failed to fetch deal: ${error.message}`);
    }

    return data;
  } catch (error) {
    console.error('❌ Error fetching deal:', error);
    throw error;
  }
}

/**
 * Creates a new deal
 * @param {Object} dealData - Deal content
 * @returns {Promise<Object>} Created deal
 */
export async function createDeal(dealData) {
  try {
    console.log('💾 Creating new deal...');

    const { data, error } = await supabase
      .from('deals')
      .insert([
        {
          title: dealData.title,
          description: dealData.description,
          discount_percentage: dealData.discountPercentage,
          main_text: dealData.mainText,
          items: dealData.items, // JSON array
          cta_text: dealData.ctaText,
          footer_text: dealData.footerText,
          is_active: dealData.isActive !== false,
        },
      ])
      .select();

    if (error) {
      console.error('❌ Database error:', error);
      throw new Error(`Failed to create deal: ${error.message}`);
    }

    console.log('✅ Deal created successfully, ID:', data[0]?.id);
    return data[0];
  } catch (error) {
    console.error('❌ Error creating deal:', error);
    throw error;
  }
}

/**
 * Updates an existing deal
 * @param {number} id - Deal ID
 * @param {Object} dealData - Updated deal content
 * @returns {Promise<Object>} Updated deal
 */
export async function updateDeal(id, dealData) {
  try {
    console.log('💾 Updating deal ID:', id);
    console.log('📦 Received data:', JSON.stringify(dealData, null, 2));

    const updatePayload = {};
    
    // Handle both camelCase and snake_case field names
    if (dealData.title !== undefined) updatePayload.title = dealData.title;
    if (dealData.description !== undefined) updatePayload.description = dealData.description;
    
    // Handle discount_percentage (from frontend) or discountPercentage (from backend)
    if (dealData.discount_percentage !== undefined) {
      updatePayload.discount_percentage = parseInt(dealData.discount_percentage);
    } else if (dealData.discountPercentage !== undefined) {
      updatePayload.discount_percentage = dealData.discountPercentage;
    }
    
    // Handle main_text (from frontend) or mainText (from backend)
    if (dealData.main_text !== undefined) {
      updatePayload.main_text = dealData.main_text;
    } else if (dealData.mainText !== undefined) {
      updatePayload.main_text = dealData.mainText;
    }
    
    if (dealData.items !== undefined) updatePayload.items = dealData.items;
    
    // Handle cta_text (from frontend) or ctaText (from backend)
    if (dealData.cta_text !== undefined) {
      updatePayload.cta_text = dealData.cta_text;
    } else if (dealData.ctaText !== undefined) {
      updatePayload.cta_text = dealData.ctaText;
    }
    
    // Handle footer_text (from frontend) or footerText (from backend)
    if (dealData.footer_text !== undefined) {
      updatePayload.footer_text = dealData.footer_text;
    } else if (dealData.footerText !== undefined) {
      updatePayload.footer_text = dealData.footerText;
    }
    
    // Handle is_active (from frontend) or isActive (from backend)
    if (dealData.is_active !== undefined) {
      updatePayload.is_active = dealData.is_active;
    } else if (dealData.isActive !== undefined) {
      updatePayload.is_active = dealData.isActive;
    }

    console.log('📤 Update payload:', JSON.stringify(updatePayload, null, 2));

    const { data, error } = await supabase
      .from('deals')
      .update(updatePayload)
      .eq('id', parseInt(id))
      .select();

    if (error) {
      console.error('❌ Database error:', error);
      throw new Error(`Failed to update deal: ${error.message}`);
    }

    console.log('✅ Deal updated successfully:', JSON.stringify(data[0], null, 2));
    return data[0];
  } catch (error) {
    console.error('❌ Error updating deal:', error);
    throw error;
  }
}

/**
 * Deletes a deal
 * @param {number} id - Deal ID
 * @returns {Promise<Object>} Deletion result
 */
export async function deleteDeal(id) {
  try {
    console.log('🗑️ Deleting deal ID:', id);

    const { error } = await supabase
      .from('deals')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('❌ Database error:', error);
      throw new Error(`Failed to delete deal: ${error.message}`);
    }

    console.log('✅ Deal deleted successfully');
    return { success: true };
  } catch (error) {
    console.error('❌ Error deleting deal:', error);
    throw error;
  }
}
