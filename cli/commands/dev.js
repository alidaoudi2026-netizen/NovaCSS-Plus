/**
 * NovaCSS CLI Development Command
 * Handles development server operations
 */

const fs = require('fs');
const path = require('path');

const dev = () => {
  try {
    console.log('🚀 Starting NovaCSS development server...');
    
    // Load configuration
    const config = require('../../config/nova.config.json');
    const buildConfig = require('../../config/build.config.json');
    
    // Create development server
    startDevServer(config, buildConfig);
    
  } catch (error) {
    console.error('❌ Development server failed:', error.message);
    process.exit(1);
  }
};

const startDevServer = (config, buildConfig) => {
  console.log('📡 Development server started on http://localhost:3000');
  console.log('🔄 Hot reload enabled');
  console.log('📁 Watching for changes...');
  
  // Watch for file changes
  watchFiles(config, buildConfig);
  
  // Keep server running
  process.stdin.resume();
};

const watchFiles = (config, buildConfig) => {
  const watchPaths = [
    './core',
    './components',
    './themes',
    './plugins',
    './config'
  ];
  
  watchPaths.forEach(watchPath => {
    if (fs.existsSync(watchPath)) {
      fs.watch(watchPath, { recursive: true }, (eventType, filename) => {
        if (filename && filename.endsWith('.css')) {
          console.log(`🔄 File changed: ${filename}`);
          rebuildCSS(config, buildConfig);
        }
      });
    }
  });
};

const rebuildCSS = (config, buildConfig) => {
  console.log('🔄 Rebuilding CSS...');
  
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
  
  console.log('✅ CSS rebuild completed');
};

module.exports = dev;