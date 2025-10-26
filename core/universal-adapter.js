/*!
 * NovaCSS Plus - Universal Compatibility Layer
 * Framework-agnostic style injection and auto-detection
 */

/**
 * Universal Adapter Layer
 * Auto-detects framework and provides appropriate APIs
 */

class NovaUniversal {
  constructor() {
    this.framework = this.detectFramework();
    this.adapters = {
      react: this.createReactAdapter(),
      vue: this.createVueAdapter(),
      svelte: this.createSvelteAdapter(),
      angular: this.createAngularAdapter(),
      vanilla: this.createVanillaAdapter(),
    };
    this.init();
  }

  detectFramework() {
    // Detect React
    if (typeof React !== 'undefined' || window.__REACT__) {
      return 'react';
    }
    
    // Detect Vue
    if (typeof Vue !== 'undefined' || window.__VUE__) {
      return 'vue';
    }
    
    // Detect Svelte
    if (window.__SVELTE__) {
      return 'svelte';
    }
    
    // Detect Angular
    if (window.ng || window.angular) {
      return 'angular';
    }
    
    // Detect Flutter
    if (window.flutter || document.querySelector('flutter-view')) {
      return 'flutter';
    }
    
    // Default to vanilla
    return 'vanilla';
  }

  init() {
    console.log(`🎨 NovaCSS Plus initialized for ${this.framework.toUpperCase()}`);
    
    // Load framework-specific adapter
    if (this.adapters[this.framework]) {
      this.adapters[this.framework].init();
    }
    
    // Initialize universal features
    this.initThemeEngine();
    this.initRuntimeAPI();
  }

  createReactAdapter() {
    return {
      init() {
        // React-specific initialization
        this.exposeHooks();
      },
      
      exposeHooks() {
        // Expose React hooks
        if (typeof React !== 'undefined') {
          window.NovaReact = {
            useTheme: this.useTheme,
            useTokens: this.useTokens,
            useNova: this.useNova,
          };
        }
      },
      
      useTheme() {
        const [theme, setTheme] = React.useState('light');
        
        React.useEffect(() => {
          const savedTheme = localStorage.getItem('nova-theme') || 'light';
          setTheme(savedTheme);
          
          const handleThemeChange = (e) => {
            setTheme(e.detail.theme);
          };
          
          window.addEventListener('nova-theme-change', handleThemeChange);
          return () => window.removeEventListener('nova-theme-change', handleThemeChange);
        }, []);
        
        return [theme, (newTheme) => {
          setTheme(newTheme);
          NovaTheme.setTheme(newTheme);
        }];
      },
      
      useTokens() {
        const [tokens, setTokens] = React.useState({});
        
        React.useEffect(() => {
          const updateTokens = () => {
            setTokens(NovaTokens.getAll());
          };
          
          updateTokens();
          window.addEventListener('nova-tokens-update', updateTokens);
          return () => window.removeEventListener('nova-tokens-update', updateTokens);
        }, []);
        
        return tokens;
      },
      
      useNova() {
        return {
          setToken: NovaTokens.setToken,
          getToken: NovaTokens.getToken,
          setTheme: NovaTheme.setTheme,
          getTheme: NovaTheme.getTheme,
        };
      }
    };
  }

  createVueAdapter() {
    return {
      init() {
        // Vue-specific initialization
        this.exposeComposables();
      },
      
      exposeComposables() {
        // Expose Vue composables
        if (typeof Vue !== 'undefined' || window.__VUE__) {
          window.NovaVue = {
            useTheme: this.useTheme,
            useTokens: this.useTokens,
            useNova: this.useNova,
          };
        }
      },
      
      useTheme() {
        const theme = Vue.ref('light');
        const setTheme = Vue.ref((newTheme) => {
          theme.value = newTheme;
          NovaTheme.setTheme(newTheme);
        });
        
        return { theme: Vue.readonly(theme), setTheme };
      },
      
      useTokens() {
        const tokens = Vue.ref({});
        
        const updateTokens = () => {
          tokens.value = NovaTokens.getAll();
        };
        
        Vue.onMounted(() => {
          updateTokens();
          window.addEventListener('nova-tokens-update', updateTokens);
        });
        
        Vue.onUnmounted(() => {
          window.removeEventListener('nova-tokens-update', updateTokens);
        });
        
        return Vue.readonly(tokens);
      },
      
      useNova() {
        return Vue.reactive({
          setToken: NovaTokens.setToken,
          getToken: NovaTokens.getToken,
          setTheme: NovaTheme.setTheme,
          getTheme: NovaTheme.getTheme,
        });
      }
    };
  }

  createSvelteAdapter() {
    return {
      init() {
        console.log('Svelte adapter initialized');
      }
    };
  }

  createAngularAdapter() {
    return {
      init() {
        console.log('Angular adapter initialized');
      }
    };
  }

  createVanillaAdapter() {
    return {
      init() {
        // Vanilla JavaScript initialization
        this.attachToWindow();
      },
      
      attachToWindow() {
        window.Nova = {
          setVar: NovaRuntime.setVar,
          getVar: NovaRuntime.getVar,
          setToken: NovaTokens.setToken,
          getToken: NovaTokens.getToken,
          setTheme: NovaTheme.setTheme,
          getTheme: NovaTheme.getTheme,
        };
      }
    };
  }

  initThemeEngine() {
    // Initialize theme engine
    if (!window.NovaTheme) {
      window.NovaTheme = new NovaTheme();
    }
  }

  initRuntimeAPI() {
    // Initialize runtime API
    if (!window.NovaRuntime) {
      window.NovaRuntime = new NovaRuntime();
    }
    if (!window.NovaTokens) {
      window.NovaTokens = new NovaTokens();
    }
  }
}

/**
 * Runtime CSS Injection Engine
 */
class NovaRuntime {
  constructor() {
    this.stylesheet = this.createStyleSheet();
    this.variables = new Map();
  }

  createStyleSheet() {
    const style = document.createElement('style');
    style.id = 'nova-runtime-styles';
    document.head.appendChild(style);
    return style;
  }

  setVar(name, value) {
    this.variables.set(name, value);
    document.documentElement.style.setProperty(name, value);
    
    // Trigger update event
    window.dispatchEvent(new CustomEvent('nova-var-change', {
      detail: { name, value }
    }));
  }

  getVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  injectCSS(css) {
    this.stylesheet.textContent += css;
  }
}

/**
 * Design Tokens System
 */
class NovaTokens {
  constructor() {
    this.tokens = new Map();
    this.loadDefaultTokens();
  }

  static getInstance() {
    if (!NovaTokens.instance) {
      NovaTokens.instance = new NovaTokens();
    }
    return NovaTokens.instance;
  }

  loadDefaultTokens() {
    // Load default tokens
    this.tokens.set('color.primary', '#3B82F6');
    this.tokens.set('color.secondary', '#22C55E');
    this.tokens.set('spacing.xs', '0.25rem');
    this.tokens.set('spacing.sm', '0.5rem');
    this.tokens.set('spacing.md', '1rem');
    this.tokens.set('spacing.lg', '1.5rem');
    this.tokens.set('spacing.xl', '2rem');
    this.tokens.set('radius.sm', '0.25rem');
    this.tokens.set('radius.md', '0.5rem');
    this.tokens.set('radius.lg', '1rem');
  }

  setToken(path, value) {
    this.tokens.set(path, value);
    
    // Update CSS variable
    const cssVar = `--nv-${path.replace('.', '-')}`;
    document.documentElement.style.setProperty(cssVar, value);
    
    // Trigger update event
    window.dispatchEvent(new CustomEvent('nova-tokens-update'));
  }

  getToken(path) {
    return this.tokens.get(path);
  }

  getAll() {
    return Object.fromEntries(this.tokens);
  }
}

// Static instance
NovaTokens.instance = null;

// Global API
NovaTokens.setToken = (path, value) => {
  NovaTokens.getInstance().setToken(path, value);
};

NovaTokens.getToken = (path) => {
  return NovaTokens.getInstance().getToken(path);
};

NovaTokens.getAll = () => {
  return NovaTokens.getInstance().getAll();
};

// Initialize Universal Compatibility Layer
const NovaUniversalInstance = new NovaUniversal();

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { NovaUniversal, NovaRuntime, NovaTokens };
}
