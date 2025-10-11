import { supabase } from '../src/supabaseClient';

export const checkUserRole = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return null;
  
  const { data } = await supabase
    .from('user_profiles')
    .select('role')
    .eq('user_id', user.id)
    .single();
  
  return data?.role || 'user';
};

export const isAdmin = async () => {
  const role = await checkUserRole();
  return role === 'admin';
};