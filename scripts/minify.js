/**
 * NovaCSS Build Script
 * Handles CSS minification and optimization
 */

const fs = require('fs');
const path = require('path');
const postcss = require('postcss');
const autoprefixer = require('autoprefixer');
const cssnano = require('cssnano');

const minify = async () => {
  try {
    console.log('🔧 Minifying CSS files...');
    
    const buildDir = './build';
    const inputFile = path.join(buildDir, 'nova.css');
    const outputFile = path.join(buildDir, 'nova.min.css');
    
    if (!fs.existsSync(inputFile)) {
      console.error('❌ Input file not found:', inputFile);
      process.exit(1);
    }
    
    const css = fs.readFileSync(inputFile, 'utf8');
    
    const result = await postcss([
      autoprefixer({
        overrideBrowserslist: ['> 1%', 'last 2 versions', 'not dead']
      }),
      cssnano({
        preset: ['default', {
          discardComments: {
            removeAll: true
          },
          normalizeWhitespace: true,
          minifySelectors: true,
          minifyParams: true
        }]
      })
    ]).process(css, {
      from: inputFile,
      to: outputFile
    });
    
    fs.writeFileSync(outputFile, result.css);
    
    // Generate source map if requested
    if (result.map) {
      fs.writeFileSync(outputFile + '.map', result.map.toString());
    }
    
    // Display file sizes
    const originalSize = fs.statSync(inputFile).size;
    const minifiedSize = fs.statSync(outputFile).size;
    const compressionRatio = ((originalSize - minifiedSize) / originalSize * 100).toFixed(1);
    
    console.log('✅ CSS minification completed!');
    console.log(`📊 Original size: ${(originalSize / 1024).toFixed(2)} KB`);
    console.log(`📊 Minified size: ${(minifiedSize / 1024).toFixed(2)} KB`);
    console.log(`📊 Compression: ${compressionRatio}%`);
    
  } catch (error) {
    console.error('❌ Minification failed:', error.message);
    process.exit(1);
  }
};

// Run if called directly
if (require.main === module) {
  minify();
}

module.exports = minify;

