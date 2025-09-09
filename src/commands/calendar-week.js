const CalendarManager = require('../calendar/CalendarManager');
const CalendarUtils = require('../calendar/calendar-utils');

function groupEventsByDay(events) {
  const grouped = {};
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  
  events.forEach(event => {
    const dayKey = event.start.toDateString();
    const dayName = dayNames[event.start.getDay()];
    
    if (!grouped[dayKey]) {
      grouped[dayKey] = {
        dayName,
        date: event.start,
        events: []
      };
    }
    
    grouped[dayKey].events.push(event);
  });
  
  // Sort events within each day
  Object.values(grouped).forEach(day => {
    day.events.sort((a, b) => a.start - b.start);
  });
  
  return grouped;
}

function formatWeekView(groupedEvents) {
  const sortedDays = Object.values(groupedEvents).sort((a, b) => a.date - b.date);
  
  if (sortedDays.length === 0) {
    return '📅 No events scheduled for this week.\n\n💡 Use `/calendar-add` to create new events.';
  }
  
  let output = '📅 **This Week\'s Schedule**\n\n';
  
  sortedDays.forEach(day => {
    const isToday = day.date.toDateString() === new Date().toDateString();
    const dayIndicator = isToday ? '👉' : '  ';
    
    output += `${dayIndicator} **${day.dayName}, ${day.date.toLocaleDateString()}**`;
    if (isToday) output += ' *(Today)*';
    output += '\n';
    
    if (day.events.length === 0) {
      output += '    🆓 Free day\n';
    } else {
      day.events.forEach(event => {
        const timeIcon = event.isAllDay ? '📌' : '⏰';
        output += `    ${timeIcon} ${event.time} - **${event.title}**`;
        
        if (event.location) {
          output += ` 📍 ${event.location}`;
        }
        
        output += '\n';
        
        if (event.description) {
          output += `      💭 ${event.description}\n`;
        }
      });
    }
    
    output += '\n';
  });
  
  return output;
}

function generateWeekSummary(events) {
  if (!events || events.length === 0) {
    return '';
  }
  
  const now = new Date();
  const totalEvents = events.length;
  const completedEvents = events.filter(event => event.end <= now).length;
  const upcomingEvents = events.filter(event => event.start > now).length;
  const currentEvents = events.filter(event => event.start <= now && event.end > now).length;
  
  // Calculate time statistics
  const totalDuration = events.reduce((sum, event) => {
    const duration = (event.end - event.start) / (1000 * 60); // minutes
    return sum + duration;
  }, 0);
  
  const avgDuration = totalEvents > 0 ? Math.round(totalDuration / totalEvents) : 0;
  const totalHours = Math.round(totalDuration / 60 * 10) / 10; // Round to 1 decimal
  
  // Find busiest day
  const dayGroups = groupEventsByDay(events);
  const busiestDay = Object.values(dayGroups).reduce((max, day) => 
    day.events.length > (max.events?.length || 0) ? day : max, {});
  
  let summary = `📊 **Week Summary**\n`;
  summary += `📈 Total events: ${totalEvents}\n`;
  
  if (currentEvents > 0) {
    summary += `🔴 Active now: ${currentEvents}\n`;
  }
  
  summary += `🟡 Upcoming: ${upcomingEvents}\n`;
  summary += `🟢 Completed: ${completedEvents}\n`;
  summary += `⏱️  Total time: ${totalHours}h (avg ${avgDuration}min per event)\n`;
  
  if (busiestDay.dayName) {
    summary += `🗓️  Busiest day: ${busiestDay.dayName} (${busiestDay.events.length} events)\n`;
  }
  
  return summary;
}

async function calendarWeek(args = []) {
  try {
    console.log('📅 Fetching this week\'s calendar events...\n');
    
    const calendar = new CalendarManager();
    const events = await calendar.getWeekEvents();
    
    if (!events || events.length === 0) {
      console.log('📅 No events scheduled for this week.\n');
      console.log('💡 Use `/calendar-add` to create new events.');
      console.log('💡 Use `/calendar-today` to focus on today\'s schedule.');
      return;
    }

    // Format events for display
    const formattedEvents = events.map(event => calendar.formatEventForDisplay(event));
    
    // Group by day
    const groupedEvents = groupEventsByDay(formattedEvents);
    
    // Display week view
    console.log(formatWeekView(groupedEvents));
    
    // Show summary
    console.log(generateWeekSummary(formattedEvents));
    
    // Show next event if any
    const now = new Date();
    const nextEvent = formattedEvents
      .filter(event => event.start > now)
      .sort((a, b) => a.start - b.start)[0];
    
    if (nextEvent) {
      const hoursUntil = Math.floor((nextEvent.start - now) / (1000 * 60 * 60));
      const minutesUntil = Math.floor(((nextEvent.start - now) % (1000 * 60 * 60)) / (1000 * 60));
      
      let timeUntil;
      if (hoursUntil > 0) {
        timeUntil = minutesUntil > 0 ? `${hoursUntil}h ${minutesUntil}m` : `${hoursUntil}h`;
      } else {
        timeUntil = `${minutesUntil}m`;
      }
      
      console.log(`\n⏰ **Next Event**: ${nextEvent.title} in ${timeUntil}`);
    }
    
    console.log('\n💡 Use `/calendar-today` for today\'s detailed view');
    console.log('💡 Use `/calendar-add` to create new events');
    
  } catch (error) {
    console.error('❌ Error fetching weekly calendar:');
    
    if (error.message.includes('Authentication')) {
      console.error('🔐 Authentication required. The calendar system will guide you through the OAuth setup.');
    } else if (error.message.includes('credentials')) {
      console.error('📄 Credential file not found. Make sure your Google Calendar credentials are properly configured.');
    } else {
      console.error(`💥 ${error.message}`);
    }
    
    console.error('\n💡 Try running the command again, or check your Google Calendar API setup.');
  }
}

module.exports = calendarWeek;

// Execute if run directly
if (require.main === module) {
  const path = require('path');
  const commandName = path.basename(__filename, '.js');
  console.log(`🚀 Starting ${commandName} command...`);
  
  calendarWeek(process.argv.slice(2))
    .then(() => {
      console.log(`\n✅ ${commandName} completed successfully`);
      process.exit(0);
    })
    .catch(error => {
      console.error(`\n❌ ${commandName} failed:`, error.message);
      console.error('Stack trace:', error.stack);
      process.exit(1);
    });
}