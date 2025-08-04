import React, { useState } from 'react';

const topics = [
  'Pornography',
  'Alcohol',
  'Drugs',
  'Sex',
  'Addiction',
  'Laziness',
  'Something else...',
];

const emergencyEncouragement = {
  verse: "1 Corinthians 10:13",
  message: "No temptation has overtaken you except what is common to mankind. God is faithful...",
  declaration: "I am not a slave to temptation. I am free in Christ.",
  actionPlan: "Pause. Pray. Message a mentor. Go for a walk. Read a verse."
};

const Accountability = () => {
  const [selectedTopic, setSelectedTopic] = useState('');
  const [showContent, setShowContent] = useState(false);
  const [sosActive, setSosActive] = useState(false);

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic);
    setShowContent(true);
  };

  const triggerSOS = () => {
    setSosActive(true);
  };

  return (
    <div
      style={{
        padding: '2rem',
        backgroundColor: '#F8FAF6',
        minHeight: '100vh',
        fontFamily: 'Segoe UI, sans-serif',
      }}
    >
      <h2 style={{ color: '#7B9A7E' }}>🛡️ Daily Accountability</h2>

      {!showContent ? (
        <>
          <h4 style={{ color: '#444' }}>Select an Area to Stay Accountable In:</h4>
          <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {topics.map((topic) => (
              <button
                key={topic}
                onClick={() => handleTopicSelect(topic)}
                style={{
                  padding: '0.8rem 1.5rem',
                  backgroundColor: '#E8D5B7',
                  border: '1px solid #A8C09A',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  color: '#333',
                }}
              >
                {topic}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div
          style={{
            marginTop: '2rem',
            padding: '1.5rem',
            backgroundColor: '#fff',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
          }}
        >
          <h3 style={{ color: '#7B9A7E' }}>Focus Area: {selectedTopic}</h3>
          <p>
            <strong>📖 Scripture:</strong> Romans 6:14 — "For sin shall no longer be your master."
          </p>
          <p>
            <strong>🗣️ Truth Declaration:</strong> "I am not defined by my past. I walk in freedom."
          </p>
          <p>
            <strong>💡 Instead of {selectedTopic.toLowerCase()}, try:</strong>{' '}
            journaling, prayer walk, reading Psalms, calling a friend.
          </p>

          <div style={{ marginTop: '1.5rem' }}>
            <button
              onClick={triggerSOS}
              style={{
                backgroundColor: '#b30000',
                color: '#fff',
                padding: '1rem 2rem',
                fontWeight: 'bold',
                fontSize: '16px',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
              }}
            >
              🚨 I Need Help Now!
            </button>
          </div>

          {sosActive && (
            <div
              style={{
                marginTop: '2rem',
                background: '#f8d7da',
                padding: '1rem 1.5rem',
                borderRadius: '8px',
                border: '1px solid #f5c6cb',
              }}
            >
              <h4>🚨 Emergency Support</h4>
              <p>
                <strong>Scripture:</strong> {emergencyEncouragement.verse}
              </p>
              <p>
                <em>{emergencyEncouragement.message}</em>
              </p>
              <p>
                <strong>Declaration:</strong> {emergencyEncouragement.declaration}
              </p>
              <p>
                <strong>Action Plan:</strong> {emergencyEncouragement.actionPlan}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Accountability;
