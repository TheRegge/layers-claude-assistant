const CalendarManager = require('../calendar/CalendarManager');
const CalendarUtils = require('../calendar/calendar-utils');
const fs = require('fs').promises;
const path = require('path');

/**
 * Calendar Agent - Specialized agent for calendar operations within the Layers system
 * Integrates Google Calendar with daily planning, goal tracking, and life layer management
 */
class CalendarAgent {
  constructor() {
    this.calendarManager = new CalendarManager();
    this.agentId = 'calendar-agent';
    this.capabilities = [
      'event-retrieval',
      'event-creation',
      'schedule-optimization',
      'conflict-detection',
      'time-blocking',
      'goal-integration'
    ];
  }

  /**
   * Initialize the Calendar Agent and authenticate with Google Calendar
   */
  async initialize() {
    try {
      await this.calendarManager.authenticate();
      return {
        success: true,
        message: 'Calendar Agent initialized successfully',
        agentId: this.agentId
      };
    } catch (error) {
      return {
        success: false,
        error: `Calendar Agent initialization failed: ${error.message}`,
        agentId: this.agentId
      };
    }
  }

  /**
   * Get calendar events for analysis and integration
   */
  async getCalendarData(timeframe = 'today') {
    try {
      let events;
      switch (timeframe) {
        case 'today':
          events = await this.calendarManager.getTodaysEvents();
          break;
        case 'week':
          events = await this.calendarManager.getWeekEvents();
          break;
        default:
          throw new Error(`Unsupported timeframe: ${timeframe}`);
      }

      const formattedEvents = events.map(event => 
        this.calendarManager.formatEventForDisplay(event)
      );

      return {
        success: true,
        data: {
          events: formattedEvents,
          summary: CalendarUtils.formatEventSummary(formattedEvents),
          timeframe
        },
        agentId: this.agentId
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        agentId: this.agentId
      };
    }
  }

  /**
   * Create calendar events with intelligent scheduling
   */
  async createEvent(eventData) {
    try {
      // Validate event data based on input type
      let titleForValidation = eventData.title;
      if (eventData.parsed) {
        titleForValidation = eventData.parsed.title;
      } else if (eventData.naturalLanguage) {
        titleForValidation = eventData.naturalLanguage;
      }
      
      const validation = CalendarUtils.validateEventInput(titleForValidation || '');
      if (!validation.isValid && !titleForValidation) {
        throw new Error('Event title is required');
      }

      // Convert structured input to calendar event format
      let eventDetails;
      if (eventData.parsed) {
        // Handle pre-parsed structured data from slash command
        eventDetails = this.convertParsedToEventDetails(eventData.parsed);
        eventDetails.timeZone = await CalendarUtils.getUserTimezone();
      } else if (eventData.naturalLanguage) {
        // Fallback: use existing parsing for backward compatibility
        eventDetails = CalendarUtils.extractEventDetails(eventData.naturalLanguage);
        eventDetails.timeZone = await CalendarUtils.getUserTimezone();
      } else {
        // Direct event details provided
        eventDetails = eventData;
      }

      // Check for conflicts if requested
      if (eventData.checkConflicts) {
        const conflicts = await this.checkTimeConflicts(eventDetails.startTime, eventDetails.endTime);
        if (conflicts.hasConflicts) {
          return {
            success: false,
            error: 'Time conflict detected',
            conflicts: conflicts.events,
            agentId: this.agentId
          };
        }
      }

      const createdEvent = await this.calendarManager.createEvent(eventDetails);

      return {
        success: true,
        data: {
          event: createdEvent,
          details: eventDetails
        },
        message: 'Event created successfully',
        agentId: this.agentId
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        agentId: this.agentId
      };
    }
  }

  /**
   * Convert parsed data from slash command to calendar event details
   */
  convertParsedToEventDetails(parsedData) {
    const { title, date, startTime, duration, location, description } = parsedData;
    
    // Create start datetime with proper timezone handling
    const startDateTime = new Date(`${date}T${startTime}:00`);
    
    // Create end datetime based on duration
    const endDateTime = new Date(startDateTime.getTime() + (duration * 60 * 1000));
    
    return {
      title: title || 'Untitled Event',
      description: description || '',
      location: location || '',
      startTime: startDateTime.toISOString(),
      endTime: endDateTime.toISOString(),
      timeZone: null // Will be set by caller
    };
  }

  /**
   * Check for time conflicts with existing events
   */
  async checkTimeConflicts(startTime, endTime) {
    try {
      const todaysEvents = await this.calendarManager.getTodaysEvents();
      const start = new Date(startTime);
      const end = new Date(endTime);

      const conflicts = todaysEvents.filter(event => {
        const eventStart = new Date(event.start.dateTime || event.start.date);
        const eventEnd = new Date(event.end.dateTime || event.end.date);
        
        return (start < eventEnd && end > eventStart);
      });

      return {
        hasConflicts: conflicts.length > 0,
        events: conflicts.map(event => this.calendarManager.formatEventForDisplay(event))
      };
    } catch (error) {
      throw new Error(`Conflict check failed: ${error.message}`);
    }
  }

  /**
   * Integrate with daily planning system
   */
  async integrateDailyPlan(planDate = null) {
    try {
      const targetDate = planDate || new Date().toISOString().split('T')[0];
      const planPath = path.join(process.cwd(), 'daily', 'plans', `${targetDate}.md`);
      
      let planContent;
      try {
        planContent = await fs.readFile(planPath, 'utf8');
      } catch (error) {
        return {
          success: false,
          error: 'Daily plan not found. Run /daily-planning first.',
          agentId: this.agentId
        };
      }

      // Extract tasks from plan
      const tasks = this.extractTasksFromPlan(planContent);
      
      // Get existing calendar events
      const todaysEvents = await this.calendarManager.getTodaysEvents();
      
      // Suggest time blocks
      const suggestions = this.suggestTimeBlocks(tasks, todaysEvents);

      return {
        success: true,
        data: {
          planDate: targetDate,
          tasksFound: tasks.length,
          suggestions: suggestions,
          existingEvents: todaysEvents.length
        },
        agentId: this.agentId
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        agentId: this.agentId
      };
    }
  }

  /**
   * Integrate with goal tracking system
   */
  async integrateGoalTracking() {
    try {
      const goalsPath = path.join(process.cwd(), 'data', 'goal-tracking.json');
      let goalsData;
      
      try {
        goalsData = JSON.parse(await fs.readFile(goalsPath, 'utf8'));
      } catch (error) {
        return {
          success: false,
          error: 'Goal tracking data not found',
          agentId: this.agentId
        };
      }

      // Get calendar data
      const calendarData = await this.getCalendarData('week');
      if (!calendarData.success) {
        throw new Error('Failed to retrieve calendar data');
      }

      // Analyze time allocation vs goals
      const analysis = this.analyzeTimeAllocation(calendarData.data.events, goalsData);

      return {
        success: true,
        data: analysis,
        agentId: this.agentId
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        agentId: this.agentId
      };
    }
  }

  /**
   * Extract tasks from daily plan markdown content
   */
  extractTasksFromPlan(planContent) {
    const tasks = [];
    const lines = planContent.split('\n');
    
    lines.forEach(line => {
      const taskMatch = line.match(/^\s*[-*]\s*(?:\[\s*\])?\s*(.+?)(?:\s*\((\d+)(?:min|h|hour|hours)\))?/i);
      
      if (taskMatch) {
        const taskName = taskMatch[1].trim();
        const duration = taskMatch[2] ? parseInt(taskMatch[2]) : 30;
        
        if (taskName && !taskName.toLowerCase().includes('break')) {
          tasks.push({
            name: taskName,
            duration: duration,
            estimatedMinutes: duration
          });
        }
      }
    });
    
    return tasks;
  }

  /**
   * Suggest optimal time blocks for tasks
   */
  suggestTimeBlocks(tasks, existingEvents) {
    const suggestions = [];
    const workingHours = { start: 9, end: 17 };
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    // Create 30-minute time slots
    const timeSlots = [];
    for (let hour = workingHours.start; hour < workingHours.end; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const slotTime = new Date(today);
        slotTime.setHours(hour, minute, 0, 0);
        
        if (slotTime > now) {
          timeSlots.push(slotTime);
        }
      }
    }

    // Check slot availability
    const isSlotAvailable = (startTime, durationMinutes) => {
      const endTime = new Date(startTime.getTime() + durationMinutes * 60 * 1000);
      
      return !existingEvents.some(event => {
        const eventStart = new Date(event.start.dateTime || event.start.date);
        const eventEnd = new Date(event.end.dateTime || event.end.date);
        
        return (startTime < eventEnd && endTime > eventStart);
      });
    };

    // Find slots for each task
    tasks.forEach(task => {
      for (let slot of timeSlots) {
        if (isSlotAvailable(slot, task.duration)) {
          suggestions.push({
            task: task.name,
            startTime: slot.toISOString(),
            endTime: new Date(slot.getTime() + task.duration * 60 * 1000).toISOString(),
            duration: task.duration,
            confidence: 0.8 // Base confidence score
          });
          break;
        }
      }
    });

    return suggestions;
  }

  /**
   * Analyze time allocation against goals
   */
  analyzeTimeAllocation(events, goalsData) {
    const timeByCategory = {
      work: 0,
      health: 0,
      personal: 0,
      freelance: 0,
      financial: 0
    };

    // Categorize events by keywords
    events.forEach(event => {
      const duration = (event.end - event.start) / (1000 * 60); // minutes
      const title = event.title.toLowerCase();

      if (title.includes('meeting') || title.includes('work') || title.includes('project')) {
        timeByCategory.work += duration;
      } else if (title.includes('gym') || title.includes('workout') || title.includes('health')) {
        timeByCategory.health += duration;
      } else if (title.includes('family') || title.includes('friend') || title.includes('personal')) {
        timeByCategory.personal += duration;
      } else if (title.includes('freelance') || title.includes('side project')) {
        timeByCategory.freelance += duration;
      }
    });

    return {
      timeAllocation: timeByCategory,
      totalScheduledMinutes: Object.values(timeByCategory).reduce((sum, time) => sum + time, 0),
      goalAlignment: this.assessGoalAlignment(timeByCategory, goalsData),
      recommendations: this.generateTimeRecommendations(timeByCategory, goalsData)
    };
  }

  /**
   * Assess how well time allocation aligns with goals
   */
  assessGoalAlignment(timeAllocation, goalsData) {
    // This would be enhanced with actual goal priority and target data
    const alignment = {};
    
    Object.keys(timeAllocation).forEach(category => {
      const timeSpent = timeAllocation[category];
      const hasGoalsInCategory = goalsData && goalsData[category];
      
      alignment[category] = {
        timeSpent: timeSpent,
        hasActiveGoals: !!hasGoalsInCategory,
        alignmentScore: hasGoalsInCategory ? Math.min(timeSpent / 60, 5) / 5 : 0.5 // 0-1 scale
      };
    });

    return alignment;
  }

  /**
   * Generate recommendations for better time allocation
   */
  generateTimeRecommendations(timeAllocation, goalsData) {
    const recommendations = [];
    
    // Check for imbalances
    const totalTime = Object.values(timeAllocation).reduce((sum, time) => sum + time, 0);
    const workPercentage = totalTime > 0 ? (timeAllocation.work / totalTime) * 100 : 0;
    
    if (workPercentage > 70) {
      recommendations.push({
        type: 'balance',
        message: 'Consider blocking time for health and personal activities',
        priority: 'high'
      });
    }
    
    if (timeAllocation.health === 0) {
      recommendations.push({
        type: 'health',
        message: 'No health/exercise time scheduled. Consider adding workout blocks.',
        priority: 'medium'
      });
    }

    return recommendations;
  }

  /**
   * Get agent status and capabilities
   */
  getStatus() {
    return {
      agentId: this.agentId,
      status: 'active',
      capabilities: this.capabilities,
      integrations: [
        'Google Calendar API',
        'Daily Planning System',
        'Goal Tracking System',
        'Layers Life Management'
      ]
    };
  }
}

module.exports = CalendarAgent;