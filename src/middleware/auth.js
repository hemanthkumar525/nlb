import { supabase } from '../lib/supabase';

export const requireAuth = async (to, from, next) => {
  const { data: { session } } = await supabase.auth.getSession();
  
  if (!session) {
    // Redirect to login if not authenticated
    return next('/login');
  }
  
  // Check user role if needed
  if (to.meta.requiresRole) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', session.user.id)
      .single();
    
    if (profile.role !== to.meta.requiresRole) {
      // Redirect to unauthorized or home if role doesn't match
      return next('/unauthorized');
    }
  }
  
  return next();
};

export const redirectIfAuthenticated = async (to, from, next) => {
  const { data: { session } } = await supabase.auth.getSession();
  
  if (session) {
    // Redirect to dashboard if already authenticated
    return next('/dashboard');
  }
  
  return next();
};
