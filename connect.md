

### 📘 Hyper Connect API Documentation

---

#### 🧾 Overview

The **Hyper Connect API** is used to validate and connect users to your AI app using a **session-based access model**. Instead of traditional login, it uses:

* `session_id` (from the URL)
* `app_id` (from your `.env`)
* `fingerprint` (persistent ID stored locally)

> ⚠️ This API powers the secure bridge between your app and the user’s active Hyper subscription.

---

### 📡 Endpoint

```http
POST https://api.sanjuniper.ai/connect
```

---

### 📥 Request Payload

```json
{
  "session_id": "string (from URL)",
  "app_id": "string (from .env)",
  "fingerprint": "string (persistent local ID)"
}
```

---

### ✅ Success Response Format

```json
{
  "result": {
    "hy_sub_id": "ca6fa0df-6cfc-4ce0-9146-d3ac7c3b7c1b",
    "hy_sku": "sku_1234",
    "hy_sub_expire_date": "2025-08-13T05:16:36.726194",
    "hy_sub_created_at": "2025-07-13T23:46:37.014285",
    "hy_plan_dev_created_at": "2025-07-07T21:29:44.499726",
    "hy_plan_dev_name": "Basic Plans",
    "hy_user_id": "FTYVyc9tpPXR6QodX4joUSOCHDN2",
    "hy_plan_dev_update_at": "2025-07-07T21:57:50.005",
    "hy_plan_one_time": false,
    "hy_name": "Mike Jain",
    "hy_country": "India",
    "hy_country_code": "IN",
    "hy_view": 6,
    "hy_user_count": 6
    "hy_country": "India",
    "hy_country_code": "IN",
    "hy_view": 6,
    "hy_user_count": 6
  }
}
```

---

### ❌ Error Responses

#### 🔴 Session Invalid

```json
{
  "result": {
    "error": "Session Invalid"
  }
}
```

**Cause:** The session ID is missing, expired, or incorrect
**Action:** Show a fallback UI prompting user to install the Hyper AI App

---

#### 🔴 Subscription Not Found

```json
{
  "result": {
    "error": "Subscription not found"
  }
}
```

**Cause:** Session exists but no active plan is linked
**Action:** Prompt user to activate a plan inside the Hyper App

---

### 🔐 Required Fields Summary

| Field         | Type   | Source                 | Description                         |
| ------------- | ------ | ---------------------- | ----------------------------------- |
| `session_id`  | string | URL                    | Unique session identifier           |
| `app_id`      | string | `.env` file            | Developer app ID                    |
| `fingerprint` | string | LocalStorage/Device ID | Persistent client/device identifier |

---

### 🧠 Developer Notes

* Extract `session_id` from the URL (`?id=abc123`)

* Generate a `fingerprint` once and reuse it across visits

* Always validate `hy_sku` against your app's `sku` to control access:

  ```ts
  if (hy_sku !== appSku) showUpgradePrompt();
  ```

* Use `hy_name` for personalized greetings:

  ```text
  👋 Hello, Mike Jain
  ```

* Use `hy_sub_expire_date` to enforce expiry

* Store `result` in `localStorage` or sync to Supabase for auditing

---

### 📦 Example .env Configuration

```env
VITE_APP_ID=your_app_id_here
```

---

### 📲 Fallback UI App Download Links

Use these if the session is invalid or expired:

* **App Store:**
  [https://apps.apple.com/in/app/hyper-ai-for-everyone/id6497230123](https://apps.apple.com/in/app/hyper-ai-for-everyone/id6497230123)

* **Google Play:**
  [https://play.google.com/store/apps/details?id=ai.sanjuniper.hyper](https://play.google.com/store/apps/details?id=ai.sanjuniper.hyper)

