/**
 * NovaCSS Documentation Builder
 * Generates documentation from markdown files
 */

const fs = require('fs');
const path = require('path');
const markdownIt = require('markdown-it');
const hljs = require('highlight.js');

const buildDocs = () => {
  try {
    console.log('📚 Building documentation...');
    
    const docsDir = './docs';
    const outputDir = './build/docs';
    
    // Create output directory
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    // Configure markdown parser
    const md = markdownIt({
      html: true,
      linkify: true,
      typographer: true,
      highlight: function (str, lang) {
        if (lang && hljs.getLanguage(lang)) {
          try {
            return hljs.highlight(str, { language: lang }).value;
          } catch (err) {
            console.warn('Highlighting error:', err);
          }
        }
        return '';
      }
    });
    
    // Read markdown files
    const markdownFiles = [
      'getting-started.md',
      'utilities.md',
      'components.md',
      'theming.md'
    ];
    
    markdownFiles.forEach(file => {
      const inputPath = path.join(docsDir, file);
      const outputPath = path.join(outputDir, file.replace('.md', '.html'));
      
      if (fs.existsSync(inputPath)) {
        const markdown = fs.readFileSync(inputPath, 'utf8');
        const html = md.render(markdown);
        
        // Wrap in HTML template
        const fullHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NovaCSS Documentation - ${file.replace('.md', '').replace('-', ' ').toUpperCase()}</title>
    <link rel="stylesheet" href="../nova.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.8.0/styles/github.min.css">
    <style>
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            line-height: 1.6;
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
        }
        .nav {
            background: var(--nv-color-surface);
            border: 1px solid var(--nv-color-border);
            border-radius: var(--nv-radius-md);
            padding: 1rem;
            margin-bottom: 2rem;
        }
        .nav a {
            color: var(--nv-color-primary);
            text-decoration: none;
            margin-right: 1rem;
        }
        .nav a:hover {
            text-decoration: underline;
        }
        h1, h2, h3, h4, h5, h6 {
            color: var(--nv-color-text);
            margin-top: 2rem;
            margin-bottom: 1rem;
        }
        h1 {
            border-bottom: 2px solid var(--nv-color-primary);
            padding-bottom: 0.5rem;
        }
        code {
            background: var(--nv-color-surface);
            padding: 0.2rem 0.4rem;
            border-radius: var(--nv-radius-sm);
            font-family: 'Monaco', 'Consolas', monospace;
        }
        pre {
            background: var(--nv-color-surface);
            border: 1px solid var(--nv-color-border);
            border-radius: var(--nv-radius-md);
            padding: 1rem;
            overflow-x: auto;
        }
        pre code {
            background: none;
            padding: 0;
        }
        blockquote {
            border-left: 4px solid var(--nv-color-primary);
            padding-left: 1rem;
            margin: 1rem 0;
            color: var(--nv-color-text-muted);
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 1rem 0;
        }
        th, td {
            border: 1px solid var(--nv-color-border);
            padding: 0.5rem;
            text-align: left;
        }
        th {
            background: var(--nv-color-surface);
            font-weight: 600;
        }
        .theme-switcher {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 1000;
        }
        .theme-switcher button {
            background: var(--nv-color-surface);
            border: 1px solid var(--nv-color-border);
            border-radius: var(--nv-radius-md);
            padding: 0.5rem 1rem;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .theme-switcher button:hover {
            background: var(--nv-color-primary);
            color: white;
        }
    </style>
</head>
<body>
    <div class="theme-switcher">
        <button onclick="switchTheme()">🌙 Dark Mode</button>
    </div>
    
    <nav class="nav">
        <a href="index.html">Home</a>
        <a href="getting-started.html">Getting Started</a>
        <a href="utilities.html">Utilities</a>
        <a href="components.html">Components</a>
        <a href="theming.html">Theming</a>
    </nav>
    
    ${html}
    
    <script>
        function switchTheme() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('nova-theme', newTheme);
            
            const button = document.querySelector('.theme-switcher button');
            button.textContent = newTheme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
        }
        
        // Load saved theme
        const savedTheme = localStorage.getItem('nova-theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        const button = document.querySelector('.theme-switcher button');
        button.textContent = savedTheme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
    </script>
</body>
</html>`;
        
        fs.writeFileSync(outputPath, fullHtml);
        console.log(`✅ Generated: ${outputPath}`);
      }
    });
    
    // Copy static files
    const staticFiles = ['index.html'];
    staticFiles.forEach(file => {
      const inputPath = path.join(docsDir, file);
      const outputPath = path.join(outputDir, file);
      
      if (fs.existsSync(inputPath)) {
        fs.copyFileSync(inputPath, outputPath);
        console.log(`✅ Copied: ${outputPath}`);
      }
    });
    
    console.log('✅ Documentation build completed!');
    
  } catch (error) {
    console.error('❌ Documentation build failed:', error.message);
    process.exit(1);
  }
};

// Run if called directly
if (require.main === module) {
  buildDocs();
}

module.exports = buildDocs;

