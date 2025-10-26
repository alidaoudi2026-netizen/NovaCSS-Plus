# NovaCSS CDN Hosting Guide

## 🌐 Overview

NovaCSS provides a comprehensive CDN (Content Delivery Network) solution for fast, reliable delivery of the framework to your applications worldwide.

## 🚀 Quick Start

### Using NovaCSS CDN

Simply add these links to your HTML file's `<head>` section:

```html
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My App</title>
    
    <!-- NovaCSS CSS -->
    <link rel="stylesheet" href="https://cdn.novacss.com/nova.css">
    
    <!-- NovaCSS Theme Engine (optional but recommended) -->
    <script src="https://cdn.novacss.com/nova.theme.js"></script>
</head>
<body>
    <!-- Your content -->
</body>
</html>
```

## 📦 CDN Versions

### Latest Version

```html
<!-- Always gets the latest stable version -->
<link rel="stylesheet" href="https://cdn.novacss.com/nova.css">
<script src="https://cdn.novacss.com/nova.theme.js"></script>
```

### Specific Version

```html
<!-- Use a specific version for stability -->
<link rel="stylesheet" href="https://cdn.novacss.com/v1.0.0/nova.css">
<script src="https://cdn.novacss.com/v1.0.0/nova.theme.js"></script>
```

### Minified Version

```html
<!-- Production-ready minified CSS -->
<link rel="stylesheet" href="https://cdn.novacss.com/nova.min.css">
```

## 🎨 Theme Variants

### Standard Themes

```html
<!-- Light Theme (Default) -->
<link rel="stylesheet" href="https://cdn.novacss.com/themes/light.css">

<!-- Dark Theme -->
<link rel="stylesheet" href="https://cdn.novacss.com/themes/dark.css">

<!-- Glass Theme -->
<link rel="stylesheet" href="https://cdn.novacss.com/themes/glass.css">

<!-- Material Theme -->
<link rel="stylesheet" href="https://cdn.novacss.com/themes/material.css">

<!-- Neon Theme -->
<link rel="stylesheet" href="https://cdn.novacss.com/themes/neon.css">
```

### AI-Powered Themes

```html
<!-- AI Light Theme -->
<link rel="stylesheet" href="https://cdn.novacss.com/themes/ai-light.css">

<!-- AI Dark Theme -->
<link rel="stylesheet" href="https://cdn.novacss.com/themes/ai-dark.css">

<!-- AI Vibrant Theme -->
<link rel="stylesheet" href="https://cdn.novacss.com/themes/ai-vibrant.css">
```

### Load All Themes

```html
<!-- Load all theme variants at once -->
<link rel="stylesheet" href="https://cdn.novacss.com/themes/all.css">
```

## 🔧 Advanced Configuration

### Preload and Prefetch

```html
<!-- Preload for faster initial render -->
<link rel="preload" href="https://cdn.novacss.com/nova.css" as="style">
<link rel="preload" href="https://cdn.novacss.com/nova.theme.js" as="script">

<!-- Prefetch for future pages -->
<link rel="prefetch" href="https://cdn.novacss.com/nova.css">
<link rel="prefetch" href="https://cdn.novacss.com/nova.theme.js">

<!-- Then load normally -->
<link rel="stylesheet" href="https://cdn.novacss.com/nova.css">
<script src="https://cdn.novacss.com/nova.theme.js"></script>
```

### Integrity Check (SRI)

```html
<!-- Subresource Integrity for security -->
<link rel="stylesheet" 
      href="https://cdn.novacss.com/nova.min.css" 
      integrity="sha384-xxxxx" 
      crossorigin="anonymous">

<script src="https://cdn.novacss.com/nova.theme.js" 
        integrity="sha384-xxxxx" 
        crossorigin="anonymous"></script>
```

### Crossorigin

```html
<!-- For CORS-enabled CDN -->
<link rel="stylesheet" 
      href="https://cdn.novacss.com/nova.css" 
      crossorigin="anonymous">
```

## 📊 Performance Optimization

### Async Loading

```html
<!-- Load CSS asynchronously -->
<link rel="preload" href="https://cdn.novacss.com/nova.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="https://cdn.novacss.com/nova.css"></noscript>
```

### Defer JavaScript

```html
<!-- Defer theme script loading -->
<script src="https://cdn.novacss.com/nova.theme.js" defer></script>
```

### Critical CSS

```html
<!-- Inline critical CSS for above-the-fold content -->
<style>
  /* NovaCSS critical styles */
  body { font-family: sans-serif; margin: 0; }
  .nv-container { max-width: 1200px; margin: 0 auto; padding: 0 1rem; }
  /* ... more critical styles */
</style>

<!-- Load full CSS async -->
<link rel="preload" href="https://cdn.novacss.com/nova.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
```

## 🎯 Framework Integration

### React

```jsx
// In your index.html or App.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';

// Import NovaCSS
import 'https://cdn.novacss.com/nova.css';

// Your React components
function App() {
  return (
    <div className="nv-container">
      <h1 className="nv-text-gradient">Hello NovaCSS + React!</h1>
      <button className="nv-btn nv-btn-primary">Click me</button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
```

### Vue.js

```vue
<template>
  <div class="nv-container">
    <h1 class="nv-text-gradient">Hello NovaCSS + Vue!</h1>
    <button class="nv-btn nv-btn-primary" @click="handleClick">
      Click me
    </button>
  </div>
</template>

<script>
export default {
  methods: {
    handleClick() {
      console.log('Button clicked!');
    }
  }
}
</script>

<style>
@import 'https://cdn.novacss.com/nova.css';
</style>
```

### Angular

```typescript
// In angular.json
{
  "projects": {
    "my-app": {
      "architect": {
        "build": {
          "options": {
            "styles": [
              "https://cdn.novacss.com/nova.css"
            ],
            "scripts": [
              "https://cdn.novacss.com/nova.theme.js"
            ]
          }
        }
      }
    }
  }
}

// In your component
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="nv-container">
      <h1 class="nv-text-gradient">Hello NovaCSS + Angular!</h1>
      <button class="nv-btn nv-btn-primary">Click me</button>
    </div>
  `
})
export class AppComponent {}
```

### Flutter Web

```html
<!-- In web/index.html -->
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Flutter App</title>
    
    <!-- NovaCSS -->
    <link rel="stylesheet" href="https://cdn.novacss.com/nova.css">
    <script src="https://cdn.novacss.com/nova.theme.js"></script>
    
    <!-- Flutter -->
    <script src="main.dart.js" type="application/javascript"></script>
</head>
<body>
    <script>
        if ('serviceWorker' in navigator) {
            window.addEventListener('flutter-first-frame', function () {
                navigator.serviceWorker.register('flutter_service_worker.js');
            });
        }
    </script>
</body>
</html>
```

## 🌍 CDN Configuration by Region

### North America

```html
<link rel="stylesheet" href="https://cdn-us.novacss.com/nova.css">
```

### Europe

```html
<link rel="stylesheet" href="https://cdn-eu.novacss.com/nova.css">
```

### Asia Pacific

```html
<link rel="stylesheet" href="https://cdn-ap.novacss.com/nova.css">
```

### Global (Auto-detection)

```html
<link rel="stylesheet" href="https://cdn.novacss.com/nova.css">
<!-- Automatically routes to nearest CDN -->
```

## 🔐 Security

### HTTPS Only

Always use HTTPS for NovaCSS CDN:

```html
<!-- ✅ Good -->
<link rel="stylesheet" href="https://cdn.novacss.com/nova.css">

<!-- ❌ Bad -->
<link rel="stylesheet" href="http://cdn.novacss.com/nova.css">
```

### Content Security Policy

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               style-src 'self' https://cdn.novacss.com; 
               script-src 'self' https://cdn.novacss.com;">
```

## 📊 Monitoring & Analytics

### Performance Monitoring

```javascript
// Track CDN load time
window.addEventListener('load', () => {
  const perfData = performance.getEntriesByType('resource')
    .filter(entry => entry.name.includes('cdn.novacss.com'));
  
  perfData.forEach(entry => {
    console.log('NovaCSS CDN Load Time:', entry.duration);
  });
});
```

### Error Handling

```javascript
// Handle CDN failures gracefully
const link = document.createElement('link');
link.rel = 'stylesheet';
link.href = 'https://cdn.novacss.com/nova.css';

link.onerror = function() {
  console.error('NovaCSS CDN failed to load');
  // Fallback to local version
  const fallback = document.createElement('link');
  fallback.rel = 'stylesheet';
  fallback.href = '/css/nova.css';
  document.head.appendChild(fallback);
};

document.head.appendChild(link);
```

## 🎨 Custom CDN Configuration

### With Theme

```html
<html lang="en" data-theme="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    
    <!-- NovaCSS with dark theme -->
    <link rel="stylesheet" href="https://cdn.novacss.com/nova.css">
    <link rel="stylesheet" href="https://cdn.novacss.com/themes/dark.css">
    
    <script src="https://cdn.novacss.com/nova.theme.js"></script>
    <script>
        // Initialize theme
        window.addEventListener('load', () => {
            if (window.NovaTheme) {
                window.NovaTheme.setTheme('dark');
            }
        });
    </script>
</head>
</html>
```

## 📦 CDN File Structure

```
cdn.novacss.com/
├── nova.css                    # Full framework
├── nova.min.css               # Minified version
├── nova.theme.js              # Theme engine
├── themes/
│   ├── light.css
│   ├── dark.css
│   ├── glass.css
│   └── ...
├── v1.0.0/                    # Version-specific
│   ├── nova.css
│   └── nova.min.css
└── components/                # Individual components
    ├── buttons.css
    ├── cards.css
    └── ...
```

## 🔗 CDN Endpoints

- **Production**: `https://cdn.novacss.com`
- **Staging**: `https://cdn-staging.novacss.com`
- **Development**: `https://cdn-dev.novacss.com`

## 📚 Additional Resources

- [CDN Status Page](https://status.novacss.com)
- [CDN Documentation](https://docs.novacss.com/cdn)
- [CDN API](https://api.novacss.com/docs)
- [Support](https://support.novacss.com)

## 🎯 Best Practices

### 1. Version Pinning

Always pin to a specific version in production:

```html
<!-- Production -->
<link rel="stylesheet" href="https://cdn.novacss.com/v1.0.0/nova.min.css">

<!-- Development -->
<link rel="stylesheet" href="https://cdn.novacss.com/nova.css">
```

### 2. Cache Busting

Use versioned URLs to enable caching:

```html
<!-- Cacheable -->
<link rel="stylesheet" href="https://cdn.novacss.com/v1.0.0/nova.min.css">

<!-- Not cacheable -->
<link rel="stylesheet" href="https://cdn.novacss.com/nova.min.css?v=123">
```

### 3. Load Order

Load NovaCSS before your custom CSS:

```html
<!-- Load NovaCSS first -->
<link rel="stylesheet" href="https://cdn.novacss.com/nova.css">

<!-- Then your custom overrides -->
<link rel="stylesheet" href="custom.css">
```

### 4. Performance

Monitor bundle sizes:

```javascript
// Check actual file sizes
fetch('https://cdn.novacss.com/nova.min.css')
  .then(r => r.text())
  .then(css => {
    console.log('NovaCSS Size:', css.length, 'bytes');
  });
```

This comprehensive CDN hosting guide ensures optimal performance and security when using NovaCSS in your applications!

