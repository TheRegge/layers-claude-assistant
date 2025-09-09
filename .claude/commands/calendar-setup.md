# /calendar-setup

Google Calendar setup and diagnostics tool for the Layers assistant system.

## System Instructions

You are helping users configure and troubleshoot their Google Calendar integration. This command ensures the calendar system is properly authenticated and functioning.

**Purpose**: This is a diagnostic and setup tool that:
- Checks all prerequisites for calendar integration
- Guides through OAuth authentication
- Tests calendar connectivity
- Troubleshoots common issues
- Validates the integration is working

## Command Modes

### Interactive Mode (Default)
```
/calendar-setup
```
Provides menu-driven options for setup and testing.

### Specific Diagnostics
```
/calendar-setup --check     # Check all prerequisites
/calendar-setup --auth      # Test authentication
/calendar-setup --force-auth # Force new authentication
/calendar-setup --test      # Test calendar access
```

## Setup Process

### Initial Setup Flow
```markdown
## 🔧 Google Calendar Setup

Welcome! Let's set up your Google Calendar integration.

### Step 1: Prerequisites Check
✅ Node.js version: v18.2.0 (compatible)
✅ googleapis package: installed
❌ Google credentials: not found
❌ Authentication token: not set up

### Step 2: Google Cloud Setup Required

You need to set up Google Calendar API access:

1. **Go to Google Cloud Console**
   https://console.cloud.google.com

2. **Create or select a project**
   - Click "Select a project" → "New Project"
   - Name it (e.g., "Layers Assistant")
   
3. **Enable Google Calendar API**
   - Go to "APIs & Services" → "Library"
   - Search for "Google Calendar API"
   - Click "Enable"

4. **Create OAuth 2.0 Credentials**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth client ID"
   - Application type: "Desktop app"
   - Name: "Layers Assistant"
   - Download the credentials JSON

5. **Save credentials file as**:
   `/Users/[your-name]/Documents/layers-assistant/client_secret_[...].json`

Ready to continue? (yes/no)
```

### Authentication Flow
```markdown
## 🔐 Authenticating with Google Calendar

### Step 1: Generate Authorization URL
Click this link to authorize the application:

🔗 https://accounts.google.com/o/oauth2/v2/auth?access_type=offline&scope=...

### Step 2: Grant Permissions
1. Sign in with your Google account
2. Review the permissions (calendar access)
3. Click "Allow"

### Step 3: Copy Authorization Code
After authorizing, you'll be redirected to:
http://localhost/?code=4/0AY0e-g7N...&scope=...

Copy the code between "code=" and "&scope="

### Step 4: Paste Code Here
Enter the authorization code: [waiting for input]

✅ Authentication successful!
Token saved for future use.
```

## Diagnostic Output

### Full System Check
```markdown
## 📋 Calendar System Diagnostics

### Environment
✅ Node.js: v18.2.0 (required: v14+)
✅ Working directory: /Users/name/Documents/layers-assistant

### Dependencies
✅ googleapis: 128.0.0 installed
✅ All required packages found

### Google Calendar Configuration
✅ Credentials file: Found and valid
   Client ID: 779970905355-o2oq...
   Project: layers-ai-assistant-local
✅ Token file: Found and valid
   Expires: Dec 31, 2024 3:45 PM
   Status: Active

### API Connection Test
✅ Authentication: Working
✅ Calendar API: Accessible
✅ Test query: Successfully fetched events
   Found 3 events for today

### 🎉 All Systems Operational!

Your calendar integration is fully configured and working.
Try these commands:
- `/calendar-today` - View today's events
- `/calendar-add` - Create new events
- `/calendar-week` - See your week
```

### Common Issues

#### Missing Credentials
```markdown
## ❌ Credentials File Not Found

The Google Calendar credentials file is missing.

**Expected location**:
/Users/name/Documents/layers-assistant/client_secret_[...].json

**To fix**:
1. Download credentials from Google Cloud Console
2. Save to the exact path shown above
3. Run `/calendar-setup` again
```

#### Expired Token
```markdown
## ⚠️ Authentication Token Expired

Your access token has expired and needs refresh.

Running automatic refresh...
✅ Token refreshed successfully!

Calendar access restored. Try your command again.
```

#### API Not Enabled
```markdown
## ❌ Google Calendar API Not Enabled

The Google Calendar API is not enabled for your project.

**To fix**:
1. Go to https://console.cloud.google.com
2. Select your project
3. Navigate to "APIs & Services" → "Library"
4. Search for "Google Calendar API"
5. Click "Enable"
6. Wait 1-2 minutes for propagation
7. Run `/calendar-setup --auth` again
```

## Interactive Menu

```markdown
## 🚀 Calendar Setup Menu

What would you like to do?

1. **Run full diagnostic** - Check everything
2. **Test authentication** - Verify Google auth
3. **Force new login** - Re-authenticate
4. **Test calendar access** - Try API calls
5. **View configuration** - Show current setup
6. **Exit**

Choice (1-6): _
```

## Command Execution

!node src/commands/calendar-setup.js $ARGUMENTS

## Success Indicators

When fully configured, you should see:
- ✅ Credentials file exists and is valid
- ✅ Token file exists (created after first auth)
- ✅ Can fetch calendar events
- ✅ All calendar commands work

## Related Commands
- `/calendar-today` - Start using the calendar
- `/calendar-add` - Create your first event
- `/calendar-week` - View your schedule
- `/calendar-sync` - Integrate with planning