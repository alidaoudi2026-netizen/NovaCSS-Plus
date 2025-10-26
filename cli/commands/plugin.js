/**
 * NovaCSS CLI Plugin Command
 * Handles plugin management operations
 */

const PluginManager = require('./plugin');

const plugin = (action, name) => {
  try {
    // Load configuration
    const config = require('../../config/nova.config.json');
    const pluginManager = new PluginManager(config);
    
    switch (action) {
      case 'install':
        pluginManager.installPlugin(name);
        break;
      case 'remove':
        pluginManager.removePlugin(name);
        break;
      case 'list':
        pluginManager.listPlugins();
        break;
      case 'enable':
        pluginManager.enablePlugin(name);
        break;
      case 'disable':
        pluginManager.disablePlugin(name);
        break;
      default:
        console.log('Available plugin commands:');
        console.log('  nova plugin install <name>  - Install a plugin');
        console.log('  nova plugin remove <name>  - Remove a plugin');
        console.log('  nova plugin list            - List all plugins');
        console.log('  nova plugin enable <name>   - Enable a plugin');
        console.log('  nova plugin disable <name>  - Disable a plugin');
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

module.exports = plugin;