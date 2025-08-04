import React, { useState } from 'react';

const topics = [
  'Dealing with Stress',
  'Overcoming Fear',
  'Conquering Depression',
  'Relationships',
  'Healing',
  'Purpose & Calling',
  'Anxiety',
  'Something else...',
];

const Devotion = () => {
  const [selectedTopic, setSelectedTopic] = useState('');
  const [showContent, setShowContent] = useState(false);

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic);
    setShowContent(true);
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
      <h2 style={{ color: '#7B9A7E' }}>📖 Daily Devotion</h2>

      {!showContent ? (
        <>
          <h4 style={{ color: '#444' }}>Select a Topic:</h4>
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
            maxWidth: '600px',
            marginInline: 'auto',
          }}
        >
          <h3 style={{ color: '#7B9A7E' }}>Topic: {selectedTopic}</h3>

          <div style={{ marginTop: '1.5rem', color: '#333' }}>
            <p><strong>📜 Scripture:</strong> Philippians 4:6-7</p>
            <p style={{ fontStyle: 'italic' }}>
              "Do not be anxious about anything, but in every situation, by prayer and petition..."
            </p>

            <p><strong>🙏 Prayer:</strong> "Lord, help me release my anxieties and trust in You."</p>

            <p><strong>🗣️ Declaration:</strong> "God is my refuge, and I will not be shaken."</p>

            <p><strong>🎥 Video:</strong></p>
            <div style={{ marginTop: '1rem' }}>
              <iframe
                width="100%"
                height="215"
                src="https://www.youtube.com/embed/Z9oC2bJdOnA"
                title="Devotion Video"
                frameBorder="0"
                allowFullScreen
                style={{ borderRadius: '8px' }}
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Devotion;
