import React, { createContext, useContext, useState, useEffect } from 'react';
import { Session, User as SupabaseUser } from '@supabase/supabase-js';
import { supabase, isConfigured } from '../lib/supabase';
import { profileService, UserProfile } from '../services/profileService';
import { router } from 'expo-router';

interface User {
  id: string;
  email: string;
  name: string;
  description: string;
  avatar: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signUp: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => void;
  updateProfile: (profile: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isConfigured) {
      setLoading(false);
      router.replace('/setup');
      return;
    }

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        loadUserProfile(session.user);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        await loadUserProfile(session.user);
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const loadUserProfile = async (supabaseUser: SupabaseUser) => {
    try {
      const profile = await profileService.getProfile(supabaseUser.id);
      
      const userData: User = {
        id: supabaseUser.id,
        email: supabaseUser.email || '',
        name: profile?.name || '',
        description: profile?.description || '',
        avatar: profile?.avatar_url || '',
      };
      
      setUser(userData);
    } catch (error) {
      console.error('Erro ao carregar perfil:', error);
      // Criar usuário básico se não encontrar perfil
      const userData: User = {
        id: supabaseUser.id,
        email: supabaseUser.email || '',
        name: '',
        description: '',
        avatar: '',
      };
      setUser(userData);
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    if (!isConfigured) {
      return { error: { message: 'Supabase não configurado' } };
    }

    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    return { error };
  };

  const signUp = async (email: string, password: string) => {
    if (!isConfigured) {
      return { error: { message: 'Supabase não configurado' } };
    }

    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });
    setLoading(false);
    return { error };
  };

  const signOut = async () => {
    if (isConfigured) {
      await supabase.auth.signOut();
    }
    setUser(null);
  };

  const updateProfile = async (profile: Partial<User>) => {
    if (!user || !isConfigured) return;

    try {
      let avatarUrl = profile.avatar || user.avatar;

      // Se há uma nova imagem, fazer upload
      if (profile.avatar && profile.avatar.startsWith('file://')) {
        const uploadedUrl = await profileService.uploadAvatar(user.id, profile.avatar);
        if (uploadedUrl) {
          avatarUrl = uploadedUrl;
        }
      }

      // Salvar no Supabase
      const updatedProfile = await profileService.upsertProfile({
        id: user.id,
        name: profile.name || user.name,
        description: profile.description || user.description,
        avatar_url: avatarUrl,
      });

      if (updatedProfile) {
        const updatedUser = {
          ...user,
          name: updatedProfile.name,
          description: updatedProfile.description,
          avatar: updatedProfile.avatar_url,
        };
        setUser(updatedUser);
      }
    } catch (error) {
      console.error('Erro ao atualizar perfil:', error);
    }
  };

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};