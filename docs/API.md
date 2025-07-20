<!-- 
@version v1.0.0
HYPER Starter Template API Documentation
-->
# API Reference

This document provides detailed information about the HYPER Connect API integration and the template's internal APIs.

## 🔌 HYPER Connect API

### Authentication Endpoint

```http
POST https://api.sanjuniper.ai/connect
Content-Type: application/json
```

#### Request Body
```json
{
  "session_id": "string",
  "app_id": "string", 
  "fingerprint": "string"
}
```

#### Success Response
```json
{
  "result": {
    "hy_sub_id": "uuid",
    "hy_sku": "string",
    "hy_sub_expire_date": "ISO 8601 datetime",
    "hy_sub_created_at": "ISO 8601 datetime",
    "hy_plan_dev_created_at": "ISO 8601 datetime",
    "hy_plan_dev_name": "string",
    "hy_user_id": "string",
    "hy_plan_dev_update_at": "ISO 8601 datetime", 
    "hy_plan_one_time": "boolean",
    "hy_name": "string",
    "hy_country": "string",
    "hy_country_code": "string",
    "hy_view": "number",
    "hy_user_count": "number"
  }
}
```

#### Error Responses

**Session Invalid**
```json
{
  "result": {
    "error": "Session Invalid"
  }
}
```

**Subscription Not Found**
```json
{
  "result": {
    "error": "Subscription not found"
  }
}
```

## 📚 Template APIs

### Session Management

#### `useSession()` Hook

```typescript
interface UseSessionReturn {
  session: SessionData | null;
  isLoading: boolean;
  error: string | null;
  refreshSession: () => Promise<void>;
  clearUserSession: () => void;
}
```

**Usage:**
```typescript
const { session, isLoading, error } = useSession();

if (isLoading) return <LoadingSpinner />;
if (error) return <ErrorMessage error={error} />;
if (session) return <App session={session} />;
```

#### Session Data Structure

```typescript
interface SessionData {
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
  // Metadata
  status: 'active' | 'expired' | 'invalid';
  fingerprint: string;
  validated_at: string;
}
```

### Branding System

#### `useBranding()` Hook

```typescript
interface BrandingConfig {
  app: {
    name: string;
    subtitle: string;
    icon: {
      type: 'lucide' | 'image';
      name: string;
    };
  };
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: {
      primary: string;
      secondary: string;
      muted: string;
    };
  };
  backgrounds: {
    mobile: BackgroundConfig;
    desktop: {
      left: BackgroundConfig;
      right: BackgroundConfig;
    };
  };
}
```

**Usage:**
```typescript
const { config, isLoading, error } = useBranding();

// Access branding values
const appName = config?.app.name;
const primaryColor = config?.colors.primary;
```

### PWA Management

#### `usePWA()` Hook

```typescript
interface PWAStatus {
  isInstalled: boolean;
  isInstallable: boolean;
  isLoading: boolean;
  isIOS: boolean;
  install: () => Promise<void>;
}
```

**Usage:**
```typescript
const { isInstalled, isInstallable, install } = usePWA();

const handleInstall = async () => {
  if (isInstallable) {
    await install();
  }
};
```

### Database Integration

#### Database Operations

```typescript
// Get user by fingerprint
const user = await db.getUserByFingerprint(fingerprint);

// Get active subscription
const subscription = await db.getActiveSubscription(userId);

// Get subscription by ID
const subscription = await db.getSubscriptionById(subscriptionId);
```

#### Database Schema

**hyper_users**
```sql
CREATE TABLE hyper_users (
  id text PRIMARY KEY,
  name text NOT NULL,
  fingerprint text UNIQUE NOT NULL,
  app_id text NOT NULL,
  created_at timestamptz DEFAULT now()
);
```

**hyper_subscriptions**
```sql
CREATE TABLE hyper_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text REFERENCES hyper_users(id),
  sku text NOT NULL,
  plan_name text NOT NULL,
  plan_one_time boolean DEFAULT false,
  plan_expire_date timestamptz NOT NULL,
  created_at timestamptz DEFAULT now()
);
```

**credit_logs**
```sql
CREATE TABLE credit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text REFERENCES hyper_users(id),
  credits_used integer NOT NULL DEFAULT 0,
  action text NOT NULL,
  created_at timestamptz DEFAULT now()
);
```

### Credit System (Placeholder)

#### `useCredits()` Hook

```typescript
interface CreditUsage {
  daily: number;
  monthly: number;
  isLoading: boolean;
  error: string | null;
}

const { daily, monthly, refresh, logUsage } = useCredits(userId);

// Log credit usage
await logUsage(5, 'image_generation');
```

## 🛠 Utility Functions

### Fingerprint Generation

```typescript
import { getOrCreateFingerprint } from './lib/fingerprint';

const fingerprint = getOrCreateFingerprint();
// Returns: persistent device identifier
```

### Session Storage

```typescript
import { 
  getStoredSession, 
  setStoredSession, 
  clearSession 
} from './lib/hyper';

// Get stored session
const session = getStoredSession();

// Store session
setStoredSession(sessionData);

// Clear session
clearSession();
```

## 🎯 Custom Integration Examples

### Adding Custom API Calls

```typescript
// src/lib/customApi.ts
export async function customApiCall(data: any) {
  const session = getStoredSession();
  
  const response = await fetch('/api/custom', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${session?.hy_user_id}`
    },
    body: JSON.stringify(data)
  });
  
  return response.json();
}
```

### Custom Session Validation

```typescript
// src/hooks/useCustomValidation.ts
export function useCustomValidation() {
  const { session } = useSession();
  
  const isValidForFeature = (featureName: string) => {
    // Custom validation logic
    return session?.hy_sku === 'premium_sku';
  };
  
  return { isValidForFeature };
}
```

### Adding Middleware

```typescript
// src/middleware/auth.ts
export function withAuth<T>(component: React.ComponentType<T>) {
  return function AuthenticatedComponent(props: T) {
    const { session, isLoading } = useSession();
    
    if (isLoading) return <LoadingSpinner />;
    if (!session) return <LoginRequired />;
    
    return React.createElement(component, props);
  };
}
```

## 🔒 Security Considerations

### Input Validation

```typescript
// Validate session data
function validateSessionData(data: any): SessionData {
  const schema = z.object({
    hy_user_id: z.string(),
    hy_name: z.string(),
    hy_sku: z.string(),
    hy_sub_expire_date: z.string().datetime(),
    // ... other fields
  });
  
  return schema.parse(data);
}
```

### Environment Variables

```typescript
// src/config/env.ts
const requiredEnvVars = ['APP_ID', 'SUPABASE_URL', 'SUPABASE_ANON_KEY'];

requiredEnvVars.forEach((envVar) => {
  if (!env[envVar]) {
    throw new Error(`Missing required environment variable: VITE_${envVar}`);
  }
});
```

## 📊 Error Handling

### Custom Error Types

```typescript
export class HyperConnectError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number
  ) {
    super(message);
    this.name = 'HyperConnectError';
  }
}
```

### Error Boundaries

```typescript
export function ErrorBoundary({ children }: { children: React.ReactNode }) {
  return (
    <ErrorBoundaryComponent
      fallback={({ error }) => <ErrorScreen error={error} />}
    >
      {children}
    </ErrorBoundaryComponent>
  );
}
```

## 🔄 Migration Guide

### Upgrading from Previous Versions

When updating the template, follow these steps:

1. **Backup your customizations**
2. **Update dependencies**: `npm update`
3. **Check breaking changes** in CHANGELOG.md
4. **Run migrations** if database schema changed
5. **Test thoroughly** in dev mode

### Custom Integration Checklist

- [ ] Environment variables configured
- [ ] Supabase database setup
- [ ] HYPER app ID obtained
- [ ] Branding customized
- [ ] PWA manifest configured
- [ ] Error handling implemented
- [ ] Testing completed

For more detailed examples and advanced usage, see the [Customization Guide](./CUSTOMIZATION.md).