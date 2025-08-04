import React, { useState } from 'react';

const sosVerses = [
  {
    verse: "1 Corinthians 10:13",
    text: "God is faithful; He will not let you be tempted beyond what you can bear.",
    action: "Pause. Take 5 deep breaths. You're stronger than this moment.",
  },
  {
    verse: "Psalm 34:17",
    text: "The righteous cry out, and the Lord hears them; He delivers them from all their troubles.",
    action: "Speak to someone you trust or message your mentor right now.",
  },
  {
    verse: "Isaiah 41:10",
    text: "Do not fear, for I am with you; do not be dismayed, for I am your God.",
    action: "Say this out loud: I am not alone. I am loved. I will overcome.",
  },
];

const SOS = () => {
  const [sos, setSos] = useState(null);

  const triggerSOS = () => {
    const random = sosVerses[Math.floor(Math.random() * sosVerses.length)];
    setSos(random);
  };

  return (
    <div
      style={{
        padding: '2rem',
        textAlign: 'center',
        backgroundColor: '#F8FAF6',
        minHeight: '100vh',
        fontFamily: 'Segoe UI, sans-serif',
      }}
    >
      <h2 style={{ color: '#7B9A7E' }}>🚨 Emergency SOS</h2>
      <p style={{ color: '#444' }}>
        If you're struggling right now, press the button below.
      </p>

      <button
        onClick={triggerSOS}
        style={{
          marginTop: '2rem',
          padding: '1.5rem 3rem',
          fontSize: '20px',
          backgroundColor: '#ff4d4f',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
        }}
      >
        I Need Help Now
      </button>

      {sos && (
        <div
          style={{
            marginTop: '2rem',
            padding: '1.5rem',
            backgroundColor: '#E8D5B7',
            border: '1px solid #A8C09A',
            borderRadius: '12px',
            textAlign: 'left',
            maxWidth: '600px',
            marginInline: 'auto',
            color: '#333',
          }}
        >
          <h3 style={{ color: '#7B9A7E' }}>📖 {sos.verse}</h3>
          <p style={{ fontSize: '16px', marginBottom: '1rem' }}>{sos.text}</p>
          <hr style={{ borderColor: '#ccc' }} />
          <h4 style={{ marginTop: '1rem' }}>✅ Action Plan</h4>
          <p>{sos.action}</p>

          <h4 style={{ marginTop: '1rem' }}>👥 Reach Out</h4>
          <p>
            You can contact your accountability partner or mentor.
            <br />
            <em>(This feature will be available in the full version.)</em>
          </p>
        </div>
      )}
    </div>
  );
};

export default SOS;

