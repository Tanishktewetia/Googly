import supabase from '../config/supabase.js';

// ============================================================
// ABOUT STATS - DATABASE OPERATIONS
// ============================================================

export async function getAllStats() {
  try {
    const { data, error } = await supabase
      .from('about_stats')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching stats:', error);
    throw error;
  }
}

export async function getStatById(id) {
  try {
    const { data, error } = await supabase
      .from('about_stats')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching stat:', error);
    throw error;
  }
}

export async function updateStat(id, updates) {
  try {
    const { data, error } = await supabase
      .from('about_stats')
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
    console.error('Error updating stat:', error);
    throw error;
  }
}


// ============================================================
// ABOUT TEAM MEMBERS - DATABASE OPERATIONS
// ============================================================

export async function getAllTeamMembers() {
  try {
    const { data, error } = await supabase
      .from('about_team_members')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching team members:', error);
    throw error;
  }
}

export async function getTeamMemberById(id) {
  try {
    const { data, error } = await supabase
      .from('about_team_members')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching team member:', error);
    throw error;
  }
}

export async function createTeamMember(memberData) {
  try {
    const { data, error } = await supabase
      .from('about_team_members')
      .insert([
        {
          ...memberData,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error creating team member:', error);
    throw error;
  }
}

export async function updateTeamMember(id, updates) {
  try {
    const { data, error } = await supabase
      .from('about_team_members')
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
    console.error('Error updating team member:', error);
    throw error;
  }
}

export async function deleteTeamMember(id) {
  try {
    const { error } = await supabase
      .from('about_team_members')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error deleting team member:', error);
    throw error;
  }
}


// ============================================================
// ABOUT JOURNEY - DATABASE OPERATIONS
// ============================================================

export async function getAllJourney() {
  try {
    const { data, error } = await supabase
      .from('about_journey')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching journey:', error);
    throw error;
  }
}

export async function getJourneyById(id) {
  try {
    const { data, error } = await supabase
      .from('about_journey')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching journey event:', error);
    throw error;
  }
}

export async function updateJourney(id, updates) {
  try {
    const { data, error } = await supabase
      .from('about_journey')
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
    console.error('Error updating journey event:', error);
    throw error;
  }
}
