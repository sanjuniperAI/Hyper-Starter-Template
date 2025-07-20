<!-- 
@version v1.0.0
HYPER Starter Template Setup Guide
-->
# 🚀 Hyper Starter Template Setup Guide

Complete step-by-step guide to get your HYPER-powered AI app up and running.

---

## 1. 🔽 Download the Hyper Starter Template

Start from a ready-to-use boilerplate:

### **GitHub:**
Clone or download the [Hyper Starter Template](https://github.com/your-username/hyper-starter-template)

```bash
git clone https://github.com/your-username/hyper-starter-template.git
cd hyper-starter-template
npm install
```

### **No-code/AI IDEs:**

- **[Bolt.new](https://bolt.new)** – Instant React/Vite scaffold
- **[StackBlitz](https://stackblitz.com)** – Browser IDE with instant deployment  
- **[Lovable](https://lovable.dev)** or **[Cursor](https://cursor.sh)** – For AI coding copilots

⚡ **Tip:** Choose the platform you're comfortable with or experiment freely!

---

## 2. 📲 Install the Hyper AI App

You'll need this to test subscription sessions and simulate real user access.

### **App Store:**
[Download for iOS](https://apps.apple.com/in/app/hyper-ai-for-everyone/id6497230123)

### **Google Play:**
[Download for Android](https://play.google.com/store/apps/details?id=ai.sanjuniper.hyper)

---

## 3. 🧑‍💻 Sign Up as a Developer

1. Go to the [Hyper Developer Console](https://hyper.sanjuniper.ai)
2. → Create your developer account
3. → Create your first app

---

## 4. 📝 Setup Your App

Inside the Developer Console:

### **Fill in:**
- **App Name**
- **Description** 
- **Input/Output types**
- **Platforms** (Web, Android, iOS, etc.)
- **Upload App Icon + Category**

### **Click "Publish"**

---

## 5. 🔐 Get Your App ID

After publishing:

1. **Copy your App ID**
2. **Paste it into your `.env` file** like this:

```env
VITE_APP_ID=your_app_id_here
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

---

## 6. 💻 Continue Development

Use the provided starter code to:

### **Build UI Components**
- Customize `src/config/branding.json` for your app's look
- Modify components in `src/components/`
- Update pages in `src/pages/`

### **Connect to AI APIs**
- **OpenAI** for text generation
- **HuggingFace** for specialized models
- **Replicate** for image/video generation
- **Custom APIs** for your unique features

### **Use Hyper Connect API**
- Authorize user sessions
- Validate subscriptions
- Track usage and credits
- See [API documentation](./API.md) for details

### **Database Integration**
- User data stored in Supabase
- Session management included
- Credit tracking system ready

---

## 7. 🚀 Final Publish & Submit for Review

Once you're happy with your build:

1. **Hit Publish** in the Developer Console
2. **Submit your app for review** by the Hyper team
3. **Deploy to production** using our [Deployment Guide](./DEPLOYMENT.md)

---

## 🔧 Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Test in dev mode (no Hyper session required)
npm run dev
# Then visit: http://localhost:5173/?dev=true

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📚 Additional Resources

- **[Customization Guide](./CUSTOMIZATION.md)** - Brand your app
- **[API Reference](./API.md)** - Integration details
- **[Deployment Guide](./DEPLOYMENT.md)** - Go live
- **[HYPER Connect API](../connect.md)** - Session management

---

## 🤝 Support

- **Documentation Issues:** [Create an issue](https://github.com/your-username/hyper-starter-template/issues)
- **HYPER Platform:** Contact [HYPER Support](https://hyper.sanjuniper.ai)
- **Community:** Join our [Discord](https://discord.gg/hyper) or [Discussions](https://github.com/your-username/hyper-starter-template/discussions)

---

**Happy building! 🚀**