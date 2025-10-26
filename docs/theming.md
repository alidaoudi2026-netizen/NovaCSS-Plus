# NovaCSS Theming Guide

## Overview

NovaCSS features a powerful theming system that allows you to create consistent, beautiful designs with minimal effort. The theming system is built on CSS custom properties (variables) and provides both predefined themes and the ability to create custom themes.

## Built-in Themes

NovaCSS comes with five carefully crafted themes:

### Light Theme (Default)
- Clean, modern design
- High contrast for readability
- Professional appearance
- Perfect for business applications

### Dark Theme
- Elegant dark interface
- Reduced eye strain
- Modern aesthetic
- Great for content consumption

### Glass Theme
- Glassmorphism effects
- Backdrop blur
- Translucent elements
- Modern, trendy design

### Material Theme
- Google Material Design inspired
- Card-based layouts
- Smooth animations
- Familiar mobile patterns

### Neon Theme
- Cyberpunk aesthetic
- Bright, vibrant colors
- Glowing effects
- Perfect for gaming or creative applications

## Theme Switching

### JavaScript API

The NovaCSS theme engine provides a simple JavaScript API for theme management:

```javascript
// Switch to a specific theme
NovaTheme.setTheme('dark');

// Get the current theme
const currentTheme = NovaTheme.getTheme();

// Get all available themes
const availableThemes = NovaTheme.getAvailableThemes();

// Listen for theme changes
window.addEventListener('nova-theme-change', function(event) {
    console.log('Theme changed to:', event.detail.theme);
});
```

### HTML Attribute Method

You can also set themes using HTML attributes:

```html
<html data-theme="dark">
    <!-- Dark theme will be applied -->
</html>
```

### Automatic Theme Detection

NovaCSS can automatically detect the user's system preference:

```javascript
// Enable automatic theme detection
NovaTheme.listenForChanges();
```

This will automatically switch between light and dark themes based on the user's system preference.

## Creating Custom Themes

### Using the CLI

The easiest way to create a custom theme is using the NovaCSS CLI:

```bash
# Create a new theme
nova theme add my-custom-theme

# This creates:
# - themes/my-custom-theme.css
# - Updates config/theme.config.json
# - Updates nova.config.json
```

### Manual Theme Creation

You can also create themes manually by creating a CSS file in the `themes/` directory:

```css
/* themes/my-theme.css */
[data-theme="my-theme"] {
  /* Color System */
  --nv-color-primary: #ff6b6b;
  --nv-color-primary-hover: #ff5252;
  --nv-color-primary-light: #ff8a80;
  --nv-color-primary-dark: #d32f2f;
  
  --nv-color-secondary: #4ecdc4;
  --nv-color-secondary-hover: #26a69a;
  --nv-color-secondary-light: #80cbc4;
  --nv-color-secondary-dark: #00695c;
  
  --nv-color-success: #66bb6a;
  --nv-color-success-hover: #4caf50;
  --nv-color-warning: #ffa726;
  --nv-color-warning-hover: #ff9800;
  --nv-color-danger: #ef5350;
  --nv-color-danger-hover: #f44336;
  --nv-color-info: #42a5f5;
  --nv-color-info-hover: #2196f3;
  
  --nv-color-background: #fafafa;
  --nv-color-surface: #ffffff;
  --nv-color-surface-hover: #f5f5f5;
  --nv-color-text: #212121;
  --nv-color-text-muted: #757575;
  --nv-color-text-light: #bdbdbd;
  --nv-color-border: #e0e0e0;
  --nv-color-border-light: #f0f0f0;
  
  /* Shadows */
  --nv-shadow-sm: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24);
  --nv-shadow-md: 0 3px 6px rgba(0,0,0,0.16), 0 3px 6px rgba(0,0,0,0.23);
  --nv-shadow-lg: 0 10px 20px rgba(0,0,0,0.19), 0 6px 6px rgba(0,0,0,0.23);
  --nv-shadow-xl: 0 14px 28px rgba(0,0,0,0.25), 0 10px 10px rgba(0,0,0,0.22);
  
  /* Gradients */
  --nv-gradient-primary: linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 100%);
  --nv-gradient-secondary: linear-gradient(135deg, #4ecdc4 0%, #45b7aa 100%);
  
  /* Theme-specific styles */
  color-scheme: light;
}

/* Theme-specific component overrides */
[data-theme="my-theme"] .nv-card {
  background: var(--nv-color-surface);
  border: 1px solid var(--nv-color-border);
  box-shadow: var(--nv-shadow-md);
}

[data-theme="my-theme"] .nv-card:hover {
  box-shadow: var(--nv-shadow-lg);
  transform: translateY(-2px);
}
```

### Theme Configuration

After creating your theme CSS file, add it to the configuration:

```json
// config/nova.config.json
{
  "themes": ["light", "dark", "glass", "material", "neon", "my-theme"],
  "theme": "my-theme"
}
```

## Theme Variables Reference

### Color Variables

```css
/* Primary Colors */
--nv-color-primary: #0066ff;
--nv-color-primary-hover: #0052cc;
--nv-color-primary-light: #3385ff;
--nv-color-primary-dark: #004db3;

/* Secondary Colors */
--nv-color-secondary: #00c48c;
--nv-color-secondary-hover: #00a073;
--nv-color-secondary-light: #33d0a0;
--nv-color-secondary-dark: #009966;

/* Semantic Colors */
--nv-color-success: #28a745;
--nv-color-success-hover: #218838;
--nv-color-warning: #ffc107;
--nv-color-warning-hover: #e0a800;
--nv-color-danger: #dc3545;
--nv-color-danger-hover: #c82333;
--nv-color-info: #17a2b8;
--nv-color-info-hover: #138496;

/* Neutral Colors */
--nv-color-background: #ffffff;
--nv-color-surface: #f8f9fa;
--nv-color-surface-hover: #e9ecef;
--nv-color-text: #212529;
--nv-color-text-muted: #6c757d;
--nv-color-text-light: #adb5bd;
--nv-color-border: #dee2e6;
--nv-color-border-light: #e9ecef;
```

### Shadow Variables

```css
--nv-shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--nv-shadow-base: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
--nv-shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
--nv-shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
--nv-shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
--nv-shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
--nv-shadow-inner: inset 0 2px 4px 0 rgba(0, 0, 0, 0.06);
--nv-shadow-none: 0 0 #0000;
```

### Gradient Variables

```css
--nv-gradient-primary: linear-gradient(135deg, #0066ff 0%, #00c48c 100%);
--nv-gradient-secondary: linear-gradient(135deg, #00c48c 0%, #28a745 100%);
--nv-gradient-sunset: linear-gradient(135deg, #ff6b6b 0%, #feca57 100%);
--nv-gradient-ocean: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
```

## Advanced Theming Techniques

### Theme Inheritance

You can create themes that inherit from other themes:

```css
[data-theme="my-dark-theme"] {
  /* Inherit from dark theme */
  --nv-color-primary: #3d8bff;
  --nv-color-secondary: #05ffa1;
  --nv-color-background: #0a0a0a;
  --nv-color-surface: #1c1c1c;
  --nv-color-text: #e5e5e5;
  
  /* Add custom properties */
  --nv-glow-color: #00ffff;
  --nv-glow-intensity: 0.5;
}

/* Use custom properties in components */
[data-theme="my-dark-theme"] .nv-card {
  box-shadow: 
    0 4px 6px rgba(0, 0, 0, 0.1),
    0 0 20px var(--nv-glow-color);
}
```

### Conditional Theming

You can apply different styles based on theme conditions:

```css
/* Light theme specific styles */
[data-theme="light"] .nv-card {
  background: #ffffff;
  border: 1px solid #e0e0e0;
}

/* Dark theme specific styles */
[data-theme="dark"] .nv-card {
  background: #1a1a1a;
  border: 1px solid #333333;
}

/* Glass theme specific styles */
[data-theme="glass"] .nv-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
```

### Theme Transitions

Add smooth transitions between themes:

```css
/* Add to your theme CSS */
[data-theme="my-theme"] * {
  transition: 
    background-color 0.3s ease,
    color 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}
```

## Theme Management

### CLI Commands

```bash
# List all available themes
nova theme list

# Add a new theme
nova theme add my-new-theme

# Remove a theme
nova theme remove my-old-theme

# Set the active theme
nova theme set my-theme
```

### Programmatic Theme Management

```javascript
// Create a theme manager instance
const themeManager = new NovaTheme();

// Add a new theme dynamically
themeManager.addTheme('dynamic-theme', {
  colors: {
    primary: '#ff6b6b',
    secondary: '#4ecdc4',
    background: '#fafafa',
    text: '#212121'
  }
});

// Remove a theme
themeManager.removeTheme('dynamic-theme');

// Get theme information
const themeInfo = themeManager.getThemeInfo('my-theme');
console.log(themeInfo);
```

## Best Practices

### 1. Consistent Color Palette

Use a consistent color palette across your theme:

```css
[data-theme="my-theme"] {
  /* Use a color palette generator or design system */
  --nv-color-primary: #6366f1;
  --nv-color-primary-50: #eef2ff;
  --nv-color-primary-100: #e0e7ff;
  --nv-color-primary-200: #c7d2fe;
  --nv-color-primary-300: #a5b4fc;
  --nv-color-primary-400: #818cf8;
  --nv-color-primary-500: #6366f1;
  --nv-color-primary-600: #4f46e5;
  --nv-color-primary-700: #4338ca;
  --nv-color-primary-800: #3730a3;
  --nv-color-primary-900: #312e81;
}
```

### 2. Semantic Color Names

Use semantic color names that describe the purpose:

```css
[data-theme="my-theme"] {
  --nv-color-brand: #6366f1;
  --nv-color-accent: #f59e0b;
  --nv-color-success: #10b981;
  --nv-color-warning: #f59e0b;
  --nv-color-error: #ef4444;
  --nv-color-info: #3b82f6;
}
```

### 3. Accessibility Considerations

Ensure your themes meet accessibility standards:

```css
[data-theme="my-theme"] {
  /* Ensure sufficient contrast ratios */
  --nv-color-text: #1f2937; /* Dark text on light background */
  --nv-color-background: #ffffff;
  
  /* Provide high contrast mode */
  --nv-color-text-high-contrast: #000000;
  --nv-color-background-high-contrast: #ffffff;
}

/* High contrast mode */
@media (prefers-contrast: high) {
  [data-theme="my-theme"] {
    --nv-color-text: var(--nv-color-text-high-contrast);
    --nv-color-background: var(--nv-color-background-high-contrast);
  }
}
```

### 4. Performance Optimization

Optimize your themes for performance:

```css
[data-theme="my-theme"] {
  /* Use efficient color values */
  --nv-color-primary: #6366f1; /* Better than rgba() */
  
  /* Minimize custom properties */
  --nv-spacing-unit: 0.25rem; /* Reuse spacing values */
  --nv-spacing-xs: var(--nv-spacing-unit);
  --nv-spacing-sm: calc(var(--nv-spacing-unit) * 2);
  --nv-spacing-md: calc(var(--nv-spacing-unit) * 4);
}
```

## Theme Testing

### Visual Testing

Test your themes across different components:

```html
<!-- Test page for theme validation -->
<div class="nv-container">
  <h1>Theme Test Page</h1>
  
  <!-- Test all components -->
  <div class="nv-card">
    <div class="nv-card-header">Card Test</div>
    <div class="nv-card-body">
      <button class="nv-btn nv-btn-primary">Button Test</button>
      <div class="nv-alert nv-alert-success">Alert Test</div>
      <span class="nv-badge nv-badge-primary">Badge Test</span>
    </div>
  </div>
</div>
```

### Accessibility Testing

Use tools like axe-core to test accessibility:

```javascript
// Add to your test suite
import axe from 'axe-core';

// Test each theme for accessibility
const themes = ['light', 'dark', 'glass', 'material', 'neon'];
themes.forEach(theme => {
  NovaTheme.setTheme(theme);
  axe.run(document, (err, results) => {
    if (err) throw err;
    console.log(`${theme} theme accessibility results:`, results);
  });
});
```

## Troubleshooting

### Common Issues

1. **Theme not applying**: Check that the theme is included in `nova.config.json`
2. **Colors not updating**: Ensure CSS custom properties are properly defined
3. **Performance issues**: Minimize the number of custom properties
4. **Accessibility problems**: Test contrast ratios and focus states

### Debug Mode

Enable debug mode to see theme information:

```javascript
// Enable debug mode
NovaTheme.debug = true;

// This will log theme information to the console
NovaTheme.setTheme('my-theme');
```

