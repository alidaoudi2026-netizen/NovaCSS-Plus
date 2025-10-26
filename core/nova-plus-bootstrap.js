/**
 * NovaCSS Plus - Complete Integration Guide
 * A universal CSS framework that surpasses all existing solutions
 */

// NovaCSS Plus - Universal Framework Bootstrap
(function() {
  'use strict';
  
  // Auto-detect and initialize
  document.addEventListener('DOMContentLoaded', function() {
    if (typeof NovaUniversal !== 'undefined') {
      const nova = new NovaUniversal();
      
      // Initialize runtime API
      window.Nova = {
        // Theme API
        setTheme: (theme) => NovaTheme.setTheme(theme),
        getTheme: () => NovaTheme.getTheme(),
        getAvailableThemes: () => NovaTheme.getAvailableThemes(),
        
        // Token API
        setToken: (path, value) => NovaTokens.setToken(path, value),
        getToken: (path) => NovaTokens.getToken(path),
        getAllTokens: () => NovaTokens.getAll(),
        
        // Variable API
        setVar: (name, value) => NovaRuntime.setVar(name, value),
        getVar: (name) => NovaRuntime.getVar(name),
        
        // Utility API
        generateUtility: (className) => smartUtilities.generateUtility(className),
        injectCSS: (css) => NovaRuntime.injectCSS(css),
        
        // Plugin API
        loadPlugin: (name) => {
          // Load plugin dynamically
          const link = document.createElement('link');
          link.rel = 'stylesheet';
          link.href = `https://cdn.novacss.com/plugins/${name}/${name}.css`;
          document.head.appendChild(link);
        },
        
        // Component API
        getComponentStyles: (componentName) => {
          // Return component-specific styles
          return NovaComponents.getStyles(componentName);
        },
        
        // Version info
        version: '1.0.0',
        framework: nova.framework,
      };
      
      console.log('🚀 NovaCSS Plus ready!', {
        version: '1.0.0',
        framework: nova.framework,
        features: [
          'Universal Compatibility',
          'Smart Utilities',
          'Runtime Engine',
          'AI-Powered Design',
          'Container Queries',
          'Fluid Typography',
          'Dynamic Theming',
        ]
      });
    }
  });
})();

/**
 * Component System
 */
class NovaComponents {
  static getStyles(componentName) {
    const components = {
      button: `
        .nv-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.5rem 1rem;
          border-radius: var(--nv-radius-md);
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          border: 1px solid transparent;
        }
      `,
      card: `
        .nv-card {
          background: var(--nv-color-surface);
          border-radius: var(--nv-radius-lg);
          box-shadow: var(--nv-shadow-md);
          padding: 1.5rem;
          border: 1px solid var(--nv-color-border);
        }
      `,
      input: `
        .nv-input {
          width: 100%;
          padding: 0.5rem 1rem;
          border: 1px solid var(--nv-color-border);
          border-radius: var(--nv-radius-md);
          transition: all 0.2s ease;
        }
        .nv-input:focus {
          outline: none;
          border-color: var(--nv-color-primary);
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }
      `,
    };
    
    return components[componentName] || '';
  }
}
