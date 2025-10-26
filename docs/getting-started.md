# NovaCSS Documentation

## Getting Started

NovaCSS is a next-generation CSS framework that surpasses Tailwind CSS with advanced theming, modular architecture, and powerful utilities.

### Installation

#### Via CLI (Recommended)
```bash
npm install -g nova-css-cli
nova init my-project
cd my-project
nova build
```

#### Via CDN
```html
<link rel="stylesheet" href="https://cdn.novacss.com/nova.min.css">
<script src="https://cdn.novacss.com/nova.theme.js"></script>
```

#### Via NPM
```bash
npm install nova-css
```

### Quick Start

```html
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My NovaCSS App</title>
    <link rel="stylesheet" href="nova.css">
    <script src="nova.theme.js"></script>
</head>
<body>
    <div class="nv-container">
        <h1 class="nv-text-center nv-text-primary">Hello NovaCSS!</h1>
        <button class="nv-btn nv-btn-primary">Click me</button>
    </div>
</body>
</html>
```

## Core Concepts

### Design Tokens

NovaCSS uses a comprehensive design token system that provides consistency across all components and utilities.

#### Colors
- Primary: `#0066ff`
- Secondary: `#00c48c`
- Success: `#28a745`
- Warning: `#ffc107`
- Danger: `#dc3545`
- Info: `#17a2b8`

#### Spacing Scale
- xs: `4px`
- sm: `8px`
- md: `16px`
- lg: `24px`
- xl: `32px`

#### Typography
- Base font: `'Poppins', sans-serif`
- Heading font: `'Montserrat', sans-serif`
- Responsive font sizes with fluid scaling

### Utility Classes

NovaCSS provides a comprehensive set of utility classes for rapid development.

#### Spacing
```html
<div class="nv-m-3 nv-p-2">Margin 3, Padding 2</div>
<div class="nv-mt-1 nv-mb-2 nv-px-3">Custom spacing</div>
```

#### Colors
```html
<div class="nv-bg-primary nv-text-light">Primary background</div>
<div class="nv-bg-secondary nv-text-dark">Secondary background</div>
```

#### Layout
```html
<div class="nv-flex nv-justify-center nv-items-center">Flexbox utilities</div>
<div class="nv-grid nv-grid-cols-3 nv-gap-2">Grid layout</div>
```

## Components

### Buttons

```html
<button class="nv-btn nv-btn-primary">Primary Button</button>
<button class="nv-btn nv-btn-secondary">Secondary Button</button>
<button class="nv-btn nv-btn-outline">Outline Button</button>
<button class="nv-btn nv-btn-primary nv-btn-sm">Small Button</button>
<button class="nv-btn nv-btn-primary nv-btn-lg">Large Button</button>
```

### Cards

```html
<div class="nv-card">
    <div class="nv-card-header">Card Title</div>
    <div class="nv-card-body">
        Card content goes here
    </div>
    <div class="nv-card-footer">
        <button class="nv-btn nv-btn-primary">Action</button>
    </div>
</div>
```

### Alerts

```html
<div class="nv-alert nv-alert-primary">Primary alert</div>
<div class="nv-alert nv-alert-success">Success alert</div>
<div class="nv-alert nv-alert-warning">Warning alert</div>
<div class="nv-alert nv-alert-danger">Danger alert</div>
```

### Badges

```html
<span class="nv-badge nv-badge-primary">Primary</span>
<span class="nv-badge nv-badge-secondary">Secondary</span>
<span class="nv-badge nv-badge-success">Success</span>
```

### Forms

```html
<div>
    <label class="nv-label">Email Address</label>
    <input type="email" class="nv-form-control" placeholder="Enter your email">
</div>
```

## Theming System

NovaCSS features a powerful theming system with multiple built-in themes and the ability to create custom themes.

### Built-in Themes

- **Light**: Clean, modern light theme
- **Dark**: Elegant dark theme with proper contrast
- **Glass**: Glassmorphism effects with backdrop blur
- **Material**: Google Material Design inspired
- **Neon**: Cyberpunk-inspired neon theme

### Theme Switching

#### JavaScript API
```javascript
// Switch to dark theme
NovaTheme.setTheme('dark');

// Get current theme
const currentTheme = NovaTheme.getTheme();

// Get available themes
const themes = NovaTheme.getAvailableThemes();
```

#### HTML Attribute
```html
<html data-theme="dark">
```

### Custom Themes

Create custom themes using the CLI:

```bash
nova theme add my-custom-theme
```

This creates a new theme file with customizable colors, shadows, and styling.

## Plugin System

NovaCSS features a powerful plugin system for extending functionality.

### Built-in Plugins

- **Typography**: Enhanced text and heading styles
- **Glass**: Glassmorphism effects
- **Animation**: Additional animation utilities

### Installing Plugins

```bash
nova plugin install my-plugin
```

### Creating Custom Plugins

1. Create plugin directory: `plugins/my-plugin/`
2. Add `config.json` with plugin metadata
3. Create `my-plugin.css` with styles
4. Enable in configuration

## CLI Commands

### Build
```bash
nova build
```

### Development Server
```bash
nova dev
```

### Theme Management
```bash
nova theme add <name>     # Add new theme
nova theme remove <name> # Remove theme
nova theme list          # List themes
nova theme set <name>    # Set active theme
```

### Plugin Management
```bash
nova plugin install <name>  # Install plugin
nova plugin remove <name>    # Remove plugin
nova plugin list             # List plugins
nova plugin enable <name>    # Enable plugin
nova plugin disable <name>   # Disable plugin
```

## Configuration

### Main Configuration (`nova.config.json`)

```json
{
  "name": "NovaCSS",
  "version": "1.0.0",
  "prefix": "nv-",
  "mode": "jit",
  "theme": "light",
  "build": {
    "minify": true,
    "purge": ["./src/**/*.html", "./src/**/*.js"],
    "output": "./build/nova.css"
  },
  "tokens": {
    "colors": "./tokens/colors.json",
    "spacing": "./tokens/spacing.json",
    "typography": "./tokens/typography.json",
    "radius": "./tokens/radius.json"
  },
  "themes": ["light", "dark", "glass", "material", "neon"],
  "plugins": ["typography", "glass", "animation"],
  "rtl": true
}
```

### Build Configuration (`build.config.json`)

```json
{
  "usePostCSS": true,
  "autoprefixer": true,
  "minify": true,
  "sourcemaps": false,
  "outputDir": "./build",
  "hashOutput": true,
  "splitThemes": true,
  "generateRTL": true
}
```

## Advanced Features

### Responsive Design

NovaCSS uses a mobile-first approach with intelligent responsive utilities:

```html
<div class="nv-grid nv-grid-cols-1 nv-md-grid-cols-2 nv-lg-grid-cols-3">
  <!-- Responsive grid -->
</div>
```

### RTL Support

Automatic RTL/LTR mirroring with `[dir="rtl"]` support:

```html
<html dir="rtl">
  <!-- RTL layout automatically applied -->
</html>
```

### Accessibility

Built-in accessibility features:
- ARIA attributes
- Focus management
- Screen reader support
- High contrast support

### Performance

- Tree-shaking for unused styles
- CSS minification
- Gzip/Brotli compression
- Atomic CSS extraction
- Variable-based colors

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

- Documentation: [docs.novacss.com](https://docs.novacss.com)
- GitHub Issues: [github.com/novacss/novacss](https://github.com/novacss/novacss)
- Community: [discord.gg/novacss](https://discord.gg/novacss)

