{
  "_description": "White-label branding configuration for your app",
  "_documentation": "See BRANDING.md for complete documentation and examples",
  "app": {
    "name": "Workout App",
    "subtitle": "Your Personalized Experience",
    "icon": {
      "type": "image",
      "name": "https://static.vecteezy.com/system/resources/previews/004/191/267/large_2x/exercise-color-icon-man-workout-gym-activity-athlete-with-dumbell-training-and-bodybuilding-personal-coach-healthcare-physical-wellness-person-stretching-isolated-illustration-vector.jpg",
      "_note": "Use 'lucide' for Lucide icons or 'image' for custom images. See BRANDING.md for popular icon options."
    }
  },
  "fonts": {
    "google": "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap",
    "primary": "Inter, sans-serif",
    "secondary": "Inter, sans-serif",
    "_note": "Change Google Fonts link and font families. See BRANDING.md for popular font options."
  },
  "colors": {
    "primary": "#3b82f6",
    "secondary": "#6366f1",
    "background": "#ffffff",
    "surface": "#f8fafc",
    "text": {
      "primary": "#0f172a",
      "secondary": "#475569",
      "muted": "#64748b"
    },
    "_note": "Use hex codes (#ffffff) or CSS color names. See BRANDING.md for color palette ideas."
  },
  "backgrounds": {
    "_note": "Supports 'color', 'gradient', 'image', and 'video' types with optional overlays. See BRANDING.md for examples.",
    "mobile": {
      "type": "video",
      "value": "https://videos.pexels.com/video-files/6254849/6254849-uhd_1440_2560_30fps.mp4",
      "overlay": {
        "type": "color",

### Color Overlay with Opacity
```json
{
  "type": "image",
  "value": "https://your-image.jpg",
  "overlay": {
    "type": "color",
    "value": "rgba(59, 130, 246, 0.3)",
    "blur": 2
  }
}
```

### Gradient Overlay
```json
{
  "type": "video",
  "value": "https://your-video.mp4",
  "overlay": {
    "type": "gradient",
    "value": "linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(59,130,246,0.2) 100%)",
    "blur": 1
  }
}
```

### Popular Overlay Examples
```json
// Dark overlay
"overlay": {
  "type": "color",
  "value": "rgba(0, 0, 0, 0.5)"
}

// Blue tint with blur
"overlay": {
  "type": "color",
  "value": "rgba(59, 130, 246, 0.3)",
  "blur": 3
}

// Gradient fade
"overlay": {
  "type": "gradient",
  "value": "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 100%)"
}
```

      "overlay": {
        "type": "color",
    },
    "desktop": {
      "left": {
        "type": "image",
        "value": "https://static.vecteezy.com/system/resources/previews/005/912/823/original/abstract-vertical-background-with-a-combination-of-light-blue-and-dark-blue-gradient-colors-free-vector.jpg"
      },
      "right": {
        "type": "color",
        "value": "https://static.vecteezy.com/system/resources/previews/005/912/823/original/abstract-vertical-background-with-a-combination-of-light-blue-and-dark-blue-gradient-colors-free-vector.jpg",
        "overlay": {
          "type": "gradient",
          "value": "linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(59,130,246,0.2) 100%)",
          "blur": 1
        }
        "blur": 2,
        "_note": "Optional overlay - supports 'color' (rgba) or 'gradient' with optional blur"
      }
        "value": "#f8fafc"
      }
    }
  }
}