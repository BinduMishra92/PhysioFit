#!/usr/bin/env node

/**
 * PhysioFit Setup Script
 * Automated setup for development environment
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🏥 PhysioFit Setup Script');
console.log('========================\n');

// Check if we're in the right directory
const packageJsonPath = path.join(process.cwd(), 'package.json');
if (!fs.existsSync(packageJsonPath)) {
  console.error('❌ package.json not found. Please run this script from the project root.');
  process.exit(1);
}

// Check Node.js version
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);
if (majorVersion < 16) {
  console.error('❌ Node.js 16 or higher is required. Current version:', nodeVersion);
  process.exit(1);
}

console.log('✅ Node.js version:', nodeVersion);

// Install dependencies
console.log('\n📦 Installing dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed successfully');
} catch (error) {
  console.error('❌ Failed to install dependencies:', error.message);
  process.exit(1);
}

// Create .env file if it doesn't exist
const envPath = path.join(process.cwd(), '.env');
const envExamplePath = path.join(process.cwd(), '.env.example');

if (!fs.existsSync(envPath) && fs.existsSync(envExamplePath)) {
  console.log('\n🔧 Creating .env file...');
  fs.copyFileSync(envExamplePath, envPath);
  console.log('✅ .env file created from .env.example');
  console.log('⚠️  Please update .env with your actual configuration values');
}

// Create necessary directories
const directories = [
  'src/assets/images',
  'src/assets/videos',
  'src/assets/animations',
  'src/assets/sounds',
  'android/app/src/main/res/xml',
  'ios/PhysioFit/Images.xcassets',
];

console.log('\n📁 Creating directories...');
directories.forEach(dir => {
  const fullPath = path.join(process.cwd(), dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`✅ Created directory: ${dir}`);
  }
});

// Create Android file provider paths
const filePathsXml = `<?xml version="1.0" encoding="utf-8"?>
<paths xmlns:android="http://schemas.android.com/apk/res/android">
    <external-files-path name="my_images" path="Pictures" />
    <external-files-path name="my_movies" path="Movies" />
</paths>`;

const filePathsPath = path.join(process.cwd(), 'android/app/src/main/res/xml/file_paths.xml');
if (!fs.existsSync(filePathsPath)) {
  fs.writeFileSync(filePathsPath, filePathsXml);
  console.log('✅ Created Android file provider paths');
}

// Check for required tools
console.log('\n🔍 Checking development tools...');

const tools = [
  { name: 'React Native CLI', command: 'npx react-native --version' },
  { name: 'Android SDK', command: 'adb version' },
];

tools.forEach(tool => {
  try {
    execSync(tool.command, { stdio: 'pipe' });
    console.log(`✅ ${tool.name} is available`);
  } catch (error) {
    console.log(`⚠️  ${tool.name} not found or not in PATH`);
  }
});

// Firebase setup check
console.log('\n🔥 Firebase Setup');
if (fs.existsSync(path.join(process.cwd(), 'firebase.json'))) {
  console.log('✅ Firebase configuration found');
  console.log('💡 Run "firebase login" and "firebase init" if not already done');
} else {
  console.log('⚠️  Firebase configuration not found');
}

// Metro bundler cache clear
console.log('\n🧹 Clearing Metro bundler cache...');
try {
  execSync('npx react-native start --reset-cache', { stdio: 'pipe', timeout: 5000 });
} catch (error) {
  // This is expected to timeout, we just want to clear the cache
}
console.log('✅ Metro cache cleared');

console.log('\n🎉 Setup completed successfully!');
console.log('\nNext steps:');
console.log('1. Update .env file with your Firebase and API keys');
console.log('2. Run "npm run android" or "npm run ios" to start the app');
console.log('3. Run "npm run start" to start the Metro bundler');
console.log('\nFor more information, check the README.md file.');
