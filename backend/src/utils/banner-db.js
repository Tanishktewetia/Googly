import supabase from '../config/supabase.js';

/**
 * Gets the active banner content from database
 * @returns {Promise<Object>} Banner object
 */
export async function getBanner() {
  try {
    const { data, error } = await supabase
      .from('banner')
      .select('*')
      .eq('is_active', true)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        // No active banner found, return default
        console.log('⚠️ No active banner found, returning default');
        return {
          id: null,
          title: 'Limited period offer',
          subtitle: 'Flat 30% OFF on Grooming',
          is_active: false
        };
      }
      console.error('❌ Database error fetching banner:', error);
      throw new Error(`Failed to fetch banner: ${error.message}`);
    }

    return data;
  } catch (error) {
    console.error('❌ Error fetching banner:', error);
    throw error;
  }
}

/**
 * Gets all banners (admin only)
 * @returns {Promise<Array>} Array of all banners
 */
export async function getAllBanners() {
  try {
    const { data, error } = await supabase
      .from('banner')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('❌ Database error fetching banners:', error);
      throw new Error(`Failed to fetch banners: ${error.message}`);
    }

    return data || [];
  } catch (error) {
    console.error('❌ Error fetching banners:', error);
    throw error;
  }
}

/**
 * Updates banner content
 * @param {number} id - Banner ID
 * @param {Object} bannerData - Updated banner data
 * @returns {Promise<Object>} Updated banner
 */
export async function updateBanner(id, bannerData) {
  try {
    console.log('💾 Updating banner ID:', id);
    console.log('📦 Received data:', JSON.stringify(bannerData, null, 2));

    const updatePayload = {};
    
    if (bannerData.title !== undefined) updatePayload.title = bannerData.title;
    if (bannerData.subtitle !== undefined) updatePayload.subtitle = bannerData.subtitle;
    if (bannerData.is_active !== undefined) updatePayload.is_active = bannerData.is_active;

    console.log('📤 Update payload:', JSON.stringify(updatePayload, null, 2));

    const { data, error } = await supabase
      .from('banner')
      .update(updatePayload)
      .eq('id', parseInt(id))
      .select();

    if (error) {
      console.error('❌ Database error:', error);
      throw new Error(`Failed to update banner: ${error.message}`);
    }

    console.log('✅ Banner updated successfully:', JSON.stringify(data[0], null, 2));
    return data[0];
  } catch (error) {
    console.error('❌ Error updating banner:', error);
    throw error;
  }
}

/**
 * Creates a new banner
 * @param {Object} bannerData - Banner data
 * @returns {Promise<Object>} Created banner
 */
export async function createBanner(bannerData) {
  try {
    console.log('💾 Creating new banner...');

    const { data, error } = await supabase
      .from('banner')
      .insert([
        {
          title: bannerData.title || 'Limited period offer',
          subtitle: bannerData.subtitle || 'Flat 30% OFF on Grooming',
          is_active: bannerData.is_active !== false,
        },
      ])
      .select();

    if (error) {
      console.error('❌ Database error:', error);
      throw new Error(`Failed to create banner: ${error.message}`);
    }

    console.log('✅ Banner created successfully, ID:', data[0]?.id);
    return data[0];
  } catch (error) {
    console.error('❌ Error creating banner:', error);
    throw error;
  }
}

/**
 * Deactivates all other banners and activates the specified one
 * @param {number} id - Banner ID to activate
 * @returns {Promise<Object>} Activated banner
 */
export async function activateBanner(id) {
  try {
    console.log('⚡ Activating banner ID:', id);

    // Deactivate all banners
    await supabase
      .from('banner')
      .update({ is_active: false })
      .neq('id', id);

    // Activate the specified banner
    const { data, error } = await supabase
      .from('banner')
      .update({ is_active: true })
      .eq('id', parseInt(id))
      .select();

    if (error) {
      console.error('❌ Database error:', error);
      throw new Error(`Failed to activate banner: ${error.message}`);
    }

    console.log('✅ Banner activated successfully');
    return data[0];
  } catch (error) {
    console.error('❌ Error activating banner:', error);
    throw error;
  }
}
