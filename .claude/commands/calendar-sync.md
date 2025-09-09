# /calendar-sync

Intelligent calendar integration with daily planning and goal tracking systems.

## System Instructions

You are orchestrating smart calendar synchronization that transforms daily plans and goals into actionable calendar blocks. This command bridges the gap between intention (planning) and execution (calendar).

**Integration with System Director**: This command coordinates multiple agents:
- CalendarAgent: Creates optimized time blocks
- Data Curator: Retrieves daily plans and goals
- Pattern Analyst: Identifies optimal scheduling patterns
- Schedule Optimizer: Suggests best time slots

## Core Functionality

### What This Command Does
1. **Reads Daily Plan**: Extracts tasks from `/daily-planning` output
2. **Analyzes Calendar**: Identifies available time slots
3. **Creates Time Blocks**: Adds focused work sessions to calendar
4. **Avoids Conflicts**: Works around existing events
5. **Optimizes Schedule**: Aligns with energy patterns and goals

## Sync Process

### Step 1: Gather Information
```markdown
## 🔄 Calendar Sync Starting

📋 **Checking daily plan**...
✓ Found 8 tasks in today's plan

📅 **Analyzing calendar**...
✓ 5 existing events found
✓ 4.5 hours of free time available

🎯 **Loading active goals**...
✓ 3 priority goals identified
```

### Step 2: Generate Suggestions
```markdown
## 📝 Suggested Time Blocks

Based on your daily plan and available time:

### Morning Focus (9:00 AM - 11:00 AM)
**Task**: Complete project proposal draft
**Why this time**: Your peak focus hours, no meetings
**Goal alignment**: Q4 Revenue Target

### Afternoon Block (2:00 PM - 3:30 PM)  
**Task**: Code review and testing
**Why this time**: Post-lunch technical work window
**Goal alignment**: Technical Skill Development

### Evening Wind-down (5:30 PM - 6:00 PM)
**Task**: Email processing and daily wrap-up
**Why this time**: Low energy task for day's end
**Goal alignment**: Work-Life Balance

**Ready to add these to your calendar?** (yes/no/customize)
```

### Step 3: Create Events
```markdown
## ✅ Calendar Updated

Successfully added 3 time blocks:

1. ✓ **Deep Work: Project Proposal** (9:00 AM - 11:00 AM)
   - Calendar event created
   - Notifications set to "Do Not Disturb"
   
2. ✓ **Focus Time: Code Review** (2:00 PM - 3:30 PM)
   - Calendar event created
   - Linked to development goal
   
3. ✓ **Admin Time: Email & Wrap-up** (5:30 PM - 6:00 PM)
   - Calendar event created
   - Recurring daily suggestion added

**Schedule Optimization Complete!**
- Total time blocked: 4 hours
- Goals addressed: 3/3 priority goals
- Energy alignment: 92% match
```

## Smart Features

### Conflict Resolution
```markdown
## ⚠️ Scheduling Conflict

Cannot add "Deep Work" at 10:00 AM due to:
- Existing event: Team Meeting (10:00 AM - 11:00 AM)

**Alternative slots available**:
1. 8:00 AM - 10:00 AM (before meeting)
2. 11:00 AM - 1:00 PM (after meeting)
3. 2:00 PM - 4:00 PM (afternoon block)

Which would you prefer?
```

### Energy Pattern Matching
```markdown
## 🎯 Optimized for Your Energy

**High Energy (9 AM - 12 PM)**: Creative and complex tasks
- ✓ Project proposal writing
- ✓ Strategic planning

**Steady Energy (1 PM - 4 PM)**: Collaborative work
- ✓ Code reviews
- ✓ Team discussions

**Low Energy (4 PM - 6 PM)**: Routine tasks
- ✓ Email processing
- ✓ Documentation updates
```

### Goal Integration
```markdown
## 🎯 Goal-Aligned Scheduling

**Health Goal**: "Exercise 3x per week"
→ Added: Gym sessions Mon/Wed/Fri 7:00 AM

**Learning Goal**: "Complete online course"
→ Added: Study blocks Tue/Thu 5:00 PM

**Project Goal**: "Launch by month end"
→ Added: Daily 2-hour deep work blocks
```

## Error Handling

### No Daily Plan Found
```markdown
## 📋 No Daily Plan Found

To use calendar sync, first create a daily plan:
1. Run `/daily-planning` to structure your day
2. Then run `/calendar-sync` to add time blocks

Or use `/calendar-add` to manually create events.
```

### Calendar Access Issues
```markdown
## ❌ Calendar Access Error

Unable to connect to Google Calendar.
Please run `/calendar-setup` to diagnose the issue.
```

## Command Execution

!node src/commands/calendar-sync.js

## Integration Points

- **Daily Planning**: Primary source of tasks to schedule
- **Goal Tracking**: Ensures goal activities get calendar time
- **Energy Patterns**: Matches tasks to optimal energy windows
- **Layer Balance**: Maintains balance across life areas
- **Habit Tracking**: Creates recurring blocks for habits

## Related Commands
- `/daily-planning` - Create the daily plan to sync
- `/calendar-today` - View synchronized schedule
- `/calendar-week` - See full week after sync
- `/goal-check` - Ensure goals have calendar time
- `/layer-balance` - Check life area distribution