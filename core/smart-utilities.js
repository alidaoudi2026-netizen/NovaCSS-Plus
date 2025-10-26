/*!
 * NovaCSS Plus - Smart Utility System
 * Dynamic utility generation with intelligent syntax
 */

/**
 * Smart Utility Builder
 * Generates utilities on-the-fly with intelligent patterns
 */

class SmartUtilities {
  constructor() {
    this.patterns = {
      // Spacing pattern: m=(4|8|16)
      spacing: /^([mp][trblxy]?)=(\d+|\d+-\d+)$/,
      
      // Variable-aware: bg-[var(--accent)]
      variable: /^([\w-]+)-\[var\(--([\w-]+)\)\]$/,
      
      // Conditional: when-hover:bg-primary
      conditional: /^when-([\w-]+):([\w-]+)$/,
      
      // Container query: cq-sm:bg-primary
      container: /^cq-([\w-]+):([\w-]+)$/,
    };
    this.generateUtilities();
  }

  generateUtilities() {
    // Generate spacing utilities dynamically
    this.generateSpacingUtilities();
    
    // Generate color utilities with variables
    this.generateColorUtilities();
    
    // Generate responsive utilities
    this.generateResponsiveUtilities();
  }

  generateSpacingUtilities() {
    const directions = ['', 't', 'r', 'b', 'l', 'x', 'y'];
    const properties = ['m', 'p'];
    const sizes = ['0', '1', '2', '3', '4', '5', '6', '8', '10', '12', '16', '20', '24'];
    
    let css = '';
    
    properties.forEach(prop => {
      directions.forEach(dir => {
        sizes.forEach(size => {
          const value = `${prop}${dir || ''}-${size}`;
          const actualValue = this.getSpacingValue(size);
          
          if (dir === 'x') {
            css += `.nv-${value} { ${prop}argin-left: ${actualValue}; ${prop}argin-right: ${actualValue}; }\n`;
          } else if (dir === 'y') {
            css += `.nv-${value} { ${prop}argin-top: ${actualValue}; ${prop}argin-bottom: ${actualValue}; }\n`;
          } else if (dir === 't') {
            css += `.nv-${value} { ${prop === 'm' ? 'margin' : 'padding'}-top: ${actualValue}; }\n`;
          } else if (dir === 'r') {
            css += `.nv-${value} { ${prop === 'm' ? 'margin' : 'padding'}-right: ${actualValue}; }\n`;
          } else if (dir === 'b') {
            css += `.nv-${value} { ${prop === 'm' ? 'margin' : 'padding'}-bottom: ${actualValue}; }\n`;
          } else if (dir === 'l') {
            css += `.nv-${value} { ${prop === 'm' ? 'margin' : 'padding'}-left: ${actualValue}; }\n`;
          } else {
            css += `.nv-${value} { ${prop === 'm' ? 'margin' : 'padding'}: ${actualValue}; }\n`;
          }
        });
      });
    });
    
    this.injectCSS(css);
  }

  generateColorUtilities() {
    const colors = ['primary', 'secondary', 'success', 'warning', 'danger', 'info'];
    const properties = ['text', 'bg', 'border'];
    const shades = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'];
    
    let css = '';
    
    colors.forEach(color => {
      properties.forEach(prop => {
        shades.forEach(shade => {
          const className = `nv-${prop}-${color}-${shade}`;
          const variable = `var(--nv-color-${color}-${shade})`;
          
          if (prop === 'text') {
            css += `.nv-${className} { color: ${variable}; }\n`;
          } else if (prop === 'bg') {
            css += `.nv-${className} { background-color: ${variable}; }\n`;
          } else if (prop === 'border') {
            css += `.nv-${className} { border-color: ${variable}; }\n`;
          }
        });
        
        // Auto variant (500)
        const className = `nv-${prop}-${color}`;
        const variable = `var(--nv-color-${color})`;
        
        if (prop === 'text') {
          css += `.nv-${className} { color: ${variable}; }\n`;
        } else if (prop === 'bg') {
          css += `.nv-${className} { background-color: ${variable}; }\n`;
        } else if (prop === 'border') {
          css += `.nv-${className} { border-color: ${variable}; }\n`;
        }
      });
    });
    
    this.injectCSS(css);
  }

  generateResponsiveUtilities() {
    const breakpoints = {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    };
    
    const utilities = ['flex', 'grid', 'block', 'inline-block', 'hidden'];
    
    let css = '';
    
    utilities.forEach(util => {
      Object.entries(breakpoints).forEach(([bp, size]) => {
        css += `@media (min-width: ${size}) { .nv-${bp}-${util} { display: ${util === 'hidden' ? 'none' : util}; } }\n`;
      });
    });
    
    this.injectCSS(css);
  }

  getSpacingValue(size) {
    const spacing = {
      '0': '0',
      '1': '0.25rem',   // 4px
      '2': '0.5rem',    // 8px
      '3': '0.75rem',   // 12px
      '4': '1rem',      // 16px
      '5': '1.25rem',   // 20px
      '6': '1.5rem',    // 24px
      '8': '2rem',      // 32px
      '10': '2.5rem',   // 40px
      '12': '3rem',     // 48px
      '16': '4rem',     // 64px
      '20': '5rem',     // 80px
      '24': '6rem',     // 96px
    };
    return spacing[size] || `${size}px`;
  }

  injectCSS(css) {
    if (!this.stylesheet) {
      this.stylesheet = document.createElement('style');
      this.stylesheet.id = 'nova-smart-utilities';
      document.head.appendChild(this.stylesheet);
    }
    this.stylesheet.textContent += css;
  }

  /**
   * Generate utility on-demand
   */
  generateUtility(className) {
    // Parse smart syntax
    const match = className.match(/^nv-(.+)$/);
    if (!match) return null;
    
    const utility = match[1];
    
    // Match patterns
    for (const [name, pattern] of Object.entries(this.patterns)) {
      const regexMatch = utility.match(pattern);
      if (regexMatch) {
        return this.generateFromPattern(name, regexMatch);
      }
    }
    
    return null;
  }

  generateFromPattern(patternName, match) {
    switch (patternName) {
      case 'spacing':
        return this.generateSpacingUtility(match);
      case 'variable':
        return this.generateVariableUtility(match);
      case 'conditional':
        return this.generateConditionalUtility(match);
      case 'container':
        return this.generateContainerUtility(match);
      default:
        return null;
    }
  }

  generateSpacingUtility(match) {
    const [, property, size] = match;
    const value = this.getSpacingValue(size);
    const propMap = {
      'm': 'margin',
      'p': 'padding',
      't': 'top',
      'r': 'right',
      'b': 'bottom',
      'l': 'left',
    };
    
    if (property.includes('x')) {
      return `margin-left: ${value}; margin-right: ${value};`;
    } else if (property.includes('y')) {
      return `margin-top: ${value}; margin-bottom: ${value};`;
    } else {
      return `${propMap[property[0]]}: ${value};`;
    }
  }

  generateVariableUtility(match) {
    const [, property, varName] = match;
    const propMap = {
      'bg': 'background-color',
      'text': 'color',
      'border': 'border-color',
    };
    
    return `${propMap[property]}: var(--${varName});`;
  }

  generateConditionalUtility(match) {
    const [, condition, utility] = match;
    const conditionMap = {
      'hover': ':hover',
      'focus': ':focus',
      'active': ':active',
      'dark': '[data-theme="dark"] &',
    };
    
    return {
      selector: conditionMap[condition],
      styles: this.generateUtility(`nv-${utility}`),
    };
  }

  generateContainerUtility(match) {
    const [, size, utility] = match;
    const containerMap = {
      'sm': '480px',
      'md': '768px',
      'lg': '1024px',
    };
    
    const containerSize = containerMap[size] || '768px';
    
    return `@container (min-width: ${containerSize}) { ${this.generateUtility(`nv-${utility}`)} }`;
  }
}

/**
 * Fluid Typography System
 */
class FluidTypography {
  constructor() {
    this.generateFluidUtils();
  }

  generateFluidUtils() {
    const sizes = ['sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'];
    
    let css = '';
    
    sizes.forEach(size => {
      const config = this.getFluidConfig(size);
      css += `.nv-text-fluid-${size} { font-size: clamp(${config.min}, ${config.fluid}, ${config.max}); line-height: 1.6; }\n`;
    });
    
    this.injectCSS(css);
  }

  getFluidConfig(size) {
    const configs = {
      'sm': { min: '0.875rem', fluid: '2vw', max: '1.25rem' },
      'base': { min: '1rem', fluid: '2.5vw', max: '1.5rem' },
      'lg': { min: '1.125rem', fluid: '3vw', max: '2rem' },
      'xl': { min: '1.25rem', fluid: '3.5vw', max: '2.5rem' },
      '2xl': { min: '1.5rem', fluid: '4vw', max: '3rem' },
      '3xl': { min: '1.875rem', fluid: '5vw', max: '4rem' },
      '4xl': { min: '2.25rem', fluid: '6vw', max: '5rem' },
      '5xl': { min: '3rem', fluid: '7vw', max: '6rem' },
    };
    
    return configs[size] || configs.base;
  }

  injectCSS(css) {
    if (!this.stylesheet) {
      this.stylesheet = document.createElement('style');
      this.stylesheet.id = 'nova-fluid-typography';
      document.head.appendChild(this.stylesheet);
    }
    this.stylesheet.textContent += css;
  }
}

/**
 * Container Query Utilities
 */
class ContainerQueryUtils {
  constructor() {
    this.generateContainerUtils();
  }

  generateContainerUtils() {
    const sizes = ['sm', 'md', 'lg', 'xl'];
    const utils = ['grid-cols-2', 'grid-cols-3', 'block', 'hidden', 'flex', 'inline-flex'];
    
    let css = '';
    
    utils.forEach(util => {
      sizes.forEach(size => {
        const containerSize = this.getContainerSize(size);
        
        if (util.includes('grid-cols')) {
          const cols = util.split('-')[2];
          css += `@container (min-width: ${containerSize}) { .nv-cq-${size}\\:${util} { grid-template-columns: repeat(${cols}, minmax(0, 1fr)); } }\n`;
        } else if (util.includes('display')) {
          const displayType = util;
          css += `@container (min-width: ${containerSize}) { .nv-cq-${size}\\:${util} { display: ${displayType}; } }\n`;
        }
      });
    });
    
    this.injectCSS(css);
  }

  getContainerSize(size) {
    const sizes = {
      'sm': '480px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
    };
    return sizes[size] || '768px';
  }

  injectCSS(css) {
    if (!this.stylesheet) {
      this.stylesheet = document.createElement('style');
      this.stylesheet.id = 'nova-container-queries';
      document.head.appendChild(this.stylesheet);
    }
    this.stylesheet.textContent += css;
  }
}

// Initialize Smart Utilities
const smartUtilities = new SmartUtilities();
const fluidTypography = new FluidTypography();
const containerQueryUtils = new ContainerQueryUtils();

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SmartUtilities, FluidTypography, ContainerQueryUtils };
}
