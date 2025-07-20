#!/usr/bin/env node

/**
 * Hyper Starter Template Setup Script
 * 
 * This script helps new users set up their project after cloning the template.
 * Run with: node template-setup.js
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Welcome to Hyper Starter Template Setup!\n');

// Check if this is a fresh template installation
const isTemplate = fs.existsSync('.template') || process.argv.includes('--template');

if (!isTemplate) {
  console.log('ℹ️  This appears to be an existing project. Setup script will only update configurations.\n');
}

// Helper functions
function updateFile(filePath, updater) {
  try {
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      const newContent = updater(content);
      fs.writeFileSync(filePath, newContent);
      console.log(`✅ Updated ${filePath}`);
    }
  } catch (error) {
    console.error(`❌ Error updating ${filePath}:`, error.message);
  }
}

function promptUser(question, defaultValue = '') {
  const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise((resolve) => {
    readline.question(`${question} ${defaultValue ? `(${defaultValue})` : ''}: `, (answer) => {
      readline.close();
      resolve(answer.trim() || defaultValue);
    });
  });
}

async function main() {
  try {
    // 1. Project Information
    console.log('📝 Let\'s set up your project information:\n');
    
    const projectName = await promptUser('Project name', 'my-hyper-app');
    const description = await promptUser('Project description', 'A HYPER-powered AI application');
    const author = await promptUser('Author name', '');
    const repository = await promptUser('Repository URL', '');

    // 2. Update package.json
    updateFile('package.json', (content) => {
      const pkg = JSON.parse(content);
      pkg.name = projectName;
      pkg.description = description;
      if (author) pkg.author = author;
      if (repository) pkg.repository = { type: 'git', url: repository };
      pkg.version = '1.0.0';
      return JSON.stringify(pkg, null, 2);
    });

    // 3. Update README.md
    updateFile('README.md', (content) => {
      return content
        .replace(/# 🚀 Hyper Starter Template \(No AI\)/g, `# ${projectName}`)
        .replace(/A production-ready app starter template/g, description)
        .replace(/https:\/\/yourapp\.com/g, repository || 'https://yourapp.com');
    });

    // 4. Update branding.json
    updateFile('src/config/branding.json', (content) => {
      const branding = JSON.parse(content);
      branding.app.name = projectName;
      branding.app.subtitle = description;
      return JSON.stringify(branding, null, 2);
    });

    // 5. Update index.html
    updateFile('index.html', (content) => {
      return content
        .replace(/<title>Loading\.\.\.<\/title>/g, `<title>${projectName}</title>`)
        .replace(/content="Loading\.\.\."/g, `content="${description}"`);
    });

    // 6. Update manifest.json
    updateFile('public/manifest.json', (content) => {
      const manifest = JSON.parse(content);
      manifest.name = projectName;
      manifest.short_name = projectName;
      manifest.description = description;
      return JSON.stringify(manifest, null, 2);
    });

    // 7. Environment setup
    console.log('\n🔧 Setting up environment variables...\n');
    
    if (!fs.existsSync('.env')) {
      const appId = await promptUser('HYPER App ID', 'your_app_id_here');
      const supabaseUrl = await promptUser('Supabase URL', 'your_supabase_url');
      const supabaseKey = await promptUser('Supabase Anon Key', 'your_supabase_anon_key');

      const envContent = `VITE_APP_ID=${appId}
VITE_SUPABASE_URL=${supabaseUrl}
VITE_SUPABASE_ANON_KEY=${supabaseKey}
`;
      fs.writeFileSync('.env', envContent);
      console.log('✅ Created .env file');
    } else {
      console.log('ℹ️  .env file already exists, skipping...');
    }

    // 8. Install dependencies
    console.log('\n📦 Installing dependencies...\n');
    try {
      execSync('npm install', { stdio: 'inherit' });
      console.log('✅ Dependencies installed successfully');
    } catch (error) {
      console.error('❌ Error installing dependencies:', error.message);
    }

    // 9. Clean up template files
    if (isTemplate) {
      try {
        // Remove template-specific files
        const filesToRemove = [
          '.template',
          'template-setup.js'
        ];
        
        filesToRemove.forEach(file => {
          if (fs.existsSync(file)) {
            fs.unlinkSync(file);
            console.log(`🗑️  Removed ${file}`);
          }
        });
      } catch (error) {
        console.log('⚠️  Could not remove template files automatically');
      }
    }

    // 10. Git initialization
    if (!fs.existsSync('.git')) {
      const initGit = await promptUser('Initialize Git repository? (y/n)', 'y');
      if (initGit.toLowerCase() === 'y') {
        try {
          execSync('git init', { stdio: 'inherit' });
          execSync('git add .', { stdio: 'inherit' });
          execSync('git commit -m "Initial commit from Hyper Starter Template"', { stdio: 'inherit' });
          console.log('✅ Git repository initialized');
        } catch (error) {
          console.error('❌ Error initializing Git:', error.message);
        }
      }
    }

    // 11. Final instructions
    console.log('\n🎉 Setup complete! Here\'s what to do next:\n');
    console.log('1. Configure your Supabase database:');
    console.log('   - Run the migrations in supabase/migrations/');
    console.log('   - Update your .env with correct Supabase credentials\n');
    console.log('2. Customize your branding:');
    console.log('   - Edit src/config/branding.json');
    console.log('   - Replace app icons in public/hyper_assets/\n');
    console.log('3. Start development:');
    console.log('   npm run dev\n');
    console.log('4. Test with dev mode:');
    console.log('   http://localhost:5173/?dev=true\n');
    console.log('📖 For more information, check the README.md file.');
    console.log('🚀 Happy coding!');

  } catch (error) {
    console.error('❌ Setup failed:', error.message);
    process.exit(1);
  }
}

main();