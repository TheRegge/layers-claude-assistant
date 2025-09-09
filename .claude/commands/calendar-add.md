# /calendar-add

Create calendar events using natural language parsing.

## System Instructions

You are creating calendar events using natural language input. This command intelligently parses time expressions and creates events in Google Calendar.

**Integration with Calendar System**: Uses CalendarManager and CalendarUtils for:
- Natural language time parsing ("tomorrow 2pm", "next Monday 9am")
- Smart duration defaults (1 hour if not specified)
- Interactive prompts for missing information
- Conflict detection with existing events
- Timezone-aware scheduling

## Usage Patterns

### Quick Event Creation
```
/calendar-add Team meeting tomorrow 2pm for 1 hour
/calendar-add Dentist appointment Friday 10:30am
/calendar-add Lunch with Sarah today 12pm at Pizza Place
```

### Interactive Mode
```
/calendar-add
```
Will prompt for:
- Event title
- Date and time
- Duration
- Location (optional)
- Description (optional)

## Natural Language Support

### Time Expressions
- **Relative days**: today, tomorrow, Monday, next Friday
- **Times**: 2pm, 14:00, 2:30pm, noon, midnight
- **Durations**: for 1 hour, for 30 minutes, for 2h

### Location Parsing
- Automatically detects "at [location]" patterns
- Supports virtual locations: "via Zoom", "on Teams"

## Response Format

### Success Response
```markdown
## ✅ Event Created

**📅 Event**: Team Meeting
**⏰ Time**: Tomorrow (Oct 15) 2:00 PM - 3:00 PM
**📍 Location**: Conference Room A
**📝 Description**: Weekly team sync

Event has been added to your Google Calendar.

💡 **Next Steps**:
- View with `/calendar-today` or `/calendar-week`
- Add more events or use `/calendar-sync` to integrate with planning
```

### Conflict Detection
```markdown
## ⚠️ Time Conflict Detected

The requested time conflicts with:
- **2:00 PM - 3:30 PM**: Client Presentation

**Options**:
1. Choose a different time
2. Override and create anyway
3. Cancel

What would you like to do?
```

### Interactive Prompts
```markdown
## 🗓️ Creating New Event

I'll help you create a calendar event. Let me gather some details:

📝 **Event title**: [waiting for input]
⏰ **When**: [e.g., "tomorrow 2pm", "Monday 10am"]
⏱️ **Duration**: [e.g., "1 hour", "30 minutes"]
📍 **Location** (optional): [physical address or virtual link]
💭 **Description** (optional): [any additional notes]
```

## Error Handling

### Invalid Time Format
```markdown
## ❌ Could not parse time

"next month sometime" is too vague.

**Examples of valid formats**:
- tomorrow 2pm
- Monday 9:30am
- December 25 at 3pm
- next Friday 10am

Please try again with a more specific time.
```

### Authentication Required
```markdown
## 🔐 Authentication Required

Google Calendar access needs to be set up first.

Run `/calendar-setup` to complete the authentication process.
```

## Command Execution

### Natural Language Processing
First, parse the user's natural language input into structured event data:

```
Input: "$ARGUMENTS"
Current Date: $(date +%Y-%m-%d)
Current Time: $(date +%H:%M)
Time Zone: $(date +%Z)
```

**Parse the following information from the input:**
1. **Event Title**: Extract the main subject/activity
2. **Date**: Convert relative dates (today, tomorrow, Monday, etc.) to YYYY-MM-DD format
3. **Start Time**: Convert time expressions (2pm, 14:00, etc.) to HH:MM format
4. **Duration**: Extract duration (30 minutes, 1 hour, etc.) or default to 60 minutes
5. **Location**: Extract location after "at" (excluding times like "at 2pm")
6. **Description**: Extract description after "about" or "regarding"

**Output the parsed data as JSON:**
```json
{
  "title": "extracted title",
  "date": "YYYY-MM-DD",
  "startTime": "HH:MM", 
  "duration": 60,
  "location": "extracted location or empty string",
  "description": "extracted description or empty string"
}
```

Then execute: !node src/commands/calendar-add.js --parsed '{JSON_DATA}'

## Integration Points

- **Daily Planning**: Events created here appear in `/daily-planning`
- **Goal Tracking**: Can create recurring events for goal activities
- **Calendar Sync**: New events considered in `/calendar-sync` scheduling
- **Time Blocking**: Supports focus time and deep work blocks

## Related Commands
- `/calendar-today` - View today's events
- `/calendar-week` - View weekly schedule
- `/calendar-sync` - Sync with daily planning
- `/calendar-setup` - Configure Google Calendar access