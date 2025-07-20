/**
 * @version v1.0.0
 * HYPER Connect API Integration
 */
import { createClient } from '@supabase/supabase-js';
import { env, isSupabaseConfigured } from '../config/env';
import { getOrCreateFingerprint } from './fingerprint';

// Supabase client setup
export const supabase = isSupabaseConfigured() 
  ? createClient(env.SUPABASE_URL!, env.SUPABASE_ANON_KEY!)
  : null;

// Hyper Connect API Types
export interface HyperConnectRequest {
  session_id: string;
  app_id: string;
  fingerprint: string;
}

export interface HyperConnectResponse {
  result: {
    hy_sub_id: string;
    hy_sku: string;
    hy_sub_expire_date: string;
    hy_sub_created_at: string;
    hy_plan_dev_created_at: string;
    hy_plan_dev_name: string;
    hy_user_id: string;
    hy_plan_dev_update_at: string;
    hy_plan_one_time: boolean;
    hy_name: string;
    hy_country: string;
    hy_country_code: string;
    hy_view: number;
    hy_user_count: number;
  } | {
    error: string;
  };
}

export interface SessionData {
  hy_sub_id: string;
  hy_sku: string;
  hy_sub_expire_date: string;
  hy_sub_created_at: string;
  hy_plan_dev_created_at: string;
  hy_plan_dev_name: string;
  hy_user_id: string;
  hy_plan_dev_update_at: string;
  hy_plan_one_time: boolean;
  hy_name: string;
  hy_country: string;
  hy_country_code: string;
  hy_view: number;
  hy_user_count: number;
  // Additional metadata fields
  status: 'active' | 'expired' | 'invalid';
  fingerprint: string;
  validated_at: string;
}

// Database Types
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

// Constants
const HYPER_CONNECT_API_URL = 'https://api.sanjuniper.ai/connect';
const SESSION_STORAGE_KEY = 'hyper_session';

// Utility Functions
function getSessionIdFromUrl(): string | null {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('id') || urlParams.get('session_id');
}

function isDevMode(): boolean {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('dev') === 'true';
}

function isSessionExpired(expireDate: string): boolean {
  return new Date(expireDate) <= new Date();
}

// Session Storage Functions
export function getStoredSession(): SessionData | null {
  try {
    const stored = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!stored) return null;
    
    const session = JSON.parse(stored) as SessionData;
    
    // Check if session is expired
    if (isSessionExpired(session.hy_sub_expire_date)) {
      clearSession();
      return null;
    }
    
    return session;
  } catch (error) {
    console.error('Error reading stored session:', error);
    clearSession();
    return null;
  }
}

export function setStoredSession(session: SessionData): void {
  try {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    console.log('✅ Session stored successfully');
  } catch (error) {
    console.error('Error storing session:', error);
  }
}

export function clearSession(): void {
  try {
    localStorage.removeItem(SESSION_STORAGE_KEY);
    localStorage.removeItem('hyper_user');
    localStorage.removeItem('hyper_subscription');
    // Clear individual API response keys
    [
      'hy_sub_id', 'hy_sku', 'hy_sub_expire_date', 'hy_sub_created_at',
      'hy_plan_dev_created_at', 'hy_plan_dev_name', 'hy_user_id', 
      'hy_plan_dev_update_at', 'hy_plan_one_time', 'hy_name',
      'hy_country', 'hy_country_code', 'hy_view', 'hy_user_count'
    ].forEach(key => localStorage.removeItem(key));
    console.log('🗑️ Session cleared');
  } catch (error) {
    console.error('Error clearing session:', error);
  }
}

// Mock Data for Dev Mode
function createMockSession(sessionId?: string): SessionData {
  // Mock API response data for dev mode
  const mockApiResponse = {
    result: {
      hy_sub_id: "ca6fa0df-6cfc-4ce0-9146-d3ac7c3b7c1b",
      hy_sku: "sku_1234",
      hy_sub_expire_date: "2025-08-13T05:16:36.726194",
      hy_sub_created_at: "2025-07-13T23:46:37.014285",
      hy_plan_dev_created_at: "2025-07-07T21:29:44.499726",
      hy_plan_dev_name: "Basic Plans",
      hy_user_id: "FTYVyc9tpPXR6QodX4joUSOCHDN2",
      hy_plan_dev_update_at: "2025-07-07T21:57:50.005",
      hy_plan_one_time: false,
      hy_name: "Mike Jain",
      hy_country: "India",
      hy_country_code: "IN",
      hy_view: 6,
      hy_user_count: 6
    }
  };

  // Store individual API response keys in localStorage
  storeApiResponseKeys(mockApiResponse.result);

  // Use original API response format as SessionData
  const mockSession: SessionData = {
    ...mockApiResponse.result,
    status: 'active' as const,
    fingerprint: getOrCreateFingerprint(),
    validated_at: new Date().toISOString()
  };
  
  console.log('🧪 Using mock session data for dev mode', mockSession);
  
  // Store the mock session data in localStorage for dev mode
  setStoredSession(mockSession);
  
  // Also store the original API response format for debugging
  localStorage.setItem('hyper_dev_api_response', JSON.stringify(mockApiResponse));
  
  return mockSession;
}

// Function to store individual API response keys in localStorage
function storeApiResponseKeys(apiResult: any): void {
  try {
    // Store each key from the API response as individual localStorage items
    Object.keys(apiResult).forEach(key => {
      const value = apiResult[key];
      localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
    });
    
    console.log('✅ API response keys stored individually in localStorage');
  } catch (error) {
    console.error('❌ Error storing API response keys:', error);
  }
}

// Hyper Connect API Integration
async function callHyperConnectAPI(request: HyperConnectRequest): Promise<HyperConnectResponse> {
  try {
    console.log('🔗 Calling Hyper Connect API...', { 
      session_id: request.session_id.substring(0, 8) + '...', 
      app_id: request.app_id 
    });

    const response = await fetch(HYPER_CONNECT_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json() as HyperConnectResponse;
    console.log('📡 Hyper Connect API response received');
    
    return data;
  } catch (error) {
    console.error('❌ Hyper Connect API error:', error);
    throw new Error(`Failed to connect to Hyper API: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Main Validation Function
export async function validateHyperSession(): Promise<SessionData> {
  // Check for dev mode first
  if (isDevMode()) {
    const sessionId = getSessionIdFromUrl();
    return createMockSession(sessionId || undefined);
  }

  // Get session ID from URL
  const sessionId = getSessionIdFromUrl();
  if (!sessionId) {
    throw new Error('No session ID provided. Please access this app through a valid Hyper link.');
  }

  // Validate required environment variables
  if (!env.APP_ID) {
    throw new Error('App ID not configured. Please check your environment variables.');
  }

  // Prepare API request
  const fingerprint = getOrCreateFingerprint();
  const request: HyperConnectRequest = {
    session_id: sessionId,
    app_id: env.APP_ID,
    fingerprint: fingerprint
  };

  // Call Hyper Connect API
  const response = await callHyperConnectAPI(request);

  // Handle API response
  if ('error' in response.result) {
    const error = response.result.error;
    
    if (error === 'Session Invalid') {
      throw new Error('SESSION_INVALID: Your session is invalid or has expired. Please access the app through a new Hyper link.');
    }
    
    if (error === 'Subscription not found') {
      throw new Error('SUBSCRIPTION_NOT_FOUND: No active subscription found. Please activate a plan in the Hyper app.');
    }
    
    throw new Error(`HYPER_API_ERROR: ${error}`);
  }

  // Transform API response to SessionData
  const apiResult = response.result;
  const sessionData: SessionData = {
    ...apiResult,
    status: isSessionExpired(apiResult.hy_sub_expire_date) ? 'expired' : 'active',
    fingerprint: fingerprint,
    validated_at: new Date().toISOString()
  };

  // Store session for future use
  setStoredSession(sessionData);

  // Store individual API response keys in localStorage
  storeApiResponseKeys(apiResult);

  // Store in Supabase if available
  if (supabase) {
    try {
      await storeUserInDatabase(sessionData, apiResult);
      await storeSubscriptionInDatabase(sessionData, apiResult);
    } catch (dbError) {
      console.warn('⚠️ Failed to store session in database:', dbError);
      // Don't throw here - session is still valid even if DB storage fails
    }
  }

  console.log('✅ Session validated successfully');
  return sessionData;
}

// Database Storage Functions
async function storeUserInDatabase(sessionData: SessionData, apiResult: HyperConnectResponse['result']): Promise<void> {
  if (!supabase || 'error' in apiResult) return;

  try {
    // Check if user already exists
    const { data: existingUser } = await supabase
      .from('hyper_users')
      .select('id')
      .eq('fingerprint', sessionData.fingerprint)
      .maybeSingle();

    if (!existingUser) {
      // Create new user
      await supabase
        .from('hyper_users')
        .insert({
          id: sessionData.hy_user_id,
          name: sessionData.hy_name,
          fingerprint: sessionData.fingerprint,
          app_id: env.APP_ID!
        });
      
      console.log('👤 User stored in database');
    } else {
      // Update existing user
      await supabase
        .from('hyper_users')
        .update({
          name: sessionData.hy_name,
          app_id: env.APP_ID!
        })
        .eq('fingerprint', sessionData.fingerprint);
      
      console.log('👤 User updated in database');
    }
  } catch (error) {
    console.error('❌ Error storing user in database:', error);
    throw error;
  }
}

async function storeSubscriptionInDatabase(sessionData: SessionData, apiResult: HyperConnectResponse['result']): Promise<void> {
  if (!supabase || 'error' in apiResult) return;

  try {
    // Check if subscription already exists
    const { data: existingSubscription } = await supabase
      .from('hyper_subscriptions')
      .select('id')
      .eq('id', sessionData.hy_sub_id)
      .maybeSingle();

    if (!existingSubscription) {
      // Create new subscription
      await supabase
        .from('hyper_subscriptions')
        .insert({
          id: sessionData.hy_sub_id,
          user_id: sessionData.hy_user_id,
          sku: sessionData.hy_sku,
          plan_name: sessionData.hy_plan_dev_name,
          plan_one_time: sessionData.hy_plan_one_time,
          plan_expire_date: sessionData.hy_sub_expire_date
        });
      
      console.log('📋 Subscription stored in database');
    }
  } catch (error) {
    console.error('❌ Error storing subscription in database:', error);
    throw error;
  }
}

// Database Query Functions (for dev tools and analytics)
export const db = {
  async getUserByFingerprint(fingerprint: string): Promise<HyperUser | null> {
    if (!supabase) return null;
    
    const { data, error } = await supabase
      .from('hyper_users')
      .select('*')
      .eq('fingerprint', fingerprint)
      .maybeSingle();
    
    if (error) throw error;
    return data;
  },

  async getActiveSubscription(userId: string): Promise<HyperSubscription | null> {
    if (!supabase) return null;
    
    const { data, error } = await supabase
      .from('hyper_subscriptions')
      .select('*')
      .eq('user_id', userId)
      .gte('plan_expire_date', new Date().toISOString())
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    
    if (error) throw error;
    return data;
  },

  async getSubscriptionById(subscriptionId: string): Promise<HyperSubscription | null> {
    if (!supabase) return null;
    
    const { data, error } = await supabase
      .from('hyper_subscriptions')
      .select('*')
      .eq('id', subscriptionId)
      .maybeSingle();
    
    if (error) throw error;
    return data;
  }
};