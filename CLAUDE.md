# Claude Code Configuration for Layers Assistant

## Slash Commands

**Note:** All slash commands below are native Claude Code commands that can be invoked directly in the interface. They automatically execute the underlying Node.js scripts and integrate with the Layers assistant system.

### Calendar Commands (Native Slash Commands)

#### /calendar-setup
**Description:** Google Calendar setup and diagnostics tool
**Usage:** 
- `/calendar-setup` (interactive mode)
- `/calendar-setup --check` (check prerequisites)
- `/calendar-setup --auth` (test authentication)
**Features:**
- Interactive setup wizard
- Prerequisite checking
- OAuth authentication flow
- Connection diagnostics
- Troubleshooting guide

#### /calendar-today
**Description:** View today's calendar events with intelligent formatting and next event preview
**Usage:** `/calendar-today`
**Features:**
- Shows all events for today
- Formats times and descriptions clearly
- Highlights next upcoming event
- Provides event summaries and statistics

#### /calendar-add
**Description:** Create calendar events using natural language parsing
**Usage:** 
- `/calendar-add Team meeting tomorrow 2pm for 1 hour`
- `/calendar-add Dentist appointment Friday 10:30am`
- `/calendar-add Lunch with Sarah today 12pm at Pizza Place`
- `/calendar-add` (interactive mode)
**Features:**
- Natural language time parsing
- Interactive prompts for missing details
- Support for location, description, and duration
- Smart timezone handling

#### /calendar-week
**Description:** Display comprehensive weekly calendar view with daily breakdowns
**Usage:** `/calendar-week`
**Features:**
- Groups events by day with clear formatting
- Shows weekly statistics and summaries
- Highlights current day
- Identifies busiest day and time allocation
- Calculates total scheduled time

#### /calendar-sync
**Description:** Intelligent calendar integration with daily planning and goal tracking
**Usage:** `/calendar-sync`
**Features:**
- Extracts tasks from daily plans (`/daily-planning`)
- Creates time blocks for focused work
- Avoids conflicts with existing calendar events
- Integrates with goal tracking system
- Suggests optimal scheduling based on availability

### Core Life Management Commands

#### /profile-setup
**Description:** Build or update your profile through guided conversation
**Usage:** `/profile-setup`

#### /daily-planning
**Description:** Create an optimized schedule for today based on energy patterns and priorities
**Usage:** `/daily-planning`

#### /goal-check
**Description:** Review progress on all active goals with honest assessment
**Usage:** `/goal-check`

#### /layer-balance
**Description:** Analyze time distribution across life areas and rebalance
**Usage:** `/layer-balance`

#### /accountability-check
**Description:** Have a coaching conversation about commitments and patterns
**Usage:** `/accountability-check`

#### /brain-dump
**Description:** Process scattered thoughts into organized, actionable items
**Usage:** `/brain-dump`

#### /life-check
**Description:** Ask open-ended questions about your life and get thoughtful insights
**Usage:** `/life-check`

### Document Creation Commands

#### /document-request
**Description:** Create polished, actionable documents from raw insights or planning needs
**Usage:** `/document-request`

#### /format-output
**Description:** Polish and optimize existing content for better readability and actionability
**Usage:** `/format-output`

#### /template-library
**Description:** Browse, customize, and manage document templates
**Usage:** `/template-library`

## System Requirements

### Dependencies
- Node.js (v14 or higher)
- googleapis package (`npm install googleapis`)

### Google Calendar API Setup
1. Google Cloud Console project created
2. Google Calendar API enabled
3. OAuth 2.0 credentials configured (desktop application)
4. Credential file: `client_secret_779970905355-o2oqaai43225df62t3u96a0ucp55ttg2.apps.googleusercontent.com.json`

### Authentication Flow
- First run of any calendar command will trigger OAuth setup
- Authorization URL will be displayed for user consent
- Token stored locally for future use (`token.json`)
- Automatic token refresh when expired

## File Structure

```
src/
├── calendar/
│   ├── CalendarManager.js          # Core Google Calendar integration
│   └── calendar-utils.js           # Natural language parsing & utilities
└── commands/
    ├── calendar-today.js           # Today's events command
    ├── calendar-add.js             # Create events command
    ├── calendar-week.js            # Weekly view command
    ├── calendar-sync.js            # Smart scheduling command
    └── calendar-setup.js            # Setup and diagnostics tool
```

## Integration Notes

The calendar system integrates seamlessly with the existing Layers architecture:
- **Data Integration:** Connects with `data/goal-tracking.json` and daily plans
- **Profile Integration:** Uses timezone from `profile/personal-info.md`
- **Workflow Integration:** Enhances daily planning and goal tracking workflows
- **Multi-Agent Coordination:** Designed to work with the System Director pattern

## Error Handling

All calendar commands include comprehensive error handling for:
- Authentication failures (guides user through OAuth setup)
- Missing credential files
- API rate limiting and network issues
- Invalid time formats (provides helpful examples)
- Calendar conflicts and scheduling issues

## Privacy & Security

- OAuth tokens stored locally only
- No calendar data transmitted to external services
- Respects Google Calendar API rate limits
- Follows OAuth 2.0 security best practices