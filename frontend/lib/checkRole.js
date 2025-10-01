// lib/checkRole.js

import { supabase } from '../src/supabaseClient';

export const checkUserRole = async () => {
  try {
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    console.log('🔍 Checking user role...');
    console.log('User:', user?.id, user?.email);
    
    if (userError) {
      console.error('❌ Error getting user:', userError);
      return null;
    }
    
    if (!user) {
      console.log('❌ No user found');
      return null;
    }
    
    // Query user_profiles
    const { data, error } = await supabase
      .from('user_profiles')
      .select('role, email, user_id')
      .eq('user_id', user.id)
      .maybeSingle();
    
    console.log('📊 Query result:', { data, error });
    
    if (error) {
      console.error('❌ Error fetching user role:', error);
      return 'user';
    }
    
    if (!data) {
      console.warn('⚠️ No profile found for user. Creating default profile...');
      
      // Auto-create profile if it doesn't exist
      const { data: newProfile, error: insertError } = await supabase
        .from('user_profiles')
        .insert([{ 
          user_id: user.id, 
          email: user.email, 
          role: 'user' 
        }])
        .select()
        .single();
      
      if (insertError) {
        console.error('❌ Error creating profile:', insertError);
        return 'user';
      }
      
      console.log('✅ Created new profile:', newProfile);
      return 'user';
    }
    
    console.log('✅ User role:', data.role);
    return data.role || 'user';
    
  } catch (err) {
    console.error('❌ Unexpected error in checkUserRole:', err);
    return 'user';
  }
};

export const isAdmin = async () => {
  const role = await checkUserRole();
  const adminStatus = role === 'admin';
  console.log('🔐 Is Admin?', adminStatus, '(Role:', role, ')');
  return adminStatus;
};