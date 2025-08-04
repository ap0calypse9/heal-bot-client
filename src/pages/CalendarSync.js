import React, { useEffect, useState } from 'react';
import { gapi } from 'gapi-script';

const CLIENT_ID = '1092735089885-jkfnslr8it4sp2it9chjfu73735r0ngr.apps.googleusercontent.com'
const DISCOVERY_DOCS = ['https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest'];
const SCOPES = 'https://www.googleapis.com/auth/calendar.events';

const CalendarSync = () => {
  const [gapiReady, setGapiReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [authInstance, setAuthInstance] = useState(null);

  useEffect(() => {
    const initializeGapi = async () => {
      try {
        await gapi.client.init({
          clientId: CLIENT_ID,
          discoveryDocs: DISCOVERY_DOCS,
          scope: SCOPES,
        });
        
        const authInst = gapi.auth2.getAuthInstance();
        setAuthInstance(authInst);
        setGapiReady(true);
        console.log('GAPI initialized successfully');
      } catch (error) {
        console.error('GAPI init failed:', error);
        alert('❌ Failed to initialize Google API. Please check your configuration.');
      }
    };

    // Check if CLIENT_ID is defined
    if (!CLIENT_ID) {
      console.error('Google Client ID is not defined in environment variables');
      alert('❌ Google Client ID is missing. Please check your environment configuration.');
      return;
    }

    gapi.load('client:auth2', initializeGapi);
  }, []);

  const handleAddToCalendar = async () => {
    if (!gapiReady || !authInstance) {
      alert('🔁 Google API not ready. Please wait a moment and try again.');
      return;
    }

    setIsLoading(true);
    
    try {
      // Check if user is already signed in
      if (!authInstance.isSignedIn.get()) {
        await authInstance.signIn();
      }

      const now = new Date();
      const events = Array.from({ length: 7 }, (_, i) => {
        const date = new Date(now);
        date.setDate(date.getDate() + i);
        date.setHours(8, 0, 0, 0); // Set to 8:00 AM exactly
        
        const endDate = new Date(date);
        endDate.setMinutes(endDate.getMinutes() + 30); // Add 30 minutes
        
        return {
          summary: 'DSCPL: Daily Devotion',
          start: { 
            dateTime: date.toISOString(),
            timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
          },
          end: { 
            dateTime: endDate.toISOString(),
            timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
          },
          description: 'Daily devotional time for spiritual reflection and growth.',
          reminders: {
            useDefault: false,
            overrides: [
              { method: 'popup', minutes: 10 }
            ]
          }
        };
      });

      // Add events one by one with error handling for each
      const results = [];
      for (let i = 0; i < events.length; i++) {
        try {
          const response = await gapi.client.calendar.events.insert({
            calendarId: 'primary',
            resource: events[i],
          });
          results.push({ success: true, day: i + 1 });
        } catch (eventError) {
          console.error(`Error adding event for day ${i + 1}:`, eventError);
          results.push({ success: false, day: i + 1, error: eventError });
        }
      }

      const successCount = results.filter(r => r.success).length;
      const failCount = results.length - successCount;

      if (successCount === 7) {
        alert('✅ All 7 devotional events successfully added to your Google Calendar!');
      } else if (successCount > 0) {
        alert(`⚠️ ${successCount} out of 7 events added successfully. ${failCount} failed. Check console for details.`);
      } else {
        alert('❌ Failed to add any events. Check console for details.');
      }

    } catch (err) {
      console.error('Error in calendar sync:', err);
      if (err.error === 'popup_closed_by_user') {
        alert('❌ Sign-in was cancelled. Please try again to add events to your calendar.');
      } else if (err.error === 'access_denied') {
        alert('❌ Calendar access was denied. Please grant permission to add events.');
      } else {
        alert('❌ Failed to add events. Check console for details.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto' }}>
      <h2>📅 Sync to Google Calendar</h2>
      <p>Add a 7-day devotional schedule to your Google Calendar with daily 30-minute sessions at 8:00 AM.</p>
      
      <button
        onClick={handleAddToCalendar}
        disabled={!gapiReady || isLoading}
        style={{ 
          padding: '1rem 2rem', 
          fontSize: '16px',
          backgroundColor: gapiReady ? '#4285f4' : '#ccc',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: gapiReady && !isLoading ? 'pointer' : 'not-allowed',
          opacity: isLoading ? 0.7 : 1
        }}
      >
        {isLoading ? '⏳ Adding Events...' : '📅 Add 7-Day Devotion to My Calendar'}
      </button>
      
      {!gapiReady && (
        <p style={{ color: '#666', marginTop: '1rem' }}>
          🔄 Initializing Google Calendar API...
        </p>
      )}
    </div>
  );
};

export default CalendarSync;