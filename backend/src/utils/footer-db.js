import supabase from '../config/supabase.js'

// ============ SOCIAL LINKS ============
export async function getSocialLinks() {
  try {
    console.log('🔄 Fetching footer social links...')
    const { data, error } = await supabase
      .from('footer_social_links')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true })

    if (error) {
      console.error('❌ Error fetching social links:', error)
      return []
    }

    console.log('✅ Social links fetched:', data?.length)
    return data || []
  } catch (error) {
    console.error('❌ Error in getSocialLinks:', error)
    return []
  }
}

export async function getAllSocialLinks() {
  try {
    const { data, error } = await supabase
      .from('footer_social_links')
      .select('*')
      .order('display_order', { ascending: true })

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('❌ Error in getAllSocialLinks:', error)
    return []
  }
}

export async function updateSocialLink(id, linkData) {
  try {
    console.log('🔄 Updating social link:', { id, linkData })
    const updatePayload = {}

    if (linkData.url !== undefined) updatePayload.url = linkData.url
    if (linkData.is_active !== undefined) updatePayload.is_active = linkData.is_active
    if (linkData.display_order !== undefined) updatePayload.display_order = linkData.display_order

    updatePayload.updated_at = new Date().toISOString()

    const { data, error } = await supabase
      .from('footer_social_links')
      .update(updatePayload)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    console.log('✅ Social link updated:', data)
    return data
  } catch (error) {
    console.error('❌ Error in updateSocialLink:', error)
    throw error
  }
}

export async function createSocialLink(linkData) {
  try {
    const { data, error } = await supabase
      .from('footer_social_links')
      .insert([{
        platform: linkData.platform,
        url: linkData.url,
        icon_name: linkData.icon_name,
        display_order: linkData.display_order || 0,
        is_active: linkData.is_active !== false
      }])
      .select()
      .single()

    if (error) throw error
    console.log('✅ Social link created:', data)
    return data
  } catch (error) {
    console.error('❌ Error in createSocialLink:', error)
    throw error
  }
}

// ============ SERVICES ============
export async function getFooterServices() {
  try {
    console.log('🔄 Fetching footer services...')
    const { data, error } = await supabase
      .from('footer_services')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true })

    if (error) {
      console.error('❌ Error fetching services:', error)
      return []
    }

    console.log('✅ Services fetched:', data?.length)
    return data || []
  } catch (error) {
    console.error('❌ Error in getFooterServices:', error)
    return []
  }
}

export async function getAllFooterServices() {
  try {
    const { data, error } = await supabase
      .from('footer_services')
      .select('*')
      .order('display_order', { ascending: true })

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('❌ Error in getAllFooterServices:', error)
    return []
  }
}

export async function updateFooterService(id, serviceData) {
  try {
    console.log('🔄 Updating footer service:', { id, serviceData })
    const updatePayload = {}

    if (serviceData.name !== undefined) updatePayload.name = serviceData.name
    if (serviceData.description !== undefined) updatePayload.description = serviceData.description
    if (serviceData.is_active !== undefined) updatePayload.is_active = serviceData.is_active
    if (serviceData.display_order !== undefined) updatePayload.display_order = serviceData.display_order

    updatePayload.updated_at = new Date().toISOString()

    const { data, error } = await supabase
      .from('footer_services')
      .update(updatePayload)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    console.log('✅ Service updated:', data)
    return data
  } catch (error) {
    console.error('❌ Error in updateFooterService:', error)
    throw error
  }
}

export async function createFooterService(serviceData) {
  try {
    const { data, error } = await supabase
      .from('footer_services')
      .insert([{
        name: serviceData.name,
        description: serviceData.description || '',
        display_order: serviceData.display_order || 0,
        is_active: serviceData.is_active !== false
      }])
      .select()
      .single()

    if (error) throw error
    console.log('✅ Service created:', data)
    return data
  } catch (error) {
    console.error('❌ Error in createFooterService:', error)
    throw error
  }
}

export async function deleteFooterService(id) {
  try {
    const { error } = await supabase
      .from('footer_services')
      .delete()
      .eq('id', id)

    if (error) throw error
    console.log('✅ Service deleted')
    return true
  } catch (error) {
    console.error('❌ Error in deleteFooterService:', error)
    throw error
  }
}

// ============ CONTACT INFO ============
export async function getFooterContactInfo() {
  try {
    console.log('🔄 Fetching footer contact info...')
    const { data, error } = await supabase
      .from('footer_contact_info')
      .select('*')
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        console.log('ℹ️ No contact info found, using default')
        return {
          id: 1,
          phone: '+91 8265838679',
          email: 'goooglypetboarding@gmail.com',
          address: 'UPSIDC Site C, Surajpur',
          city: 'Greater Noida, Tilpata Karanwas',
          state: 'Uttar Pradesh',
          postal_code: '201311',
          country: 'India',
          hours_monday_friday: '7:00 AM - 7:00 PM',
          hours_saturday: '8:00 AM - 6:00 PM',
          hours_sunday: '9:00 AM - 5:00 PM',
          emergency_note: '24/7 Emergency Available'
        }
      }
      throw error
    }

    console.log('✅ Contact info fetched')
    return data
  } catch (error) {
    console.error('❌ Error in getFooterContactInfo:', error)
    return {
      id: 1,
      phone: '+91 8265838679',
      email: 'goooglypetboarding@gmail.com',
      address: 'UPSIDC Site C, Surajpur',
      city: 'Greater Noida, Tilpata Karanwas',
      state: 'Uttar Pradesh',
      postal_code: '201311',
      country: 'India',
      hours_monday_friday: '7:00 AM - 7:00 PM',
      hours_saturday: '8:00 AM - 6:00 PM',
      hours_sunday: '9:00 AM - 5:00 PM',
      emergency_note: '24/7 Emergency Available'
    }
  }
}

export async function updateFooterContactInfo(id, contactData) {
  try {
    console.log('🔄 Updating footer contact info:', { id })
    const updatePayload = {}

    if (contactData.phone !== undefined) updatePayload.phone = contactData.phone
    if (contactData.email !== undefined) updatePayload.email = contactData.email
    if (contactData.address !== undefined) updatePayload.address = contactData.address
    if (contactData.city !== undefined) updatePayload.city = contactData.city
    if (contactData.state !== undefined) updatePayload.state = contactData.state
    if (contactData.postal_code !== undefined) updatePayload.postal_code = contactData.postal_code
    if (contactData.country !== undefined) updatePayload.country = contactData.country
    if (contactData.hours_monday_friday !== undefined) updatePayload.hours_monday_friday = contactData.hours_monday_friday
    if (contactData.hours_saturday !== undefined) updatePayload.hours_saturday = contactData.hours_saturday
    if (contactData.hours_sunday !== undefined) updatePayload.hours_sunday = contactData.hours_sunday
    if (contactData.emergency_note !== undefined) updatePayload.emergency_note = contactData.emergency_note

    updatePayload.updated_at = new Date().toISOString()

    const { data, error } = await supabase
      .from('footer_contact_info')
      .update(updatePayload)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    console.log('✅ Contact info updated')
    return data
  } catch (error) {
    console.error('❌ Error in updateFooterContactInfo:', error)
    throw error
  }
}

// ============ LEGAL PAGES ============
export async function getFooterLegalPages() {
  try {
    console.log('🔄 Fetching footer legal pages...')
    const { data, error } = await supabase
      .from('footer_legal_pages')
      .select('*')
      .eq('is_active', true)

    if (error) {
      console.error('❌ Error fetching legal pages:', error)
      return []
    }

    console.log('✅ Legal pages fetched:', data?.length)
    return data || []
  } catch (error) {
    console.error('❌ Error in getFooterLegalPages:', error)
    return []
  }
}

export async function getAllFooterLegalPages() {
  try {
    const { data, error } = await supabase
      .from('footer_legal_pages')
      .select('*')

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('❌ Error in getAllFooterLegalPages:', error)
    return []
  }
}

export async function updateFooterLegalPage(id, pageData) {
  try {
    console.log('🔄 Updating footer legal page:', { id })
    const updatePayload = {}

    if (pageData.title !== undefined) updatePayload.title = pageData.title
    if (pageData.content !== undefined) updatePayload.content = pageData.content
    if (pageData.is_active !== undefined) updatePayload.is_active = pageData.is_active

    updatePayload.updated_at = new Date().toISOString()

    const { data, error } = await supabase
      .from('footer_legal_pages')
      .update(updatePayload)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    console.log('✅ Legal page updated')
    return data
  } catch (error) {
    console.error('❌ Error in updateFooterLegalPage:', error)
    throw error
  }
}

// ============ BOTTOM BAR ============
export async function getFooterBottomBar() {
  try {
    console.log('🔄 Fetching footer bottom bar...')
    const { data, error } = await supabase
      .from('footer_bottom_bar')
      .select('*')
      .eq('is_active', true)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        console.log('ℹ️ No bottom bar found, using default')
        return { id: 1, content: '24/7 Emergency Available', is_active: true }
      }
      throw error
    }

    console.log('✅ Bottom bar fetched')
    return data
  } catch (error) {
    console.error('❌ Error in getFooterBottomBar:', error)
    return { id: 1, content: '24/7 Emergency Available', is_active: true }
  }
}

export async function getAllFooterBottomBars() {
  try {
    const { data, error } = await supabase
      .from('footer_bottom_bar')
      .select('*')

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('❌ Error in getAllFooterBottomBars:', error)
    return []
  }
}

export async function updateFooterBottomBar(id, barData) {
  try {
    console.log('🔄 Updating footer bottom bar:', { id })
    const updatePayload = {}

    if (barData.content !== undefined) updatePayload.content = barData.content
    if (barData.is_active !== undefined) updatePayload.is_active = barData.is_active

    updatePayload.updated_at = new Date().toISOString()

    const { data, error } = await supabase
      .from('footer_bottom_bar')
      .update(updatePayload)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    console.log('✅ Bottom bar updated')
    return data
  } catch (error) {
    console.error('❌ Error in updateFooterBottomBar:', error)
    throw error
  }
}
