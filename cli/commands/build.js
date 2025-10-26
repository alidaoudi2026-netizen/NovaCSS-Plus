/**
 * NovaCSS CLI Build Command
 * Handles build operations
 */

const fs = require('fs');
const path = require('path');

const build = () => {
  try {
    console.log('🔨 Building NovaCSS library...');
    
    // Load configuration
    const config = require('../../config/nova.config.json');
    const buildConfig = require('../../config/build.config.json');
    
    // Create build directory
    const buildDir = buildConfig.outputDir || './build';
    if (!fs.existsSync(buildDir)) {
      fs.mkdirSync(buildDir, { recursive: true });
    }
    
    // Build CSS files
    buildCSS(config, buildConfig);
    
    // Build JavaScript files
    buildJS(config, buildConfig);
    
    console.log('✅ Build completed successfully!');
  } catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
  }
};

const buildCSS = (config, buildConfig) => {
  console.log('📦 Building CSS files...');
  
  // Read core CSS files
  const coreFiles = [
    'core/reset.css',
    'core/base.css',
    'core/utilities.css',
    'core/grid.css',
    'core/typography.css',
    'core/forms.css',
    'core/animations.css'
  ];
  
  // Read component CSS files
  const componentFiles = [
    'components/buttons.css',
    'components/cards.css',
    'components/modals.css',
    'components/alerts.css',
    'components/badges.css'
  ];
  
  // Read theme CSS files
  const themeFiles = config.themes.map(theme => `themes/${theme}.css`);
  
  // Read plugin CSS files
  const pluginFiles = config.plugins.map(plugin => `plugins/${plugin}/${plugin}.css`);
  
  // Combine all CSS files
  const allFiles = [...coreFiles, ...componentFiles, ...themeFiles, ...pluginFiles];
  let combinedCSS = '';
  
  allFiles.forEach(file => {
    const filePath = path.join(__dirname, '..', '..', file);
    if (fs.existsSync(filePath)) {
      combinedCSS += fs.readFileSync(filePath, 'utf8') + '\n';
    }
  });
  
  // Write combined CSS
  const outputPath = path.join(buildConfig.outputDir, 'nova.css');
  fs.writeFileSync(outputPath, combinedCSS);
  
  // Minify if enabled
  if (buildConfig.minify) {
    const minifiedCSS = minifyCSS(combinedCSS);
    const minifiedPath = path.join(buildConfig.outputDir, 'nova.min.css');
    fs.writeFileSync(minifiedPath, minifiedCSS);
  }
  
  console.log('✅ CSS build completed');
};

const buildJS = (config, buildConfig) => {
  console.log('📦 Building JavaScript files...');
  
  // Generate theme JavaScript
  const themeJS = generateThemeJS(config);
  const jsPath = path.join(buildConfig.outputDir, 'nova.theme.js');
  fs.writeFileSync(jsPath, themeJS);
  
  console.log('✅ JavaScript build completed');
};

const generateThemeJS = (config) => {
  return `/**
 * NovaCSS Theme Engine
 * Runtime theme switching and management
 */

class NovaTheme {
  constructor() {
    this.currentTheme = '${config.theme}';
    this.themes = ${JSON.stringify(config.themes)};
    this.init();
  }

  init() {
    // Set initial theme
    this.setTheme(this.currentTheme);
    
    // Listen for theme changes
    this.listenForChanges();
  }

  setTheme(themeName) {
    if (!this.themes.includes(themeName)) {
      console.warn(\`Theme "\${themeName}" not found\`);
      return;
    }

    this.currentTheme = themeName;
    document.documentElement.setAttribute('data-theme', themeName);
    
    // Store theme preference
    localStorage.setItem('nova-theme', themeName);
    
    // Dispatch theme change event
    window.dispatchEvent(new CustomEvent('nova-theme-change', {
      detail: { theme: themeName }
    }));
  }

  getTheme() {
    return this.currentTheme;
  }

  getAvailableThemes() {
    return this.themes;
  }

  listenForChanges() {
    // Listen for system theme changes
    if (window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      mediaQuery.addListener((e) => {
        if (e.matches && this.currentTheme === 'light') {
          this.setTheme('dark');
        } else if (!e.matches && this.currentTheme === 'dark') {
          this.setTheme('light');
        }
      });
    }
  }
}

// Initialize theme engine
window.NovaTheme = new NovaTheme();

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = NovaTheme;
}`;
};

const minifyCSS = (css) => {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
    .replace(/\s+/g, ' ') // Replace multiple spaces with single space
    .replace(/;\s*}/g, '}') // Remove semicolon before closing brace
    .replace(/{\s+/g, '{') // Remove space after opening brace
    .replace(/;\s+/g, ';') // Remove space after semicolon
    .trim();
};

module.exports = build;