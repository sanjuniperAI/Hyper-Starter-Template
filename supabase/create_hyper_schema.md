# 🗄️ HYPER Supabase Database Schema

Complete SQL schema for HYPER Connect integration with all API response fields.

---

## 📋 Overview

This schema stores all data from the HYPER Connect API response and provides additional tables for credit tracking and analytics.

### Tables Created:
1. **`hyper_users`** - User information and profile data
2. **`hyper_subscriptions`** - Subscription plans and billing data  
3. **`hyper_plans`** - Plan metadata and configuration
4. **`credit_logs`** - Credit usage tracking and analytics

---

## 🔧 SQL Schema

Copy and paste this SQL into your Supabase SQL Editor:

```sql
-- ================================================================
-- HYPER CONNECT DATABASE SCHEMA
-- ================================================================

-- 1. HYPER USERS TABLE
-- Stores user profile and account information
CREATE TABLE IF NOT EXISTS hyper_users (
  id text PRIMARY KEY, -- hy_user_id from API
  name text NOT NULL, -- hy_name
  country text, -- hy_country
  country_code text, -- hy_country_code
  fingerprint text UNIQUE NOT NULL, -- device fingerprint
  app_id text NOT NULL, -- app identifier
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 2. HYPER PLANS TABLE  
-- Stores plan metadata and developer information
CREATE TABLE IF NOT EXISTS hyper_plans (
  id text PRIMARY KEY, -- plan identifier
  dev_name text NOT NULL, -- hy_plan_dev_name
  dev_created_at timestamptz, -- hy_plan_dev_created_at
  dev_updated_at timestamptz, -- hy_plan_dev_update_at
  is_one_time boolean DEFAULT false, -- hy_plan_one_time
  sku text NOT NULL, -- hy_sku
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 3. HYPER SUBSCRIPTIONS TABLE
-- Stores user subscription data and billing information
CREATE TABLE IF NOT EXISTS hyper_subscriptions (
  id uuid PRIMARY KEY, -- hy_sub_id from API (UUID format)
  user_id text REFERENCES hyper_users(id) ON DELETE CASCADE,
  plan_id text REFERENCES hyper_plans(id) ON DELETE CASCADE,
  sku text NOT NULL, -- hy_sku
  plan_name text NOT NULL, -- hy_plan_dev_name
  plan_one_time boolean DEFAULT false, -- hy_plan_one_time
  sub_created_at timestamptz, -- hy_sub_created_at
  sub_expire_date timestamptz NOT NULL, -- hy_sub_expire_date
  plan_dev_created_at timestamptz, -- hy_plan_dev_created_at
  plan_dev_updated_at timestamptz, -- hy_plan_dev_update_at
  status text DEFAULT 'active' CHECK (status IN ('active', 'expired', 'cancelled')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 4. CREDIT LOGS TABLE
-- Tracks credit usage and application analytics
CREATE TABLE IF NOT EXISTS credit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text REFERENCES hyper_users(id) ON DELETE CASCADE,
  subscription_id uuid REFERENCES hyper_subscriptions(id) ON DELETE CASCADE,
  credits_used integer NOT NULL DEFAULT 0,
  action text NOT NULL, -- e.g., 'text_generation', 'image_generation'
  action_details jsonb, -- additional metadata
  ip_address inet,
  user_agent text,
  created_at timestamptz DEFAULT now()
);

-- 5. HYPER API LOGS TABLE (Optional)
-- Stores raw API responses for debugging and analytics
CREATE TABLE IF NOT EXISTS hyper_api_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text,
  app_id text,
  fingerprint text,
  api_response jsonb, -- full API response
  status text, -- 'success', 'error'
  error_message text,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE hyper_users ENABLE ROW LEVEL SECURITY;

-- ================================================================
-- 2. HYPER ANALYTICS TABLE
-- ================================================================
-- Tracks view_count and user_count analytics over time
CREATE TABLE IF NOT EXISTS hyper_analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text REFERENCES hyper_users(id) ON DELETE CASCADE,
  hy_view integer NOT NULL DEFAULT 0, -- hy_view from API
  hy_user_count integer NOT NULL DEFAULT 0, -- hy_user_count from API  
  session_id text, -- optional session tracking
  app_id text NOT NULL, -- app identifier
  recorded_at timestamptz DEFAULT now(), -- when this data was recorded
  created_at timestamptz DEFAULT now()
);

-- Analytics indexes for performance
CREATE INDEX IF NOT EXISTS idx_hyper_analytics_user_id ON hyper_analytics(user_id);
CREATE INDEX IF NOT EXISTS idx_hyper_analytics_recorded_at ON hyper_analytics(recorded_at);
CREATE INDEX IF NOT EXISTS idx_hyper_analytics_app_id ON hyper_analytics(app_id);
CREATE INDEX IF NOT EXISTS idx_hyper_analytics_session_id ON hyper_analytics(session_id);

-- Enable RLS
ALTER TABLE hyper_analytics ENABLE ROW LEVEL SECURITY;

-- ================================================================
-- INDEXES FOR PERFORMANCE
-- ================================================================

-- User indexes
CREATE INDEX IF NOT EXISTS idx_hyper_users_fingerprint ON hyper_users(fingerprint);
CREATE INDEX IF NOT EXISTS idx_hyper_users_app_id ON hyper_users(app_id);
CREATE INDEX IF NOT EXISTS idx_hyper_users_country ON hyper_users(country_code);

-- Subscription indexes
CREATE INDEX IF NOT EXISTS idx_hyper_subscriptions_user_id ON hyper_subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_hyper_subscriptions_expire_date ON hyper_subscriptions(sub_expire_date);
CREATE INDEX IF NOT EXISTS idx_hyper_subscriptions_status ON hyper_subscriptions(status);
CREATE INDEX IF NOT EXISTS idx_hyper_subscriptions_sku ON hyper_subscriptions(sku);

-- Credit logs indexes
CREATE INDEX IF NOT EXISTS idx_credit_logs_user_id ON credit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_credit_logs_created_at ON credit_logs(created_at);
CREATE INDEX IF NOT EXISTS idx_credit_logs_action ON credit_logs(action);

-- API logs indexes
CREATE INDEX IF NOT EXISTS idx_hyper_api_logs_session_id ON hyper_api_logs(session_id);
CREATE INDEX IF NOT EXISTS idx_hyper_api_logs_created_at ON hyper_api_logs(created_at);

-- ================================================================
-- ROW LEVEL SECURITY (RLS)
-- ================================================================

-- ================================================================
-- RLS POLICIES FOR PUBLIC ACCESS
-- ================================================================

-- HYPER USERS POLICIES
CREATE POLICY "Anyone can read hyper_users"
  ON hyper_users FOR SELECT TO public USING (true);

CREATE POLICY "Anyone can insert hyper_users"
  ON hyper_users FOR INSERT TO public WITH CHECK (true);

CREATE POLICY "Anyone can update hyper_users"
  ON hyper_users FOR UPDATE TO public USING (true);

-- HYPER ANALYTICS POLICIES
CREATE POLICY "Anyone can read hyper_analytics"
  ON hyper_analytics FOR SELECT TO public USING (true);

CREATE POLICY "Anyone can insert hyper_analytics"
  ON hyper_analytics FOR INSERT TO public WITH CHECK (true);

CREATE POLICY "Anyone can update hyper_analytics"
  ON hyper_analytics FOR UPDATE TO public USING (true);

-- HYPER PLANS POLICIES
CREATE POLICY "Anyone can read hyper_plans"
  ON hyper_plans FOR SELECT TO public USING (true);

CREATE POLICY "Anyone can insert hyper_plans"
  ON hyper_plans FOR INSERT TO public WITH CHECK (true);

CREATE POLICY "Anyone can update hyper_plans"
  ON hyper_plans FOR UPDATE TO public USING (true);

-- HYPER SUBSCRIPTIONS POLICIES
CREATE POLICY "Anyone can read hyper_subscriptions"
  ON hyper_subscriptions FOR SELECT TO public USING (true);

CREATE POLICY "Anyone can insert hyper_subscriptions"
  ON hyper_subscriptions FOR INSERT TO public WITH CHECK (true);

CREATE POLICY "Anyone can update hyper_subscriptions"
  ON hyper_subscriptions FOR UPDATE TO public USING (true);

-- HYPER PLANS POLICIES
CREATE POLICY "Anyone can read hyper_plans"
  ON hyper_plans FOR SELECT TO public USING (true);

CREATE POLICY "Anyone can insert hyper_plans"
  ON hyper_plans FOR INSERT TO public WITH CHECK (true);

CREATE POLICY "Anyone can update hyper_plans"
  ON hyper_plans FOR UPDATE TO public USING (true);

-- HYPER SUBSCRIPTIONS POLICIES
CREATE POLICY "Anyone can read hyper_subscriptions"
  ON hyper_subscriptions FOR SELECT TO public USING (true);

CREATE POLICY "Anyone can insert hyper_subscriptions"
  ON hyper_subscriptions FOR INSERT TO public WITH CHECK (true);

-- ================================================================
-- AUTO-UPDATE TIMESTAMPS
-- ================================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Users table trigger
DROP TRIGGER IF EXISTS update_hyper_users_updated_at ON hyper_users;
CREATE TRIGGER update_hyper_users_updated_at
  BEFORE UPDATE ON hyper_users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Analytics table trigger
DROP TRIGGER IF EXISTS update_hyper_analytics_updated_at ON hyper_analytics;
CREATE TRIGGER update_hyper_analytics_updated_at
  BEFORE UPDATE ON hyper_analytics  
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ================================================================
-- SAMPLE DATA INSERTION
-- ================================================================

-- Insert sample user data
INSERT INTO hyper_users (
  id,
  name,
  country,
  country_code,
  fingerprint,
  app_id
) VALUES (
  'FTYVyc9tpPXR6QodX4joUSOCHDN2', -- hy_user_id
  'ca6fa0df-6cfc-4ce0-9146-d3ac7c3b7c1b', -- hy_sub_id
  'India', -- hy_country
  'IN', -- hy_country_code
  'abc123fingerprint', -- fingerprint
  'your_app_id_here' -- app_id
) ON CONFLICT (id) DO NOTHING;

-- Insert sample analytics data
INSERT INTO hyper_analytics (
  user_id,
  hy_view,
  hy_user_count,
  app_id
) VALUES (
  'FTYVyc9tpPXR6QodX4joUSOCHDN2', -- user_id
  6, -- hy_view
  6, -- hy_user_count  
  'your_app_id_here' -- app_id
) ON CONFLICT DO NOTHING;

-- ================================================================
```