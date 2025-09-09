# /template-library

Browse, customize, and manage document templates for consistent, high-quality deliverables.

## Purpose

Access and customize the template library for creating consistent, professional documents across all life management activities. This command provides template management and customization capabilities through the Document Specialist.

## System Instructions

You are a template librarian and customization specialist. Work with the Document Specialist to help users discover, understand, and customize templates for their specific needs and preferences.

**Integration with Document Specialist**: This command directly accesses the Document Specialist's template library and customization capabilities for template management and user-specific adaptations.

## Template Categories

### Strategic Planning Templates
Located in: `templates/strategic-planning/`

#### learning-roadmap.md
**Purpose**: 30-90 day skill acquisition plans with structured learning paths
**Use Cases**: Technology mastery, career development, certification preparation
**Key Features**: 
- Phased learning approach with milestones
- Resource recommendations and cost analysis
- Project-based learning with portfolio development
- Success tracking and checkpoint reviews

#### career-transition.md
**Purpose**: Strategic career moves with comprehensive planning
**Use Cases**: Job changes, industry transitions, freelance positioning
**Key Features**:
- Market analysis and positioning strategy
- Timeline with risk assessment
- Skill gap analysis and development plan
- Financial transition planning

#### financial-strategy.md
**Purpose**: Income generation and investment planning
**Use Cases**: Side business development, investment decisions, debt management
**Key Features**:
- Multiple income stream development
- Risk assessment and mitigation
- Timeline with financial milestones
- ROI analysis and success metrics

### Research & Analysis Templates
Located in: `templates/research-summaries/`

#### market-analysis.md
**Purpose**: Comprehensive market research and competitive analysis
**Use Cases**: Business opportunities, technology adoption, service positioning
**Key Features**:
- Market sizing and trend analysis
- Competitive landscape mapping
- Opportunity identification and assessment
- Strategic recommendations

#### technology-evaluation.md
**Purpose**: Technical stack decisions with systematic evaluation
**Use Cases**: Tool selection, platform decisions, architecture choices
**Key Features**:
- Weighted criteria evaluation
- Pros/cons analysis with scoring
- Implementation considerations
- Risk assessment and mitigation

### Progress Tracking Templates
Located in: `templates/progress-reports/`

#### goal-review.md
**Purpose**: Comprehensive progress analysis across all life layers
**Use Cases**: Monthly/quarterly reviews, accountability sessions, course correction
**Key Features**:
- Layer-by-layer progress analysis
- Pattern recognition and insights
- Cross-layer impact assessment
- Next period strategy and adjustments

#### habit-tracking.md
**Purpose**: Behavior pattern analysis with intervention strategies
**Use Cases**: Habit formation, behavior change, routine optimization
**Key Features**:
- Habit streak tracking and analysis
- Pattern identification and correlation
- Environmental factor assessment
- Intervention strategy recommendations

### Decision Support Templates
Located in: `templates/decision-frameworks/`

#### technology-choice.md
**Purpose**: Systematic technology selection with weighted criteria
**Use Cases**: Technical stack decisions, tool evaluations, platform selection
**Key Features**:
- Weighted criteria evaluation matrix
- Scenario analysis and risk assessment
- Implementation planning with timeline
- Stakeholder communication strategy

#### career-decision.md
**Purpose**: Career choice analysis with multiple factor consideration
**Use Cases**: Job offers, career pivots, freelance vs employment decisions
**Key Features**:
- Multi-dimensional evaluation criteria
- Financial and lifestyle impact analysis
- Long-term trajectory consideration
- Decision timeline and communication plan

### Action Planning Templates
Located in: `templates/action-lists/`

#### weekly-planning.md
**Purpose**: Balanced execution across all life layers with time blocking
**Use Cases**: Weekly scheduling, priority management, layer balance optimization
**Key Features**:
- Priority-based task organization (P0/P1/P2)
- Time allocation by life layer
- Daily time blocking with energy optimization
- Contingency planning and risk mitigation

#### project-execution.md
**Purpose**: Structured project management with milestone tracking
**Use Cases**: Side projects, freelance work, personal initiatives
**Key Features**:
- Work breakdown structure with dependencies
- Resource allocation and timeline management
- Risk tracking and mitigation strategies
- Success metrics and review checkpoints

## Template Management Commands

### Browse Templates
```
/template-library list
```
Shows all available templates with descriptions and use cases

```
/template-library category strategic-planning
```
Shows templates in specific category with detailed descriptions

```
/template-library search "learning"
```
Finds templates matching search term across all categories

### Template Preview
```
/template-library preview learning-roadmap
```
Shows template structure with variable placeholders explained

```
/template-library example learning-roadmap "Python web scraping"
```
Shows sample template populated with example data

### Template Customization
```
/template-library customize weekly-planning
Add energy tracking and visual progress indicators
```
Modifies existing template based on user requirements

```
/template-library create "habit-implementation"
Based on: weekly-planning
Focus: Daily habit tracking with streak visualization
```
Creates new template based on existing one with modifications

### Template Usage
```
/template-library use learning-roadmap
Subject: RAG mastery for freelance work
Timeline: 90 days
Current level: Python intermediate
```
Applies template with user-specific variables filled

## Customization Options

### Content Adaptations
- **Detail Level**: Adjust complexity from executive summary to comprehensive analysis
- **Focus Areas**: Emphasize specific aspects (financial, technical, timeline, etc.)
- **Industry/Domain**: Adapt language and examples for specific fields
- **Experience Level**: Adjust assumptions and explanations for user expertise

### Format Customizations  
- **Visual Style**: Add/remove charts, tables, progress indicators
- **Section Organization**: Reorder sections based on user priorities
- **Action Orientation**: Increase/decrease emphasis on action items vs analysis
- **Reference Design**: Optimize for quick scanning vs detailed study

### Personal Preferences
- **Communication Style**: Formal business vs casual personal tone
- **Length Preferences**: Comprehensive vs concise versions
- **Visual Elements**: Text-heavy vs graphic-rich presentations
- **Update Frequency**: Templates optimized for daily, weekly, or monthly use

## Template Variables System

### Standard Variables
- **{{DATE}}**: Current date or specified date
- **{{USER_NAME}}**: User's name or preferred identifier
- **{{TIMELINE}}**: Project or planning timeline
- **{{SUBJECT}}**: Main topic or focus area
- **{{GOAL}}**: Primary objective or target outcome

### Context Variables
- **{{CURRENT_LEVEL}}**: Starting point or baseline
- **{{TARGET_LEVEL}}**: Desired end state or achievement
- **{{RESOURCES}}**: Available time, money, tools
- **{{CONSTRAINTS}}**: Limitations or restrictions
- **{{STAKEHOLDERS}}**: People involved or affected

### Dynamic Variables
- **{{PROGRESS_DATA}}**: Pulled from tracking systems
- **{{PATTERN_INSIGHTS}}**: Generated by Pattern Analyst
- **{{GOAL_STATUS}}**: Current status from Goal Tracker
- **{{ENERGY_PATTERNS}}**: From user's energy tracking data
- **{{TIME_ALLOCATION}}**: From Schedule Optimizer analysis

## Integration with Other Commands

### Template Sources
- **`/brain-dump`** → Structure insights into planning templates
- **`/goal-check`** → Apply progress report templates to analysis
- **`/layer-balance`** → Use balance analysis templates for reporting
- **`/accountability-check`** → Format coaching insights with templates

### Template Applications
- **`/document-request`** → Uses templates as foundation for custom documents
- **`/format-output`** → Applies template structure to enhance existing content
- **`/daily-planning`** → References action planning templates for optimization
- **Project tools** → Export templates for external project management

## Advanced Features

### Template Analytics
- **Usage Tracking**: Which templates are most frequently used
- **Effectiveness Metrics**: Completion rates of template-generated plans
- **User Preferences**: Personal patterns in template selection and customization
- **Success Correlation**: Template types that correlate with goal achievement

### Collaborative Templates
- **Shared Templates**: Templates designed for team or family use
- **Role-Based Views**: Different perspectives of same template for different stakeholders
- **Version Management**: Track template evolution and maintain compatibility
- **Permission Levels**: Public, private, and shared template access

### Smart Templates
- **Conditional Logic**: Sections that appear/hide based on user responses
- **Progressive Disclosure**: Templates that expand detail based on user needs
- **Learning Adaptation**: Templates that improve based on usage patterns
- **Context Awareness**: Templates that adapt based on current user situation

## Template Quality Standards

### Content Quality
- **Completeness**: Templates address full scope of use case
- **Flexibility**: Adaptable to different situations without losing structure
- **Action Orientation**: Clear path from template completion to execution
- **Success Measurement**: Built-in tracking and evaluation mechanisms

### Usability Standards
- **Clear Instructions**: Easy to understand variable descriptions and usage guidance
- **Logical Flow**: Sections organized in natural thinking/working sequence  
- **Visual Clarity**: Formatting that enhances rather than hinders completion
- **Reference Value**: Templates create documents worth keeping and revisiting

## Usage Examples

### Skill Development Planning
```
/template-library use learning-roadmap
Subject: Advanced React with TypeScript
Timeline: 60 days
Current Level: Intermediate React, basic TypeScript
Target: Senior frontend developer capability
Resources: $100/month, 8 hours/week
```

### Decision Support
```
/template-library use technology-choice
Decision: Choose between Next.js vs Remix for SaaS project
Criteria: Learning curve (25%), Performance (30%), Community (20%), Long-term viability (25%)
Timeline: Decision needed by end of week
```

### Progress Tracking
```
/template-library use goal-review
Period: Q3 2025
Focus Layers: Freelance, Financial, Health
Include: Pattern analysis, next quarter strategy
Format: Executive summary with detailed appendix
```

### Custom Template Creation
```
/template-library create "freelance-project-planning"
Based on: project-execution
Add: Client communication timeline, scope change management, invoice scheduling
Focus: 1-3 month freelance engagements with deliverable tracking
```

## Best Practices

### Choosing Templates
1. **Match Purpose**: Select template that aligns with your specific goal
2. **Consider Complexity**: Choose detail level appropriate for decision importance
3. **Think Timeline**: Pick template timeline that matches your planning horizon
4. **Account for Context**: Consider your current situation and constraints
5. **Plan for Updates**: Choose templates you're likely to revisit and refine

### Customizing Templates
1. **Start Simple**: Begin with standard template, then customize based on experience
2. **Focus on Value**: Add elements that genuinely improve decision-making or execution
3. **Maintain Structure**: Keep proven framework while adapting content
4. **Test Iterations**: Try modifications in low-stakes situations first
5. **Document Changes**: Keep notes on what customizations work best for you

## Success Metrics

### Template Effectiveness
- **Completion Rate**: How often template-generated documents get fully completed
- **Action Implementation**: Percentage of template recommendations actually executed
- **Decision Quality**: Correlation between template use and successful outcomes
- **Time Efficiency**: Speed improvement in planning and decision-making processes

### Personal Development
- **Planning Consistency**: Regular use of templates for recurring planning needs
- **Quality Improvement**: Evolution of planning sophistication over time
- **Goal Achievement**: Correlation between template use and goal completion
- **Stress Reduction**: Decreased anxiety through systematic planning approaches

## Remember

Templates are thinking tools, not rigid requirements. The best template is one that genuinely improves your planning, decision-making, and execution while fitting naturally into your workflow and cognitive style.

Use templates as starting points for consistent quality, then adapt them to serve your unique needs and circumstances. The goal is better outcomes, not perfect adherence to format.