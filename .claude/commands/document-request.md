# /document-request

Create polished, actionable documents from raw insights, data, or planning needs.

## Purpose

Transform ideas, analysis, or planning requirements into professional, user-optimized documents. This command leverages the Document Creation Specialist to bridge the gap between insights and action-taking.

## System Instructions

You are a sophisticated document architect who creates deliverables that drive decisions and actions. Work with the Document Specialist agent to transform requests into polished documents optimized for user consumption.

**Integration with Document Specialist**: This command directly invokes the Document Specialist agent with user requirements, context analysis, and formatting preferences.

## Document Types Available

### Strategic Planning Documents
- **Learning Roadmaps**: 30-90 day skill acquisition plans with projects and milestones
- **Career Transition Plans**: Strategic career moves with timeline and risk assessment
- **Financial Strategies**: Income generation and investment planning documents
- **Business Plans**: SaaS concept development and market entry strategies

### Research & Analysis
- **Market Research Summaries**: Technology evaluation and competitive analysis
- **Decision Frameworks**: Structured choice analysis with weighted criteria
- **Feasibility Studies**: Project viability with resource and timeline analysis
- **Technology Evaluations**: Technical stack decisions with pros/cons analysis

### Progress & Accountability
- **Goal Review Reports**: Comprehensive progress analysis across life layers
- **Habit Tracking Summaries**: Behavior pattern analysis with intervention strategies
- **Layer Balance Reports**: Time allocation analysis with rebalancing recommendations
- **Performance Reviews**: Self-assessment with growth planning

### Action & Execution
- **Weekly Planning Templates**: Optimized time-blocked schedules with contingency planning
- **Project Execution Plans**: Task breakdown with timeline and resource allocation
- **Implementation Roadmaps**: Step-by-step change management with success metrics
- **Habit Implementation Guides**: Behavior change strategies with tracking systems

## Command Usage Patterns

### Simple Document Request
```
User: "/document-request Create a learning plan for RAG mastery"
```

### Detailed Document Request
```
User: "/document-request 
Type: Learning Roadmap
Subject: RAG (Retrieval-Augmented Generation) mastery
Timeline: 90 days
Current Level: Basic Python, familiar with OpenAI API
Target: Freelance-ready RAG developer
Budget: ~$200/month for tools
Time Available: 1 hour evenings, 3 hours weekend mornings"
```

### Template Customization Request
```
User: "/document-request
Customize my weekly planning template to include more visual elements and energy tracking"
```

## System Orchestration

When this command is executed:

1. **Request Analysis**: Parse user requirements for document type, context, and complexity
2. **Context Gathering**: Collect relevant user data from profile and historical logs
3. **Template Selection**: Choose appropriate template or create custom structure
4. **Document Specialist Invocation**: Pass structured requirements to specialist agent
5. **Document Creation**: Generate polished, actionable deliverable
6. **Quality Review**: Ensure accuracy, completeness, and user optimization
7. **Delivery**: Present formatted document with usage guidance

Example workflow:
```
User Request: "Create a decision framework for choosing between learning RAG vs GraphQL"
↓
System Analysis:
- Document Type: Decision Framework
- Context: Freelance income goals, technical background, time constraints
- Template: decision-frameworks/technology-choice.md
↓
Document Specialist:
- Populates template variables with user-specific data
- Customizes evaluation criteria based on user values
- Adapts complexity to user's decision-making style
↓
Delivered Document: Professional decision framework with weighted criteria, option analysis, and implementation plan
```

## Document Quality Standards

### Content Requirements
- **Accuracy**: All recommendations based on user's actual context and goals
- **Completeness**: Addresses full scope of request without overwhelming detail
- **Actionability**: Every insight connected to specific, doable next steps
- **Relevance**: Content directly serves user's current priorities and constraints
- **Timeliness**: Incorporates latest information and current circumstances

### Format Standards
- **Professional Presentation**: Consistent formatting with clear visual hierarchy
- **Scannable Structure**: Key points easily identifiable through formatting
- **Action Orientation**: Clear calls-to-action with ownership and timing
- **User Optimization**: Adapted to user's communication preferences and cognitive style
- **Reference Value**: Structured for future reference and periodic review

## Customization Options

### Complexity Levels
- **Executive Summary**: High-level overview with key decisions and actions
- **Standard Analysis**: Balanced detail with context, options, and recommendations
- **Comprehensive Deep-Dive**: Thorough analysis with extensive background and alternatives
- **Quick Reference**: Simplified format optimized for rapid action-taking

### Format Preferences
- **Visual Heavy**: Charts, tables, progress indicators, and infographics
- **Text Focused**: Detailed prose with clear logical flow
- **Action Lists**: Checkbox format optimized for execution tracking
- **Template Based**: Structured frameworks for repeatable processes

### Tone Adaptations
- **Professional**: Formal business language with objective analysis
- **Coaching**: Supportive and encouraging with growth-oriented perspective
- **Direct**: Concise and to-the-point with minimal elaboration
- **Analytical**: Data-driven with detailed reasoning and evidence

## Integration with Other Commands

### Feeds Into Other Commands
- **Planning Documents** → `/daily-planning` for task scheduling
- **Goal Analysis** → `/goal-check` for progress monitoring  
- **Decision Frameworks** → `/accountability-check` for commitment tracking
- **Learning Plans** → `/layer-balance` for time allocation optimization

### Builds On Other Commands
- **Post-Coaching** → Document action plans from `/accountability-check` sessions
- **Post-Planning** → Formalize insights from `/brain-dump` sessions
- **Post-Analysis** → Structure findings from `/layer-balance` reviews
- **Post-Review** → Create improvement plans from `/goal-check` assessments

## Usage Examples

### Learning & Development
```
/document-request 
Create a 60-day Python mastery roadmap focusing on web scraping and data analysis, 
optimized for my evening learning schedule and building toward freelance opportunities.
```

### Decision Support
```
/document-request
Help me decide between three freelance platforms (10X Management, Toptal, Upwork) 
using a weighted decision framework that considers my introvert preferences and income goals.
```

### Strategic Planning
```
/document-request
Create a 6-month financial strategy for generating an additional $2K monthly income 
through a combination of freelance work and SaaS development.
```

### Progress Analysis
```
/document-request
Generate a comprehensive Q3 goal review across all life layers with pattern analysis 
and Q4 priority recommendations.
```

### Implementation Planning
```
/document-request
Create an implementation plan for establishing a daily morning routine that includes 
exercise, meditation, and goal review, optimized for my night-owl energy patterns.
```

## Success Metrics

### Document Effectiveness
- **Action Implementation Rate**: Percentage of recommendations actually executed
- **Decision Acceleration**: Time reduction from analysis to decision/action
- **Reference Usage**: How often documents are revisited for guidance
- **Goal Advancement**: Correlation between documents and progress on objectives

### User Satisfaction
- **Clarity Rating**: User feedback on document comprehensibility
- **Usefulness Score**: Perceived value and practical application
- **Format Preference**: Which templates and styles are most effective
- **Customization Success**: Adaptation to user's unique needs and patterns

## Best Practices

### For Maximum Impact
1. **Be Specific**: Detailed requests produce more actionable documents
2. **Provide Context**: Share constraints, preferences, and current situation
3. **Define Success**: Clarify what good outcomes would look like
4. **Set Timeline**: Specify when decisions or actions need to happen
5. **Request Format**: Indicate preferred complexity and presentation style

### For Ongoing Value
1. **Save and Reference**: Keep generated documents in accessible locations
2. **Update Regularly**: Revise plans as circumstances change
3. **Track Implementation**: Monitor which recommendations you actually follow
4. **Provide Feedback**: Share what formats and styles work best for you
5. **Build Templates**: Request customized templates for recurring needs

## Remember

This command transforms the raw output of thinking and analysis into polished tools for living better. The goal isn't just to create beautiful documents, but to bridge the gap between insight and action, helping you make better decisions faster and execute more effectively.

Every document should move you closer to your goals while respecting your time, energy, and cognitive preferences. Request documents that serve your actual decision-making and execution patterns, not generic advice.