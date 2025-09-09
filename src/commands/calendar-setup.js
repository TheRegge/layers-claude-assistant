const CalendarManager = require('../calendar/CalendarManager');
const fs = require('fs').promises;
const path = require('path');
const readline = require('readline');

async function checkPrerequisites() {
  console.log('\n📋 Checking prerequisites...\n');
  const checks = {
    nodeVersion: false,
    npmPackages: false,
    credentialsFile: false,
    tokenFile: false,
    directories: false
  };

  // Check Node version
  const nodeVersion = process.version;
  console.log(`🔧 Node.js version: ${nodeVersion}`);
  const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);
  if (majorVersion >= 14) {
    console.log('   ✅ Node version is compatible');
    checks.nodeVersion = true;
  } else {
    console.log('   ⚠️  Node version should be 14 or higher');
  }

  // Check required npm packages
  console.log('\n📦 Checking npm packages...');
  try {
    require('googleapis');
    console.log('   ✅ googleapis package is installed');
    checks.npmPackages = true;
  } catch (error) {
    console.log('   ❌ googleapis package not found');
    console.log('   💡 Run: npm install googleapis');
  }

  // Check credentials file
  const credentialsPath = path.join(__dirname, '../../client_secret_779970905355-o2oqaai43225df62t3u96a0ucp55ttg2.apps.googleusercontent.com.json');
  console.log('\n🔑 Checking Google Calendar credentials...');
  console.log(`   📁 Looking at: ${credentialsPath}`);
  
  try {
    const stats = await fs.stat(credentialsPath);
    const content = await fs.readFile(credentialsPath, 'utf8');
    const credentials = JSON.parse(content);
    
    if (credentials.installed && credentials.installed.client_id) {
      console.log('   ✅ Credentials file found and valid');
      console.log(`   📱 Client ID: ${credentials.installed.client_id.substring(0, 30)}...`);
      checks.credentialsFile = true;
    } else {
      console.log('   ⚠️  Credentials file exists but seems invalid');
    }
  } catch (error) {
    console.log('   ❌ Credentials file not found or invalid');
    console.log('   💡 Download credentials from Google Cloud Console');
    console.log('      1. Go to https://console.cloud.google.com');
    console.log('      2. Enable Google Calendar API');
    console.log('      3. Create OAuth 2.0 credentials (Desktop type)');
    console.log('      4. Download and save as:');
    console.log(`         ${credentialsPath}`);
  }

  // Check token file
  const tokenPath = path.join(__dirname, '../../token.json');
  console.log('\n🎫 Checking saved token...');
  console.log(`   📁 Looking at: ${tokenPath}`);
  
  try {
    const tokenContent = await fs.readFile(tokenPath, 'utf8');
    const token = JSON.parse(tokenContent);
    
    if (token.access_token) {
      console.log('   ✅ Token file found');
      console.log('   ℹ️  Token expires at:', new Date(token.expiry_date).toLocaleString());
      checks.tokenFile = true;
    }
  } catch (error) {
    console.log('   ℹ️  No saved token found (will need to authenticate)');
  }

  // Check directories
  console.log('\n📂 Checking directory structure...');
  const dirs = [
    path.join(__dirname, '../../data'),
    path.join(__dirname, '../../daily'),
    path.join(__dirname, '../../profile')
  ];
  
  checks.directories = true;
  for (const dir of dirs) {
    try {
      await fs.stat(dir);
      console.log(`   ✅ ${path.basename(dir)}/ exists`);
    } catch (error) {
      console.log(`   ⚠️  ${path.basename(dir)}/ not found`);
      checks.directories = false;
    }
  }

  return checks;
}

async function testAuthentication(forceNew = false) {
  console.log('\n🔐 Testing Google Calendar authentication...\n');
  
  const calendar = new CalendarManager();
  
  if (forceNew) {
    console.log('🔄 Forcing new authentication (removing old token)...');
    const tokenPath = path.join(__dirname, '../../token.json');
    try {
      await fs.unlink(tokenPath);
      console.log('   ✅ Old token removed');
    } catch (error) {
      console.log('   ℹ️  No existing token to remove');
    }
  }

  try {
    await calendar.authenticate();
    console.log('\n✅ Authentication successful!');
    return true;
  } catch (error) {
    console.error('\n❌ Authentication failed:', error.message);
    return false;
  }
}

async function testCalendarAccess() {
  console.log('\n📅 Testing calendar access...\n');
  
  const calendar = new CalendarManager();
  
  try {
    await calendar.authenticate();
    
    // Try to fetch today's events
    console.log('📋 Fetching today\'s events...');
    const events = await calendar.getTodaysEvents();
    
    console.log(`\n✅ Successfully connected to Google Calendar!`);
    console.log(`   Found ${events.length} event(s) for today`);
    
    if (events.length > 0) {
      console.log('\n   First event:');
      const firstEvent = calendar.formatEventForDisplay(events[0]);
      console.log(`   - ${firstEvent.title}`);
      console.log(`   - ${firstEvent.time}`);
    }
    
    return true;
  } catch (error) {
    console.error('\n❌ Calendar access failed:', error.message);
    return false;
  }
}

async function interactiveSetup() {
  console.log('\n🚀 Starting interactive setup...\n');
  
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const question = (prompt) => new Promise(resolve => rl.question(prompt, resolve));

  try {
    const choice = await question('What would you like to do?\n' +
      '1. Run full diagnostic\n' +
      '2. Test authentication only\n' +
      '3. Force new authentication (clear token)\n' +
      '4. Test calendar access\n' +
      '5. Exit\n' +
      'Choice (1-5): ');

    switch (choice.trim()) {
      case '1':
        const checks = await checkPrerequisites();
        const allGood = Object.values(checks).every(v => v);
        
        if (allGood) {
          console.log('\n✅ All prerequisites met!');
          await testCalendarAccess();
        } else {
          console.log('\n⚠️  Some prerequisites are missing. Fix them before continuing.');
        }
        break;
        
      case '2':
        await testAuthentication();
        break;
        
      case '3':
        await testAuthentication(true);
        break;
        
      case '4':
        await testCalendarAccess();
        break;
        
      case '5':
        console.log('👋 Goodbye!');
        break;
        
      default:
        console.log('Invalid choice');
    }
  } finally {
    rl.close();
  }
}

async function calendarSetup(args = []) {
  console.log('🔧 Google Calendar Setup & Diagnostics Tool');
  console.log('==========================================');
  
  if (args.includes('--check')) {
    await checkPrerequisites();
  } else if (args.includes('--auth')) {
    await testAuthentication();
  } else if (args.includes('--force-auth')) {
    await testAuthentication(true);
  } else if (args.includes('--test')) {
    await testCalendarAccess();
  } else if (args.includes('--help')) {
    console.log('\nUsage: node calendar-setup.js [options]');
    console.log('\nOptions:');
    console.log('  --check       Check all prerequisites');
    console.log('  --auth        Test authentication');
    console.log('  --force-auth  Force new authentication');
    console.log('  --test        Test calendar access');
    console.log('  --help        Show this help');
    console.log('\nNo options: Interactive mode');
  } else {
    await interactiveSetup();
  }
}

module.exports = calendarSetup;

// Execute if run directly
if (require.main === module) {
  const path = require('path');
  const commandName = path.basename(__filename, '.js');
  console.log(`🚀 Starting ${commandName} command...\n`);
  
  calendarSetup(process.argv.slice(2))
    .then(() => {
      console.log(`\n✅ ${commandName} completed`);
      process.exit(0);
    })
    .catch(error => {
      console.error(`\n❌ ${commandName} failed:`, error.message);
      console.error('Stack trace:', error.stack);
      process.exit(1);
    });
}