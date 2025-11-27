// src/lib/googleCalendar.js

// YOUR EMAIL (The Teacher) - Events will send invites here
const TEACHER_EMAIL = "alejandrospainschool@gmail.com"; 

export const createCalendarEvent = async (eventDetails, userToken) => {
  const { title, date, time, duration = 60 } = eventDetails;

  // 1. Calculate Start and End Times (ISO Format)
  const startDateTime = new Date(`${date}T${time}:00`);
  const endDateTime = new Date(startDateTime.getTime() + duration * 60000); // Add duration in minutes

  const event = {
    summary: `LenguaHub: ${title}`,
    description: `Language lesson via LenguaHub.`,
    start: {
      dateTime: startDateTime.toISOString(),
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone, // User's local timezone
    },
    end: {
      dateTime: endDateTime.toISOString(),
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
    // This adds YOU (the teacher) to the event
    attendees: [
      { email: TEACHER_EMAIL } 
    ],
    reminders: {
      useDefault: false,
      overrides: [
        { method: 'email', minutes: 24 * 60 },
        { method: 'popup', minutes: 10 },
      ],
    },
  };

  // 2. Send to Google API
  try {
    const response = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${userToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(event),
    });

    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.error.message);
    }
    
    return data; // Returns the created event from Google
  } catch (error) {
    console.error("Error creating Google Calendar event:", error);
    throw error;
  }
};