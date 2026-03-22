'use client';
import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { AppUser, ChildProfile } from '@/lib/types';
import { User } from '@supabase/supabase-js';

interface AuthContextType {
  user: User | null;
  profile: AppUser | null;
  childProfile: ChildProfile | null;
  loading: boolean;
  error: string | null;
  signUp: (email: string, password: string, displayName: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  createChildProfile: (name: string, age: number, teamName: string, practiceDays: number[]) => Promise<void>;
  updateChildProfile: (updates: Partial<ChildProfile>) => Promise<void>;
  refreshChildProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<AppUser | null>(null);
  const [childProfile, setChildProfile] = useState<ChildProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) { setLoading(false); return; }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) loadProfile(session.user.id);
      else setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) loadProfile(session.user.id);
      else {
        setProfile(null);
        setChildProfile(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function loadProfile(userId: string) {
    try {
      const { data: prof } = await supabase.from('profiles').select('*').eq('id', userId).single();
      setProfile(prof);
      const { data: child } = await supabase.from('child_profiles').select('*').eq('parent_user_id', userId).limit(1).single();
      setChildProfile(child);
    } catch {}
    setLoading(false);
  }

  async function signUp(email: string, password: string, displayName: string) {
    setError(null);
    const { error: err } = await supabase.auth.signUp({
      email, password,
      options: { data: { display_name: displayName } },
    });
    if (err) setError(err.message);
  }

  async function signIn(email: string, password: string) {
    setError(null);
    const { error: err } = await supabase.auth.signInWithPassword({ email, password });
    if (err) setError(err.message);
  }

  async function signOut() {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
    setChildProfile(null);
  }

  async function createChildProfile(name: string, age: number, teamName: string, practiceDays: number[]) {
    if (!user) return;
    const { data, error: err } = await supabase.from('child_profiles').insert({
      parent_user_id: user.id, name, age, team_name: teamName,
      team_practice_days: practiceDays,
    }).select().single();
    if (err) setError(err.message);
    else setChildProfile(data);
  }

  async function updateChildProfile(updates: Partial<ChildProfile>) {
    if (!childProfile) return;
    const { data, error: err } = await supabase.from('child_profiles')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', childProfile.id).select().single();
    if (err) setError(err.message);
    else setChildProfile(data);
  }

  async function refreshChildProfile() {
    if (!user) return;
    const { data } = await supabase.from('child_profiles').select('*').eq('parent_user_id', user.id).limit(1).single();
    setChildProfile(data);
  }

  return (
    <AuthContext.Provider value={{ user, profile, childProfile, loading, error, signUp, signIn, signOut, createChildProfile, updateChildProfile, refreshChildProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
