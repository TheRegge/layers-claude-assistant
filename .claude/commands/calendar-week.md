# /calendar-week

Display comprehensive weekly calendar view with daily breakdowns and statistics.

## System Instructions

You are providing a weekly calendar overview that helps users understand their time allocation and identify scheduling patterns. This command integrates with the Layers system to provide insights aligned with goals and life layers.

**Integration with Calendar System**: Uses CalendarManager to:
- Fetch full week of events (Sunday to Saturday)
- Group events by day with clear formatting
- Calculate time statistics and patterns
- Identify scheduling conflicts and gaps
- Highlight busiest days and time allocation

## Response Format

### Weekly Overview
```markdown
## 📅 Week of October 14-20, 2024

### 📊 Week at a Glance
- **Total Events**: 23
- **Scheduled Time**: 28.5 hours
- **Busiest Day**: Tuesday (6 events, 7 hours)
- **Free Days**: Saturday, Sunday
- **Focus Time Blocks**: 3

---

### Monday, October 14
**3 events | 4.5 hours scheduled**

🌅 **Morning**
- 9:00 AM - 10:00 AM: Team Standup
- 10:30 AM - 12:00 PM: Deep Work Block
  
🌞 **Afternoon**  
- 2:00 PM - 3:30 PM: Project Review
  📍 Conference Room B
  📝 Q4 planning discussion

---

### Tuesday, October 15
**6 events | 7 hours scheduled** ⚠️ Heavy day

🌅 **Morning**
- 8:30 AM - 9:30 AM: Gym Session
- 10:00 AM - 11:00 AM: 1:1 with Manager
- 11:00 AM - 12:00 PM: Client Call

🌞 **Afternoon**
- 1:00 PM - 2:30 PM: Workshop: Product Strategy
- 3:00 PM - 4:00 PM: Design Review
- 4:30 PM - 5:30 PM: Team Retrospective

---

### Wednesday, October 16
**2 events | 3 hours scheduled**

🌅 **Morning**
- 9:00 AM - 10:00 AM: Team Standup
  
🌞 **Afternoon**
- 2:00 PM - 4:00 PM: Focus Time - Feature Development
  🚫 Do not disturb

[Additional days continue...]

---

### 📈 Weekly Analysis

**Time by Category**:
- Work Meetings: 18 hours (63%)
- Focus/Deep Work: 6 hours (21%)
- Personal/Health: 3 hours (11%)
- Learning/Development: 1.5 hours (5%)

**Observations**:
- Tuesday is overloaded - consider rescheduling
- Limited focus time - only 21% of scheduled time
- No time blocked for goals from `/goal-check`
- Gap on Wednesday afternoon for deep work

**Recommendations**:
- Block 2-hour focus sessions on light days
- Move non-critical Tuesday meetings
- Add recurring blocks for priority goals
- Protect morning hours for deep work
```

### Empty Week Response
```markdown
## 📅 Week of October 14-20, 2024

No events scheduled for this week.

### 🎯 Opportunity for Planning

An empty calendar is a perfect canvas for intentional scheduling:

1. **Use `/daily-planning`** to structure each day
2. **Use `/calendar-sync`** to add goal-focused time blocks
3. **Use `/calendar-add`** to schedule important activities
4. **Review `/goal-check`** to prioritize what matters

**Suggested Time Blocks**:
- Morning deep work sessions (9-11 AM)
- Afternoon collaboration time (2-4 PM)
- Personal development (5-6 PM)
- Health & wellness blocks
```

## Integration Analysis

The command provides insights connecting to:
- **Goal Tracking**: Shows if goal-related activities are scheduled
- **Energy Patterns**: Identifies if meetings align with peak energy
- **Life Layers**: Analyzes balance across different life areas
- **Daily Planning**: Highlights days needing better structure

## Statistics and Patterns

### Calculated Metrics
- Total events and hours per day
- Category breakdown (work, personal, health, etc.)
- Meeting density and focus time ratio
- Cross-layer time allocation
- Week-over-week comparisons (if historical data exists)

### Pattern Detection
- Overloaded days (>6 hours of meetings)
- Back-to-back meeting chains
- Insufficient break time
- Missing recurring activities
- Unbalanced life layer distribution

## Command Execution

!node src/commands/calendar-week.js

## Related Commands
- `/calendar-today` - Focus on today's schedule
- `/calendar-add` - Add events to the week
- `/calendar-sync` - Optimize schedule with goals
- `/layer-balance` - Analyze life area distribution
- `/daily-planning` - Plan specific days in detail