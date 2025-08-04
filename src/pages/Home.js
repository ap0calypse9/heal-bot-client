import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const handleSelect = (option) => {
    if (option === 'Daily Devotion') navigate('/devotion');
    else if (option === 'Daily Prayer') navigate('/prayer');
    else if (option === 'Daily Meditation') navigate('/meditation');
    else if (option === 'Daily Accountability') navigate('/accountability');
    else if (option === 'Just Chat') navigate('/just-chat');
    else if (option === 'Calendar Sync') navigate('/calendar');
    else if (option === 'Dashboard') navigate('/dashboard');
    else if (option === 'SOS Support') navigate('/sos');
    else if (option === 'Inspiration Feed') navigate('/inspiration');
  };

  const triggerNotification = () => {
    if ('Notification' in window) {
      Notification.requestPermission().then((perm) => {
        if (perm === 'granted') {
          new Notification("🌅 Time for today's devotional!", {
            body: 'Tap to open DSCPL and begin your journey.',
          });
        }
      });
    }
  };

  return (
    <div
      style={{
        textAlign: 'center',
        padding: '3rem',
        backgroundColor: '#F8FAF6',
        minHeight: '100vh',
        fontFamily: 'Segoe UI, sans-serif',
      }}
    >
      <h1 style={{ fontSize: '2rem', color: '#7B9A7E', marginBottom: '2rem' }}>
        What do you need today?
      </h1>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
        {[
          'Daily Devotion',
          'Daily Prayer',
          'Daily Meditation',
          'Daily Accountability',
          'Just Chat',
          'Calendar Sync',
          'Dashboard',
          'SOS Support',
          'Inspiration Feed',
        ].map((item) => (
          <button
            key={item}
            onClick={() => handleSelect(item)}
            style={{
              padding: '1rem 2rem',
              fontSize: '16px',
              borderRadius: '8px',
              border: '1px solid #A8C09A',
              backgroundColor: '#E8D5B7',
              color: '#333',
              boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
              minWidth: '200px',
              transition: '0.2s',
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = '#A8C09A')}
            onMouseOut={(e) => (e.target.style.backgroundColor = '#E8D5B7')}
          >
            {item}
          </button>
        ))}
      </div>

      <div style={{ marginTop: '3rem' }}>
        <button
          onClick={triggerNotification}
          style={{
            padding: '1rem 2rem',
            fontSize: '16px',
            borderRadius: '8px',
            backgroundColor: '#7B9A7E',
            color: '#fff',
            border: 'none',
          }}
        >
          🔔 Test Reminder Notification
        </button>
      </div>
    </div>
  );
};

export default Home;
