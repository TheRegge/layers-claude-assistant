const CalendarManager = require('../calendar/CalendarManager');
const CalendarAgent = require('../agents/CalendarAgent');
const CalendarUtils = require('../calendar/calendar-utils');
const readline = require('readline');

async function promptForMissingInfo(eventDetails) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const question = (prompt) => new Promise(resolve => rl.question(prompt, resolve));

  try {
    // If no title, ask for it
    if (!eventDetails.title || eventDetails.title.trim() === '') {
      eventDetails.title = await question('📝 Event title: ');
    }

    // If no start time, ask for it
    if (!eventDetails.startTime) {
      const timeInput = await question('⏰ When (e.g., "today 2pm", "tomorrow 9:30am", "Monday 10am"): ');
      const timeInfo = CalendarUtils.parseNaturalLanguageTime(timeInput);
      
      if (timeInfo.startTime && timeInfo.endTime) {
        eventDetails.startTime = timeInfo.startTime.toISOString();
        eventDetails.endTime = timeInfo.endTime.toISOString();
      } else {
        console.log('❌ Could not parse time. Using default (now + 1 hour)');
        const now = new Date();
        const later = new Date(now.getTime() + 60 * 60 * 1000);
        eventDetails.startTime = now.toISOString();
        eventDetails.endTime = later.toISOString();
      }
    }

    // Ask for optional details
    const location = await question('📍 Location (optional): ');
    if (location.trim()) eventDetails.location = location.trim();

    const description = await question('💭 Description (optional): ');
    if (description.trim()) eventDetails.description = description.trim();

    return eventDetails;
  } finally {
    rl.close();
  }
}

async function calendarAdd(args = []) {
  try {
    // Check if we received pre-parsed data from slash command
    if (args.length >= 2 && args[0] === '--parsed') {
      const jsonData = args.slice(1).join(' ');
      console.log('🗓️  Creating calendar event from parsed data...\n');
      
      try {
        const parsedData = JSON.parse(jsonData);
        const calendarAgent = new CalendarAgent();
        await calendarAgent.initialize();
        const result = await calendarAgent.createEvent({ parsed: parsedData });
        
        if (!result.success) {
          console.error('❌ Error creating event:', result.error);
          return;
        }
        
        const createdEvent = result.data.event;
        
        console.log('✅ Event created successfully!');
        console.log(`📅 ${parsedData.title}`);
        console.log(`⏰ ${parsedData.date} at ${parsedData.startTime} (${parsedData.duration} minutes)`);
        if (parsedData.location) console.log(`📍 ${parsedData.location}`);
        if (parsedData.description) console.log(`💭 ${parsedData.description}`);
        console.log(`🔗 Event ID: ${createdEvent.id}\n`);
        
        // Show what's next
        console.log('💡 Use `/calendar-today` to view today\'s events');
        console.log('💡 Use `/calendar-week` to view this week\'s schedule');
        
        return;
      } catch (parseError) {
        console.error('❌ Error parsing JSON data:', parseError.message);
        return;
      }
    }

    // Legacy mode: handle raw natural language input
    const input = args.join(' ');
    
    // Validate input
    const validation = CalendarUtils.validateEventInput(input);
    if (!validation.isValid && !input.trim()) {
      console.log('🗓️  Create a new calendar event\n');
      console.log('Usage examples:');
      console.log('  /calendar-add Team meeting tomorrow 2pm for 1 hour');
      console.log('  /calendar-add Dentist appointment Friday 10:30am');
      console.log('  /calendar-add Lunch with Sarah today 12pm at Pizza Place');
      console.log('  /calendar-add Project deadline Monday 9am about Final presentation\n');
      console.log('💡 For best results, use the /calendar-add slash command with natural language\n');
      
      // Interactive mode if no input provided
      const eventDetails = await promptForMissingInfo({
        timeZone: await CalendarUtils.getUserTimezone()
      });
      
      const calendar = new CalendarManager();
      const createdEvent = await calendar.createEvent(eventDetails);
      
      console.log('✅ Event created successfully!');
      console.log(`📅 ${eventDetails.title}`);
      console.log(`⏰ ${new Date(eventDetails.startTime).toLocaleString()}`);
      if (eventDetails.location) console.log(`📍 ${eventDetails.location}`);
      console.log(`🔗 Event ID: ${createdEvent.id}\n`);
      
      return;
    }

    if (!validation.isValid) {
      console.error(`❌ ${validation.error}`);
      return;
    }

    console.log('🗓️  Creating calendar event...\n');
    console.log('⚠️  Using legacy parsing. For better results, use the /calendar-add slash command.\n');
    
    // Parse the natural language input (deprecated)
    const eventDetails = CalendarUtils.extractEventDetails(input);
    eventDetails.timeZone = await CalendarUtils.getUserTimezone();
    
    // Check if we have essential information
    if (!eventDetails.title || !eventDetails.startTime) {
      console.log('🤔 Let me help you fill in the missing details:\n');
      const completeDetails = await promptForMissingInfo(eventDetails);
      
      const calendar = new CalendarManager();
      const createdEvent = await calendar.createEvent(completeDetails);
      
      console.log('✅ Event created successfully!');
      console.log(`📅 ${completeDetails.title}`);
      console.log(`⏰ ${new Date(completeDetails.startTime).toLocaleString()}`);
      if (completeDetails.location) console.log(`📍 ${completeDetails.location}`);
      console.log(`🔗 Event ID: ${createdEvent.id}\n`);
      
      return;
    }
    
    // Create the event
    const calendar = new CalendarManager();
    const createdEvent = await calendar.createEvent(eventDetails);
    
    console.log('✅ Event created successfully!');
    console.log(`📅 ${eventDetails.title}`);
    console.log(`⏰ ${new Date(eventDetails.startTime).toLocaleString()}`);
    if (eventDetails.location) console.log(`📍 ${eventDetails.location}`);
    if (eventDetails.description) console.log(`💭 ${eventDetails.description}`);
    console.log(`🔗 Event ID: ${createdEvent.id}\n`);
    
    // Show what's next
    console.log('💡 Use `/calendar-today` to view today\'s events');
    console.log('💡 Use `/calendar-week` to view this week\'s schedule');
    
  } catch (error) {
    console.error('❌ Error creating calendar event:');
    
    if (error.message.includes('Authentication')) {
      console.error('🔐 Authentication required. The calendar system will guide you through the OAuth setup.');
    } else if (error.message.includes('credentials')) {
      console.error('📄 Credential file not found. Make sure your Google Calendar credentials are properly configured.');
    } else if (error.message.includes('Invalid time')) {
      console.error('⏰ Could not understand the time format. Try using formats like:');
      console.error('  - "today 2pm"');
      console.error('  - "tomorrow 9:30am"');
      console.error('  - "Monday 10am"');
    } else {
      console.error(`💥 ${error.message}`);
    }
    
    console.error('\n💡 Try running the command again with different time format, or check your Google Calendar API setup.');
  }
}

module.exports = calendarAdd;

// Execute if run directly
if (require.main === module) {
  const path = require('path');
  const commandName = path.basename(__filename, '.js');
  console.log(`🚀 Starting ${commandName} command...`);
  
  calendarAdd(process.argv.slice(2))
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