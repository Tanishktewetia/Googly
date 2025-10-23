import supabase from '../config/supabase.js';

/**
 * Record admin login event
 */
export async function recordAdminLogin(loginData) {
  try {
    console.log('📝 Recording admin login...');

    const { adminId, sessionToken, ipAddress, userAgent } = loginData;

    // 1. Insert into login history
    const { data: historyData, error: historyError } = await supabase
      .from('admin_login_history')
      .insert([
        {
          admin_id: adminId,
          login_time: new Date().toISOString(),
          ip_address: ipAddress,
          user_agent: userAgent,
          session_token: sessionToken,
          is_active: true,
        },
      ])
      .select();

    if (historyError) throw historyError;

    // 2. Update or create session info
    const { data: existingSession, error: checkError } = await supabase
      .from('admin_session_info')
      .select('*')
      .eq('admin_id', adminId)
      .single();

    if (checkError && checkError.code !== 'PGRST116') throw checkError;

    if (existingSession) {
      // Update existing session with last login
      const { data: updateData, error: updateError } = await supabase
        .from('admin_session_info')
        .update({
          last_login_time: existingSession.current_login_time,
          current_login_time: new Date().toISOString(),
          session_token: sessionToken,
          ip_address: ipAddress,
          user_agent: userAgent,
          is_logged_in: true,
          updated_at: new Date().toISOString(),
        })
        .eq('admin_id', adminId)
        .select();

      if (updateError) throw updateError;
      console.log('✅ Login recorded and session updated');
      return updateData[0];
    } else {
      // Create new session info
      const { data: createData, error: createError } = await supabase
        .from('admin_session_info')
        .insert([
          {
            admin_id: adminId,
            current_login_time: new Date().toISOString(),
            last_login_time: null,
            session_token: sessionToken,
            ip_address: ipAddress,
            user_agent: userAgent,
            is_logged_in: true,
          },
        ])
        .select();

      if (createError) throw createError;
      console.log('✅ Login recorded and session created');
      return createData[0];
    }
  } catch (error) {
    console.error('❌ Error recording login:', error);
    throw error;
  }
}

/**
 * Record admin logout event
 */
export async function recordAdminLogout(sessionToken) {
  try {
    console.log('📝 Recording admin logout...');

    // 1. Update login history to mark logout
    const { error: historyError } = await supabase
      .from('admin_login_history')
      .update({
        logout_time: new Date().toISOString(),
        is_active: false,
      })
      .eq('session_token', sessionToken);

    if (historyError) throw historyError;

    // 2. Update session info to mark as logged out
    const { data: sessionData, error: sessionError } = await supabase
      .from('admin_session_info')
      .update({
        is_logged_in: false,
        updated_at: new Date().toISOString(),
      })
      .eq('session_token', sessionToken)
      .select();

    if (sessionError) throw sessionError;

    console.log('✅ Logout recorded');
    return { success: true };
  } catch (error) {
    console.error('❌ Error recording logout:', error);
    throw error;
  }
}

/**
 * Get current session info for admin
 */
export async function getAdminSessionInfo(adminId) {
  try {
    console.log('📊 Fetching admin session info...');

    const { data, error } = await supabase
      .from('admin_session_info')
      .select('*')
      .eq('admin_id', adminId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;

    if (!data) {
      console.log('ℹ️  No session info found for admin');
      return null;
    }

    console.log('✅ Session info fetched');
    return data;
  } catch (error) {
    console.error('❌ Error fetching session info:', error);
    throw error;
  }
}

/**
 * Get login history for admin
 */
export async function getAdminLoginHistory(adminId, limit = 10, offset = 0) {
  try {
    console.log('📊 Fetching admin login history...');

    const { data, error } = await supabase
      .from('admin_login_history')
      .select('*')
      .eq('admin_id', adminId)
      .order('login_time', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    console.log(`✅ Fetched ${data?.length || 0} login history records`);
    return data || [];
  } catch (error) {
    console.error('❌ Error fetching login history:', error);
    throw error;
  }
}

/**
 * Update session info
 */
export async function updateSessionInfo(adminId, updates) {
  try {
    console.log('🔄 Updating session info...');

    const { data, error } = await supabase
      .from('admin_session_info')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('admin_id', adminId)
      .select();

    if (error) throw error;

    console.log('✅ Session info updated');
    return data[0];
  } catch (error) {
    console.error('❌ Error updating session info:', error);
    throw error;
  }
}

/**
 * Get all login sessions (for analytics)
 */
export async function getAllAdminSessions(limit = 50, offset = 0) {
  try {
    console.log('📊 Fetching all admin sessions...');

    const { data, error } = await supabase
      .from('admin_session_info')
      .select('*')
      .order('current_login_time', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    console.log(`✅ Fetched ${data?.length || 0} sessions`);
    return data || [];
  } catch (error) {
    console.error('❌ Error fetching sessions:', error);
    throw error;
  }
}

/**
 * Get login analytics
 */
export async function getLoginAnalytics(adminId) {
  try {
    console.log('📊 Fetching login analytics...');

    // Get total logins
    const { count: totalLogins, error: countError } = await supabase
      .from('admin_login_history')
      .select('*', { count: 'exact', head: true })
      .eq('admin_id', adminId);

    if (countError) throw countError;

    // Get latest login
    const { data: latestLogin, error: latestError } = await supabase
      .from('admin_login_history')
      .select('*')
      .eq('admin_id', adminId)
      .order('login_time', { ascending: false })
      .limit(1)
      .single();

    if (latestError && latestError.code !== 'PGRST116') throw latestError;

    console.log('✅ Login analytics fetched');
    return {
      totalLogins: totalLogins || 0,
      latestLogin: latestLogin || null,
    };
  } catch (error) {
    console.error('❌ Error fetching analytics:', error);
    throw error;
  }
}
