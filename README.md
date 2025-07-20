<!-- 
@version v1.0.0
HYPER Starter Template Documentation
-->
# 🚀 Hyper Starter Template (No AI)

A production-ready app starter template built with React, Vite, and Supabase integration.

## ✨ Features

- **Session-based Authentication**: Uses Hyper Connect API for user validation
- **Credit Tracking**: Comprehensive usage tracking and analytics
- **Dev Mode**: Built-in development environment with mock data
- **Responsive Design**: Mobile-first UI with Gen-Z friendly aesthetics
- **Real-time Data**: Supabase integration for user data and credits
- **Smooth Animations**: Framer Motion throughout the app

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite + TypeScript
- **Styling**: TailwindCSS with custom components
- **Database**: Supabase (PostgreSQL)
- **Animations**: Framer Motion
- **Routing**: React Router DOM

## 🚀 Quick Start

**👉 [Complete Setup Guide](./docs/SETUP.md) - Start here for step-by-step instructions**

1. **Clone and Install**
   ```bash
   git clone https://github.com/your-username/hyper-starter-template.git
   cd hyper-starter-template
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env
   ```
   
   Fill in your environment variables:
   ```env
   VITE_APP_ID=your_app_id_here
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Database Setup**
   - Create a new Supabase project
   - See the migration file in `supabase/create_hyper_schema.md`

4. **Development**
   ```bash
   npm run dev
   ```

4. **Get Your HYPER App ID**
   - Sign up at [HYPER Developer Console](https://hyper.sanjuniper.ai)
   - Create and publish your app
   - Publish as TEST App and Copy your App ID to `.env`

5. **Test Your App**
   - Dev mode: `http://localhost:5173/?dev=true`
   - Production: Access through HYPER app with `?id=session_id`

## 📱 Usage

### Production Mode
Access the app from hyper in developer console:
```
https://yourapp.com/?id=session_123
```

### Development Mode
Enable dev mode for testing:
```
https://yourapp.com/?dev=true
```

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx      # Main app layout
│   ├── Button.tsx      # Custom button component
│   ├── Card.tsx        # Card container component
│   └── LoadingSpinner.tsx
├── hooks/              # Custom React hooks
│   ├── useSession.ts   # Session management
│   └── useCredits.ts   # Credit tracking
├── lib/                # Utility libraries
│   ├── supabase.ts     # Database client
│   ├── hyper.ts        # Hyper Connect integration
│   └── fingerprint.ts  # Device fingerprinting
├── pages/              # Route components
│   ├── Home.tsx        # Main interface
│   ├── Settings.tsx    # User settings
│   └── Dev.tsx         # Developer tools
└── config/             # Configuration files
    ├── constants.ts    # App constants
    └── env.ts          # Environment variables
```

## 🔐 How It Works

### Session Flow
1. User accesses app with session ID: `?id=xyz`
2. App extracts session ID and generates device fingerprint
3. Validates session with Hyper Connect API
4. Stores session data in localStorage and Supabase
5. User can now use AI features with credit tracking

### Credit System
- Text generation: 1 credit per request
- Image generation: 5 credits per request
- Usage tracked daily and monthly
- Stored in Supabase for persistence

## 🎨 Customization

### White-Label Branding
Completely customize your app's appearance through a simple JSON configuration file:

**Edit `/src/config/branding.json` to customize:**
- App name and subtitle
- App icon (Lucide icons or custom images)
- Color scheme (primary, secondary, text colors)
- Background images/videos/gradients for mobile and desktop
- Google Fonts integration

**Example configuration:**
```json
{
  "app": {
    "name": "Your App Name",
    "subtitle": "Your App Subtitle",
    "icon": {
      "type": "lucide",
      "name": "Sparkles"
    }
  },
  "colors": {
    "primary": "#3b82f6",
    "secondary": "#6366f1"
  },
  "backgrounds": {
    "mobile": {
      "type": "gradient",
      "value": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    }
  }
}
```

📖 **[View complete branding documentation](BRANDING.md)**

### Styling
- Built with TailwindCSS
- Custom gradient themes
- Glass morphism effects
- Responsive breakpoints

## 📊 Database Schema

### Tables
- `hyper_users`: User information and device fingerprints
- `hyper_subscriptions`: User plans and expiration dates
- `credit_logs`: Credit usage tracking and analytics

### Policies
- Row Level Security enabled
- Public access policies (no authentication required)
- Optimized indexes for performance

## 🔧 Development Tools

Access developer tools at `/dev`:
- View localStorage data
- Inspect Supabase records
- Check environment variables
- Enable/disable dev mode

## 📦 Deployment

### Vercel
```bash
npm run build
```

### Netlify
```bash
npm run build
```

### Hyper
Follow Hyper deployment guidelines for your specific setup.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - feel free to use this template for your projects!