import supabase from '../config/supabase.js'

export async function getWhatsappConfig() {
  try {
    console.log('🔄 Fetching WhatsApp config from database...')
    
    const { data, error } = await supabase
      .from('whatsapp_config')
      .select('*')
      .eq('is_active', true)
      .single()

    if (error) {
      console.error('❌ Database error:', error.message, error.code)
      // If no active row found, return default
      if (error.code === 'PGRST116') {
        console.log('ℹ️ No active config found, using default')
        return {
          id: 1,
          whatsapp_link: 'https://wa.me/918265838679',
          is_active: true
        }
      }
      throw error
    }

    if (!data) {
      console.log('ℹ️ No data returned, using default')
      return {
        id: 1,
        whatsapp_link: 'https://wa.me/918265838679',
        is_active: true
      }
    }

    console.log('✅ WhatsApp config fetched successfully:', data)
    return data
  } catch (error) {
    console.error('❌ Error in getWhatsappConfig:', error.message)
    return {
      id: 1,
      whatsapp_link: 'https://wa.me/918265838679',
      is_active: true
    }
  }
}

export async function getAllWhatsappConfigs() {
  try {
    const { data, error } = await supabase
      .from('whatsapp_config')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('❌ Error fetching whatsapp configs:', error)
      return []
    }

    console.log('💾 All whatsapp configs fetched:', data)
    return data || []
  } catch (error) {
    console.error('❌ Error in getAllWhatsappConfigs:', error)
    return []
  }
}

export async function updateWhatsappConfig(id, configData) {
  try {
    console.log('🔄 Updating whatsapp config:', { id, configData })
    
    const updatePayload = {}

    if (configData.whatsapp_link) {
      updatePayload.whatsapp_link = configData.whatsapp_link
    }
    if (configData.is_active !== undefined) {
      updatePayload.is_active = configData.is_active
    }
    
    if (Object.keys(updatePayload).length === 0) {
      console.warn('⚠️ No fields to update')
      return null
    }

    updatePayload.updated_at = new Date().toISOString()

    console.log('📝 Update payload:', updatePayload)

    const { data, error } = await supabase
      .from('whatsapp_config')
      .update(updatePayload)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('❌ Database error during update:', error.message, error)
      throw error
    }

    console.log('✅ WhatsApp config updated successfully:', data)
    return data
  } catch (error) {
    console.error('❌ Error in updateWhatsappConfig:', error.message)
    throw error
  }
}

export async function createWhatsappConfig(configData) {
  try {
    const { data, error } = await supabase
      .from('whatsapp_config')
      .insert([
        {
          whatsapp_link: configData.whatsapp_link || 'https://wa.me/918265838679',
          is_active: configData.is_active !== false
        }
      ])
      .select()
      .single()

    if (error) {
      console.error('❌ Error creating whatsapp config:', error)
      throw error
    }

    console.log('✅ WhatsApp config created:', data)
    return data
  } catch (error) {
    console.error('❌ Error in createWhatsappConfig:', error)
    throw error
  }
}
