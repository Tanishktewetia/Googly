import supabase from '../config/supabase.js'

export async function getNavbarConfig() {
  try {
    console.log('🔄 Fetching navbar config from database...')
    
    const { data, error } = await supabase
      .from('navbar_config')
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
          phone_number: '+91 8265838679',
          is_active: true
        }
      }
      throw error
    }

    if (!data) {
      console.log('ℹ️ No data returned, using default')
      return {
        id: 1,
        phone_number: '+91 8265838679',
        is_active: true
      }
    }

    console.log('✅ Navbar config fetched successfully:', data)
    return data
  } catch (error) {
    console.error('❌ Error in getNavbarConfig:', error.message)
    return {
      id: 1,
      phone_number: '+91 8265838679',
      is_active: true
    }
  }
}

export async function getAllNavbarConfigs() {
  try {
    const { data, error } = await supabase
      .from('navbar_config')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('❌ Error fetching navbar configs:', error)
      return []
    }

    console.log('💾 All navbar configs fetched:', data)
    return data || []
  } catch (error) {
    console.error('❌ Error in getAllNavbarConfigs:', error)
    return []
  }
}

export async function updateNavbarConfig(id, configData) {
  try {
    console.log('🔄 Updating navbar config:', { id, configData })
    
    const updatePayload = {}

    if (configData.phone_number) {
      updatePayload.phone_number = configData.phone_number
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
      .from('navbar_config')
      .update(updatePayload)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('❌ Database error during update:', error.message, error)
      throw error
    }

    console.log('✅ Navbar config updated successfully:', data)
    return data
  } catch (error) {
    console.error('❌ Error in updateNavbarConfig:', error.message)
    throw error
  }
}

export async function createNavbarConfig(configData) {
  try {
    const { data, error } = await supabase
      .from('navbar_config')
      .insert([
        {
          phone_number: configData.phone_number || '+91 8265838679',
          is_active: configData.is_active !== false
        }
      ])
      .select()
      .single()

    if (error) {
      console.error('❌ Error creating navbar config:', error)
      throw error
    }

    console.log('✅ Navbar config created:', data)
    return data
  } catch (error) {
    console.error('❌ Error in createNavbarConfig:', error)
    throw error
  }
}
