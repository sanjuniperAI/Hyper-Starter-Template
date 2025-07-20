/**
 * @version v1.0.0
 * Supabase Database Client
 */
import { createClient } from '@supabase/supabase-js';
import { env, isSupabaseConfigured } from '../config/env';

// Only create Supabase client if properly configured
export const supabase = isSupabaseConfigured() 
  ? createClient(env.SUPABASE_URL!, env.SUPABASE_ANON_KEY!)
  : null;

// Helper function to check if Supabase is available
const ensureSupabaseAvailable = () => {
  if (!supabase) {
    throw new Error('Supabase is not configured. Please check your environment variables.');
  }
  return supabase;
};

export interface HyperUser {
  id: string;
  name: string;
  fingerprint: string;
  app_id: string;
  created_at: string;
}

export interface HyperSubscription {
  id: string;
  user_id: string;
  sku: string;
  plan_name: string;
  plan_one_time: boolean;
  plan_expire_date: string;
  created_at: string;
}

// Database operations
export const db = {
  // Users
  async createUser(user: Omit<HyperUser, 'id' | 'created_at'>) {
    const client = ensureSupabaseAvailable();
    const { data, error } = await client
      .from('hyper_users')
      .insert(user)
      .select()
      .single();
    
    if (error) throw error;
    return data as HyperUser;
  },

  async getUserByFingerprint(fingerprint: string) {
    const client = ensureSupabaseAvailable();
    const { data, error } = await client
      .from('hyper_users')
      .select('*')
      .eq('fingerprint', fingerprint)
      .maybeSingle();
    
    if (error) throw error;
    return data as HyperUser | null;
  },

  // Subscriptions
  async createSubscription(subscription: Omit<HyperSubscription, 'id' | 'created_at'>) {
    const client = ensureSupabaseAvailable();
    const { data, error } = await client
      .from('hyper_subscriptions')
      .insert(subscription)
      .select()
      .single();
    
    if (error) throw error;
    return data as HyperSubscription;
  },

  async getActiveSubscription(userId: string) {
    const client = ensureSupabaseAvailable();
    const { data, error } = await client
      .from('hyper_subscriptions')
      .select('*')
      .eq('user_id', userId)
      .gte('plan_expire_date', new Date().toISOString())
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    
    if (error) throw error;
    return data as HyperSubscription | null;
  },

  async getSubscriptionById(subscriptionId: string) {
    const client = ensureSupabaseAvailable();
    const { data, error } = await client
      .from('hyper_subscriptions')
      .select('*')
      .eq('id', subscriptionId)
      .maybeSingle();
    
    if (error) throw error;
    return data as HyperSubscription | null;
  }
};