<!-- 
@version v1.0.0
HYPER Starter Template Customization Guide
-->
# Customization Guide

This guide covers how to customize your Hyper Starter Template application.

## 🎨 Branding Customization

### Basic Configuration

Edit `src/config/branding.json`:

```json
{
  "app": {
    "name": "Your App Name",
    "subtitle": "Your App Description",
    "icon": {
      "type": "image",
      "name": "https://your-icon-url.com/icon.png"
    }
  }
}
```

### Color Schemes

#### Option 1: Modern Blue
```json
{
  "colors": {
    "primary": "#3b82f6",
    "secondary": "#6366f1",
    "background": "#ffffff",
    "surface": "#f8fafc"
  }
}
```

#### Option 2: Dark Mode
```json
{
  "colors": {
    "primary": "#000000",
    "secondary": "#374151",
    "background": "#111827",
    "surface": "#1f2937"
  }
}
```

#### Option 3: Gradient Theme
```json
{
  "colors": {
    "primary": "#7c3aed",
    "secondary": "#a855f7",
    "background": "#fafafa",
    "surface": "#ffffff"
  }
}
```

### Background Options

#### Video Background
```json
{
  "backgrounds": {
    "mobile": {
      "type": "video",
      "value": "https://videos.pexels.com/video-files/123456.mp4",
      "overlay": {
        "type": "color",
        "value": "rgba(0,0,0,0.4)"
      }
    }
  }
}
```

#### Gradient Background
```json
{
  "backgrounds": {
    "desktop": {
      "left": {
        "type": "gradient",
        "value": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
      }
    }
  }
}
```

#### Image Background
```json
{
  "backgrounds": {
    "mobile": {
      "type": "image",
      "value": "https://images.unsplash.com/photo-xyz",
      "overlay": {
        "type": "gradient",
        "value": "linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.8))"
      }
    }
  }
}
```

### Font Customization

#### Google Fonts Integration
```json
{
  "fonts": {
    "google": "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap",
    "primary": "Poppins, sans-serif",
    "secondary": "Poppins, sans-serif"
  }
}
```

#### Popular Font Combinations
- **Modern**: Inter + Inter
- **Elegant**: Playfair Display + Source Sans Pro  
- **Tech**: Fira Code + Open Sans
- **Friendly**: Nunito + Nunito
- **Corporate**: Roboto + Roboto

## 🖼 Icons & Assets

### App Icons

Replace icons in `public/hyper_assets/`:
- `icon-light.png` - Light theme icon
- `icon-dark.png` - Dark theme icon

### Lucide Icons

Use any Lucide icon in branding:
```json
{
  "app": {
    "icon": {
      "type": "lucide",
      "name": "Sparkles"
    }
  }
}
```

Popular options: `Sparkles`, `Zap`, `Star`, `Heart`, `Rocket`, `Crown`

## 🎭 UI Components

### Button Customization

Modify button styles in `src/config/branding.json`:
```json
{
  "buttons": {
    "primary": {
      "background": "#3b82f6",
      "text": "#ffffff",
      "hoverBackground": "#2563eb",
      "hoverText": "#ffffff"
    },
    "secondary": {
      "background": "#f8fafc",
      "text": "#0f172a",
      "hoverBackground": "#e2e8f0",
      "hoverText": "#0f172a",
      "border": "#e2e8f0"
    }
  }
}
```

### Custom Components

Create new components in `src/components/`:

```typescript
// src/components/CustomCard.tsx
import React from 'react';
import { motion } from 'framer-motion';

interface CustomCardProps {
  title: string;
  children: React.ReactNode;
}

export function CustomCard({ title, children }: CustomCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-6 shadow-lg"
    >
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      {children}
    </motion.div>
  );
}
```

## 📱 Layout Customization

### Responsive Breakpoints

Customize layouts for different screen sizes:

```typescript
// Mobile-first approach
<div className="
  grid grid-cols-1 
  md:grid-cols-2 
  lg:grid-cols-3 
  xl:grid-cols-4 
  gap-4
">
```

### Custom Layouts

Create layout variants in `src/components/Layout.tsx`:

```typescript
export function AlternativeLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600">
      {/* Your custom layout */}
    </div>
  );
}
```

## 🔧 Advanced Customization

### Custom CSS Variables

Add to `src/index.css`:
```css
:root {
  --custom-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --custom-radius: 12px;
  --custom-transition: all 0.3s ease;
}

.custom-element {
  box-shadow: var(--custom-shadow);
  border-radius: var(--custom-radius);
  transition: var(--custom-transition);
}
```

### Animation Presets

Create animation variants:
```typescript
// src/utils/animations.ts
export const animations = {
  slideIn: {
    initial: { x: -100, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    transition: { duration: 0.5 }
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.3 }
  }
};
```

### Custom Hooks

Create reusable logic:
```typescript
// src/hooks/useLocalStorage.ts
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });
  
  // ... implementation
}
```

## 🌐 Multi-language Support

### Add Internationalization

1. Install i18n: `npm install react-i18next`
2. Create language files in `src/locales/`
3. Configure translation provider

```json
// src/locales/en.json
{
  "welcome": "Welcome back, {{name}}",
  "app": {
    "title": "Your App Name",
    "subtitle": "Your App Description"
  }
}
```

## 📦 Build Customization

### Vite Configuration

Modify `vite.config.ts`:
```typescript
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['framer-motion', 'lucide-react']
        }
      }
    }
  }
});
```

### Environment-specific Builds

Create multiple build configurations:
```json
{
  "scripts": {
    "build:staging": "vite build --mode staging",
    "build:production": "vite build --mode production"
  }
}
```

## 🎯 Best Practices

1. **Performance**: Optimize images and lazy load components
2. **Accessibility**: Use semantic HTML and ARIA labels
3. **SEO**: Configure meta tags and Open Graph
4. **Testing**: Write tests for custom components
5. **Documentation**: Document your customizations

## 📞 Need Help?

- Check the [deployment guide](./DEPLOYMENT.md)
- Review example configurations
- Open an issue for specific questions