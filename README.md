# Layers - Personal Life Coaching Assistant

A comprehensive life management system that helps you balance multiple life layers while maintaining realistic expectations and sustainable progress.

## Quick Start

1. **Set up your profile**: Use `/profile-setup` for guided setup
2. **Run your first daily plan**: Use `/daily-planning`
3. **Check your goals**: Use `/goal-check`
4. **Get accountability**: Use `/accountability-check`
5. **Ask life questions**: Use `/life-check` for open-ended reflection

## Available Commands

### Core Commands

- **`/profile-setup`** - Build or update your profile through guided conversation
- **`/daily-planning`** - Create an optimized schedule for today based on energy patterns and priorities
- **`/goal-check`** - Review progress on all active goals with honest assessment
- **`/layer-balance`** - Analyze time distribution across life areas and rebalance
- **`/accountability-check`** - Have a coaching conversation about commitments and patterns
- **`/brain-dump`** - Process scattered thoughts into organized, actionable items
- **`/life-check`** - Ask open-ended questions about your life and get thoughtful insights

### Document Creation Commands

- **`/document-request`** - Create polished, actionable documents from raw insights or planning needs
- **`/format-output`** - Polish and optimize existing content for better readability and actionability
- **`/template-library`** - Browse, customize, and manage document templates

### Calendar Commands

- **`/calendar-setup`** - Configure and diagnose Google Calendar integration (run this first!)
- **`/calendar-today`** - View today's calendar events with intelligent formatting and next event preview
- **`/calendar-add`** - Create calendar events using Claude's natural language understanding (e.g., "Team meeting tomorrow 2pm for 1 hour")
- **`/calendar-week`** - Display comprehensive weekly calendar view with daily breakdowns and statistics
- **`/calendar-sync`** - Intelligent calendar integration with daily planning and goal tracking systems

## Life Layers

The system organizes your life into five interconnected layers:

- 💼 **Work** - Primary job and professional responsibilities
- 💪 **Health** - Physical, mental, and emotional wellbeing
- 👤 **Personal** - Relationships, hobbies, and self-care
- 💡 **Freelance** - Side projects and creative pursuits
- 💰 **Financial** - Money management and financial goals

## System Architecture

The Layers system uses an intelligent agent architecture coordinated by a **System Director** that orchestrates specialized agents for each task. This ensures consistent data flow, proper agent utilization, and maintains system integrity.

### Agent Network
- **System Director** - Central orchestrator for all multi-agent operations
- **Data Curator** - Manages all data persistence and retrieval  
- **Pattern Analyst** - Analyzes patterns and generates insights
- **Integration Bridge** - Handles external system connections
- **Calendar Agent** - Manages Google Calendar integration and smart scheduling
- **Habit Tracker** - Focuses on habit formation and tracking
- **Introspective Intelligence** - Synthesizes insights for open-ended questions
- **Document Specialist** - Transforms insights into polished, actionable documents
- **Profiler** - Builds and maintains your personal profile
- **Schedule Optimizer** - Creates realistic, energy-aligned schedules
- **Goal Tracker** - Monitors progress and suggests interventions
- **Life Coach** - Provides deeper coaching and accountability

## Profile Setup

The `/profile/` directory contains these essential files:

### Required Files

1. **goals.md** - Your current goals across all life layers
   ```markdown
   ## Work Goals
   - Complete project X by [date]
   
   ## Health Goals
   - Exercise 3x per week
   
   [etc.]
   ```

2. **energy-patterns.md** - When you work best
   ```markdown
   ## Peak Hours
   - Morning: 9-11am (deep work)
   - Afternoon: 2-4pm (collaborative work)
   
   ## Low Energy
   - Post-lunch: 1-2pm
   - Evening: After 7pm
   ```

3. **values.md** - What matters most to you
4. **work-style.md** - How you prefer to work
5. **life-layers.md** - Your personal definition of each layer
6. **energy-patterns.md** - When you work best
7. **personal-info.md** - Basic personal information
8. **stress-patterns.md** - Stress triggers and responses
9. **support-system.md** - Available resources and support
10. **health-context.md** - Health goals and patterns
11. **financial-context.md** - Financial situation and goals
12. **freelance-strategy.md** - Side projects and freelance work

## Data Structure

The system organizes all data for optimal retrieval and analysis:

```
├── data/                    # System-generated data (CREATE THIS)
│   ├── logs/               # Historical tracking data (CREATE THESE)
│   │   ├── daily-plans/    # Daily schedules
│   │   ├── brain-dumps/    # Brain dump sessions
│   │   ├── goal-progress/  # Goal tracking history
│   │   └── accountability/ # Accountability sessions
│   ├── goal-tracking.json  # Current goal metrics (auto-created)
│   └── recurring-themes.json # Pattern analysis (auto-created)
├── profile/                # User configuration files (CREATE THIS)
├── calendar/               # Calendar-related files (CREATE THIS)
├── context/                # Project/routine context (CREATE THIS)
├── daily/                  # Current daily working files (CREATE THIS)
├── user-resources/         # Generated documents/resources (CREATE THIS)
├── templates/              # Document templates (included in repo)
│   ├── strategic-planning/ # Learning roadmaps, career transitions
│   ├── progress-reports/   # Goal reviews, habit tracking
│   ├── decision-frameworks/ # Technology choices, career decisions
│   └── action-lists/       # Weekly planning, project execution
```

**Note**: Directories marked "CREATE THIS" need to be created manually after cloning the repository. They're excluded from git to protect your personal data.

## Key Features

### Intelligent Orchestration
Every command coordinates through the System Director, which:
- Routes requests to appropriate specialist agents
- Ensures consistent data flow and storage
- Coordinates complex multi-agent workflows
- Maintains system integrity and prevents drift

### Document Creation System
The Document Specialist transforms insights into actionable deliverables:
- Creates professional documents from raw analysis
- Maintains template library for consistency
- Optimizes content for user decision-making patterns
- Bridges gap between insights and action-taking

### Comprehensive Data Analysis
The Pattern Analyst continuously learns from your usage:
- Identifies behavioral patterns across all life layers
- Detects cycles in energy and productivity
- Provides predictive insights and early warnings
- Generates personalized recommendations

### Introspective Intelligence
The system handles complex, open-ended questions:
- "Am I neglecting my family?"
- "I feel lost - what should I focus on?"
- "Am I working too much?"
- Synthesizes data from across all life areas for thoughtful answers

## Example Usage

### Morning Routine
```
User: /daily-planning
Assistant: [Creates optimized schedule based on calendar, energy, and goals]
```

### Weekly Goal Review
```
User: /goal-check
Assistant: [Shows progress on each goal with specific next actions]
```

### When Overwhelmed
```
User: /brain-dump
I have so much to do, project deadline Friday, dentist appointment, need to call mom, bills are due...
Assistant: [Organizes thoughts by life layer, extracts action items, identifies themes]
```

### When Questioning Life Direction
```
User: /life-check
I feel like I'm not being a good parent. Am I working too much?
Assistant: [Analyzes family time data, work patterns, compares to values, provides perspective]
```

### Weekly Balance Check
```
User: /layer-balance
Assistant: [Shows time distribution, identifies imbalances, suggests rebalancing strategies]
```

### Creating Strategic Documents
```
User: /document-request Create a 90-day RAG mastery roadmap
Assistant: [Generates comprehensive learning plan with milestones, resources, and projects]
```

### Polishing Raw Content
```
User: /format-output [paste messy brain dump about freelance strategy]
Assistant: [Transforms into organized action plan with priorities and timelines]
```

### Calendar Integration
```
User: /calendar-setup
Assistant: [Guides through Google Calendar OAuth setup and tests connection]

User: /calendar-today
Assistant: [Shows today's events with next event preview and time analysis]

User: /calendar-add Team meeting tomorrow 2pm for 1 hour
Assistant: [Creates calendar event using Claude's natural language understanding - no more regex parsing bugs!]

User: /calendar-sync
Assistant: [Analyzes daily plan and creates time blocks in calendar]
```

## Getting Started

### Initial Setup
1. **Clone the repository**
   ```bash
   git clone [your-repo-url]
   cd layers-assistant
   npm install
   ```

2. **Create required directories**
   ```bash
   mkdir -p profile data calendar context daily user-resources
   mkdir -p data/logs/{daily-plans,brain-dumps,goal-progress,accountability}
   ```

3. **Set up Google Calendar** (optional)
   - Run `/calendar-setup` and follow the OAuth setup process
   
4. **Initialize your profile**
   - Run `/profile-setup` for guided setup of personal configuration

### Quick Start Commands
1. Try `/daily-planning` to see the system in action
2. Use `/brain-dump` when you feel overwhelmed  
3. Ask `/life-check` when you need perspective on big questions
4. Create documents with `/document-request` for strategic planning
5. Polish content with `/format-output` for better clarity and action
6. Regular `/goal-check` and `/layer-balance` for ongoing optimization
7. **Connect your calendar**: Use `/calendar-setup` to configure, then `/calendar-today` to view events and `/calendar-sync` to integrate with planning

## Troubleshooting

### "File not found" or "Directory not found" errors
If you encounter errors about missing files or directories, ensure you've created the required directory structure:

```bash
mkdir -p profile data calendar context daily user-resources
mkdir -p data/logs/{daily-plans,brain-dumps,goal-progress,accountability}
```

### Calendar setup issues
- Run `/calendar-setup` to diagnose Google Calendar integration problems
- Ensure you have a valid `client_secret_*.json` file (see Google Calendar API setup)
- Check that OAuth tokens aren't corrupted by deleting `token.json` and re-authenticating

### Command not working
- Verify you're using the slash commands (e.g., `/daily-planning`) not direct JavaScript calls
- Check that all required dependencies are installed: `npm install`

## Philosophy

This system is your supportive partner, not your taskmaster. It's designed to help you live a fuller, more balanced life while respecting your humanity, limitations, and dreams. Use it as a tool for growth, not a source of guilt. You're doing better than you think.