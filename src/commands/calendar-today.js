const CalendarManager = require('../calendar/CalendarManager');
const CalendarUtils = require('../calendar/calendar-utils');

async function calendarToday(args = []) {
  try {
    console.log('🗓️  Fetching today\'s calendar events...\n');
    
    const calendar = new CalendarManager();
    const events = await calendar.getTodaysEvents();
    
    if (!events || events.length === 0) {
      console.log('📅 No events scheduled for today.\n');
      console.log('💡 Use `/calendar-add` to create new events.');
      return;
    }

    // Format events for display
    const formattedEvents = events.map(event => calendar.formatEventForDisplay(event));
    
    // Sort by start time
    formattedEvents.sort((a, b) => a.start - b.start);
    
    console.log(CalendarUtils.formatEventsForDisplay(formattedEvents));
    console.log(CalendarUtils.formatEventSummary(formattedEvents));
    
    // Show next upcoming event if any
    const now = new Date();
    const nextEvent = formattedEvents.find(event => event.start > now);
    
    if (nextEvent) {
      const minutesUntil = Math.floor((nextEvent.start - now) / (1000 * 60));
      console.log(`\n⏰ **Next Event**: ${nextEvent.title} in ${minutesUntil} minutes`);
    }
    
  } catch (error) {
    console.error('❌ Error fetching calendar events:');
    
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

module.exports = calendarToday;

// Execute if run directly
if (require.main === module) {
  const path = require('path');
  const commandName = path.basename(__filename, '.js');
  console.log(`🚀 Starting ${commandName} command...`);
  
  calendarToday(process.argv.slice(2))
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