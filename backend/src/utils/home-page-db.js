import supabase from '../config/supabase.js';

// ============================================================
// STATS FUNCTIONS
// ============================================================
export async function getAllStats() {
  const { data, error } = await supabase
    .from('home_page_stats')
    .select('*')
    .order('id', { ascending: true });

  if (error) throw new Error(error.message);
  return data;
}

export async function getStatById(id) {
  const { data, error } = await supabase
    .from('home_page_stats')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function updateStat(id, updates) {
  const { data, error } = await supabase
    .from('home_page_stats')
    .update({
      ...updates,
      updated_at: new Date().toISOString()
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

// ============================================================
// SERVICES FUNCTIONS
// ============================================================
export async function getAllServices() {
  const { data, error } = await supabase
    .from('home_page_services')
    .select(`
      *,
      features:home_page_service_features(*)
    `)
    .order('display_order', { ascending: true });

  if (error) throw new Error(error.message);
  return data;
}

export async function getServiceById(id) {
  const { data, error } = await supabase
    .from('home_page_services')
    .select(`
      *,
      features:home_page_service_features(*)
    `)
    .eq('id', id)
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function createService(serviceData) {
  const { title, subtitle, description, image_url, icon, old_price, price, features } = serviceData;

  // Get max display_order
  const { data: maxData } = await supabase
    .from('home_page_services')
    .select('display_order')
    .order('display_order', { ascending: false })
    .limit(1);

  const display_order = (maxData?.[0]?.display_order || 0) + 1;

  // Insert service
  const { data: serviceResult, error: serviceError } = await supabase
    .from('home_page_services')
    .insert([{
      title,
      subtitle,
      description,
      image_url,
      icon,
      old_price,
      price,
      display_order
    }])
    .select()
    .single();

  if (serviceError) throw new Error(serviceError.message);

  // Insert features
  if (features && Array.isArray(features)) {
    for (let i = 0; i < features.length; i++) {
      const { error: featureError } = await supabase
        .from('home_page_service_features')
        .insert([{
          service_id: serviceResult.id,
          feature_text: features[i],
          display_order: i + 1
        }]);

      if (featureError) throw new Error(featureError.message);
    }
  }

  return getServiceById(serviceResult.id);
}

export async function updateService(id, serviceData) {
  const { title, subtitle, description, image_url, icon, old_price, price, features } = serviceData;

  // Update service
  const { error: updateError } = await supabase
    .from('home_page_services')
    .update({
      title,
      subtitle,
      description,
      image_url,
      icon,
      old_price,
      price,
      updated_at: new Date().toISOString()
    })
    .eq('id', id);

  if (updateError) throw new Error(updateError.message);

  // Update features if provided
  if (features && Array.isArray(features)) {
    // Delete old features
    const { error: deleteError } = await supabase
      .from('home_page_service_features')
      .delete()
      .eq('service_id', id);

    if (deleteError) throw new Error(deleteError.message);

    // Insert new features
    for (let i = 0; i < features.length; i++) {
      const { error: featureError } = await supabase
        .from('home_page_service_features')
        .insert([{
          service_id: id,
          feature_text: features[i],
          display_order: i + 1
        }]);

      if (featureError) throw new Error(featureError.message);
    }
  }

  return getServiceById(id);
}

export async function deleteService(id) {
  const { error } = await supabase
    .from('home_page_services')
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
  return { success: true };
}

// ============================================================
// MEMBERSHIPS FUNCTIONS
// ============================================================
export async function getAllMemberships() {
  const { data, error } = await supabase
    .from('home_page_memberships')
    .select(`
      *,
      features:home_page_membership_features(*)
    `)
    .order('display_order', { ascending: true });

  if (error) throw new Error(error.message);
  return data;
}

export async function getMembershipById(id) {
  const { data, error } = await supabase
    .from('home_page_memberships')
    .select(`
      *,
      features:home_page_membership_features(*)
    `)
    .eq('id', id)
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function updateMembership(id, membershipData) {
  const { title, price, duration, is_popular, gradient_from, gradient_to, whatsapp_enabled, features } = membershipData;

  // Update membership
  const { error: updateError } = await supabase
    .from('home_page_memberships')
    .update({
      title,
      price,
      duration,
      is_popular,
      gradient_from,
      gradient_to,
      whatsapp_enabled,
      updated_at: new Date().toISOString()
    })
    .eq('id', id);

  if (updateError) throw new Error(updateError.message);

  // Update features if provided
  if (features && Array.isArray(features)) {
    // Delete old features
    const { error: deleteError } = await supabase
      .from('home_page_membership_features')
      .delete()
      .eq('membership_id', id);

    if (deleteError) throw new Error(deleteError.message);

    // Insert new features
    for (let i = 0; i < features.length; i++) {
      const { error: featureError } = await supabase
        .from('home_page_membership_features')
        .insert([{
          membership_id: id,
          feature_text: features[i],
          display_order: i + 1
        }]);

      if (featureError) throw new Error(featureError.message);
    }
  }

  return getMembershipById(id);
}
