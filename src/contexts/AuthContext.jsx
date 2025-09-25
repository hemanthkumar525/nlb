import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, getCurrentUser, signInWithEmailPassword, signUpWithEmailPassword, signOut } from '../lib/supabase';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const fetchAndSetUser = async (session) => {
      if (!session?.user) {
        setUser(null);
        setRole(null);
        return;
      }
  
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('full_name, role, email')
        .eq('id', session.user.id)
        .single();
  
      if (error) {
        console.error('Error fetching profile:', error);
        setUser(session.user); // fallback
      } else {
        setUser({ ...session.user, ...profile });
        setRole(profile.role);
      }
    };
  
    getCurrentUser().then(({ data: { session } }) => {
      setSession(session);
      fetchAndSetUser(session);
      setLoading(false);
    });
  
    const { subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      fetchAndSetUser(session);
      setLoading(false);
    });
  
    return () => {
      subscription?.unsubscribe?.();
    };
  }, []);
  
  

  const login = async (email, password, requiredRole = null) => {
    try {
      const { data, error } = await signInWithEmailPassword(email, password);
      if (error) throw error;
  
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('full_name, role, email')
        .eq('id', data.user.id)
        .single();
  
      if (profileError) throw profileError;
  
      if (requiredRole && profileData.role !== requiredRole) {
        // ❌ Role mismatch
        await signOut();  // clean up session
        return { success: false, error: `Unauthorized Login'` };
      }
  
      const userWithProfile = { ...data.user, ...profileData };
      setUser(userWithProfile);
      setRole(profileData.role);
  
      return { success: true, data: userWithProfile };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: error.message };
    }
  };
  
  

  const signUp = async (email, password, metadata) => {
    try {
      const { data, error } = await signUpWithEmailPassword(email, password, metadata);
      if (error) throw error;
  
      const { error: profileError } = await supabase.from('profiles').insert([
        {
          id: data.user.id,
          full_name: metadata.full_name,
          role: metadata.role,
          email: email,
        },
      ]);
  
      if (profileError) throw profileError;
  
      const userWithProfile = {
        ...data.user,
        full_name: metadata.full_name,
        role: metadata.role,
        email: email,
      };
  
      // ✅ SET user and role here too
      setUser(userWithProfile);
      setRole(metadata.role);
  
      return { success: true, data: userWithProfile };
    } catch (error) {
      console.error('Signup error:', error);
      return { success: false, error: error.message };
    }
  };
  
  

  const logout = async () => {
    try {
      await signOut();
      setUser(null);
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      return { success: false, error: error.message };
    }
  };

  

  const value = {
    user,
    role, // ✅ Expose role to context
    loading,
    login,
    logout,
    signUp,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
