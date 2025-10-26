/**
 * NovaCSS CLI Theme Command
 * Handles theme management operations
 */

const ThemeManager = require('./theme');

const theme = (action, name) => {
  try {
    // Load configuration
    const config = require('../../config/nova.config.json');
    const themeManager = new ThemeManager(config);
    
    switch (action) {
      case 'add':
        themeManager.addTheme(name);
        break;
      case 'remove':
        themeManager.removeTheme(name);
        break;
      case 'list':
        themeManager.listThemes();
        break;
      case 'set':
        themeManager.setTheme(name);
        break;
      default:
        console.log('Available theme commands:');
        console.log('  nova theme add <name>    - Add a new theme');
        console.log('  nova theme remove <name> - Remove a theme');
        console.log('  nova theme list          - List all themes');
        console.log('  nova theme set <name>   - Set active theme');
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

module.exports = theme;