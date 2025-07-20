/**
 * @version v1.0.0
 * Environment Configuration
 */
export const env = {
  APP_ID: import.meta.env.VITE_APP_ID,
  SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
  SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY,
} as const;

// Validate required environment variables
const requiredEnvVars = ['APP_ID', 'SUPABASE_URL', 'SUPABASE_ANON_KEY'] as const;

requiredEnvVars.forEach((envVar) => {
  if (!env[envVar]) {
    console.error(`Missing required environment variable: VITE_${envVar}`);
  }
});

// Check if Supabase is properly configured
export const isSupabaseConfigured = () => {
  return !!(env.SUPABASE_URL && env.SUPABASE_ANON_KEY);
};