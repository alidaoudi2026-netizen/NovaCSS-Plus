#!/usr/bin/env node

/**
 * NovaCSS CLI Tool
 * Command-line interface for NovaCSS framework
 */

const { program } = require('commander');
const build = require('./commands/build');
const dev = require('./commands/dev');
const theme = require('./commands/theme');
const plugin = require('./commands/plugin');

// Set up the CLI program
program
  .name('nova')
  .description('CLI for NovaCSS framework - Next-generation CSS framework')
  .version('1.0.0', '-v, --version', 'Display version number')
  .helpOption('-h, --help', 'Display help information');

// Build command
program
  .command('build')
  .description('Build the NovaCSS library')
  .option('-o, --output <dir>', 'Output directory', './build')
  .option('-m, --minify', 'Minify the output', true)
  .option('-s, --sourcemaps', 'Generate source maps', false)
  .option('--no-purge', 'Disable CSS purging')
  .action((options) => {
    console.log('🔨 Building NovaCSS library...');
    build(options);
  });

// Development server command
program
  .command('dev')
  .description('Start development server with hot reload')
  .option('-p, --port <port>', 'Port number', '3000')
  .option('-h, --host <host>', 'Host address', 'localhost')
  .option('--no-watch', 'Disable file watching')
  .action((options) => {
    console.log('🚀 Starting NovaCSS development server...');
    dev(options);
  });

// Theme management commands
program
  .command('theme <action> [name]')
  .description('Manage themes')
  .option('-c, --colors <colors>', 'Custom colors (JSON string)')
  .option('-t, --template <template>', 'Theme template to use')
  .action((action, name, options) => {
    theme(action, name, options);
  });

// Plugin management commands
program
  .command('plugin <action> [name]')
  .description('Manage plugins')
  .option('-d, --description <desc>', 'Plugin description')
  .option('--no-deps', 'Skip dependency checking')
  .action((action, name, options) => {
    plugin(action, name, options);
  });

// Init command
program
  .command('init [project-name]')
  .description('Initialize a new NovaCSS project')
  .option('-t, --template <template>', 'Project template', 'default')
  .option('--no-install', 'Skip npm install')
  .action((projectName, options) => {
    const init = require('./commands/init');
    init(projectName, options);
  });

// Info command
program
  .command('info')
  .description('Display NovaCSS information')
  .action(() => {
    const info = require('./commands/info');
    info();
  });

// Config command
program
  .command('config <action> [key] [value]')
  .description('Manage NovaCSS configuration')
  .action((action, key, value) => {
    const config = require('./commands/config');
    config(action, key, value);
  });

// Parse command line arguments
program.parse(process.argv);

// Show help if no command provided
if (!process.argv.slice(2).length) {
  program.outputHelp();
}