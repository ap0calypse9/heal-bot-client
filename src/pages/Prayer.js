import React, { useState } from 'react';

const topics = [
  'Personal Growth',
  'Healing',
  'Family/Friends',
  'Forgiveness',
  'Finances',
  'Work/Career',
  'Something else...',
];

const Prayer = () => {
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
      <h2 style={{ color: '#7B9A7E' }}>🙏 Daily Prayer</h2>

      {!showContent ? (
        <>
          <h4 style={{ color: '#444' }}>Select a Prayer Topic:</h4>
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
            <p><strong>🕊️ Adoration:</strong> "God, You are mighty, faithful, and full of love."</p>
            <p><strong>🧎 Confession:</strong> "Forgive me for the times I doubted You or hurt others."</p>
            <p><strong>🙏 Thanksgiving:</strong> "Thank You for every breath, every blessing, and Your mercy."</p>
            <p><strong>📩 Supplication:</strong> "Help me grow in this area: {selectedTopic}. Give me strength and guidance."</p>

            <p style={{ marginTop: '1rem', backgroundColor: '#FFF8E6', padding: '1rem', borderRadius: '8px' }}>
              <strong>💡 Prayer Prompt:</strong> Take a minute to pray for someone who hurt you or for wisdom in a difficult situation.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Prayer;
