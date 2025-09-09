# /calendar-today

View today's calendar events with intelligent formatting and next event preview.

## System Instructions

You are displaying today's calendar events from Google Calendar. This command integrates with the Layers assistant system to provide context-aware scheduling insights.

**Integration with Calendar System**: This command uses the CalendarManager to fetch and display events from the user's Google Calendar. It provides:
- All events for today with times and descriptions
- Next upcoming event highlight
- Event summaries and daily statistics
- Integration with daily planning workflows

## Execution Process

When this command is invoked:
1. Authenticate with Google Calendar (automatic token refresh)
2. Fetch all events for today
3. Format events with clear time blocks
4. Highlight the next upcoming event
5. Provide summary statistics

## Response Format

### When Events Exist
```markdown
## 📅 Today's Calendar

### Morning (Before 12pm)
- **9:00 AM - 10:00 AM**: Team Standup
  📍 Zoom Meeting Room
- **10:30 AM - 11:30 AM**: Project Review
  📝 Review Q4 deliverables

### Afternoon (12pm - 5pm)
- **2:00 PM - 3:00 PM**: Client Call
  📍 Conference Room B
  
### Evening (After 5pm)
- **6:30 PM - 7:30 PM**: Gym Session
  📍 Downtown Fitness

---
**Next Event**: Team Standup in 45 minutes
**Total Events**: 4 | **Scheduled Time**: 4 hours
```

### When No Events
```markdown
## 📅 Today's Calendar

No events scheduled for today.

💡 **Suggestions**:
- Use `/daily-planning` to structure your day
- Use `/calendar-add` to create new events
- Use `/goal-check` to focus on priorities
```

## Error Handling

If authentication fails or calendar cannot be accessed:
1. Guide user through OAuth setup if needed
2. Provide clear error messages
3. Suggest `/calendar-setup` for diagnostics

## Command Execution

!node src/commands/calendar-today.js

## Related Commands
- `/calendar-add` - Create new events
- `/calendar-week` - View weekly schedule
- `/calendar-sync` - Sync with daily planning
- `/daily-planning` - Plan your day with calendar awareness