import React, { useState, useEffect, useRef } from 'react';

const topics = [
  'Peace',
  "God's Presence",
  'Strength',
  'Wisdom',
  'Faith',
  'Something else...',
];

const breathingPhases = [
  { name: 'Inhale', duration: 4 },
  { name: 'Hold', duration: 4 },
  { name: 'Exhale', duration: 6 }
];

const Meditation = () => {
  const [selectedTopic, setSelectedTopic] = useState('');
  const [showContent, setShowContent] = useState(false);

  const [phaseIndex, setPhaseIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(breathingPhases[0].duration);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic);
    setShowContent(true);
  };

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            // Move to next phase
            setPhaseIndex((prevPhase) => {
              const nextPhase = (prevPhase + 1) % breathingPhases.length;
              return nextPhase;
            });
            // Return the duration of the next phase
            const nextPhaseIndex = (phaseIndex + 1) % breathingPhases.length;
            return breathingPhases[nextPhaseIndex].duration;
          }
          return prevTime - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, phaseIndex]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setPhaseIndex(0);
    setTimeLeft(breathingPhases[0].duration);
  };

  const currentPhase = breathingPhases[phaseIndex];
  const progress = ((currentPhase.duration - timeLeft) / currentPhase.duration) * 100;

  return (
    <div style={{ padding: '2rem', background: '#F8FAF6', minHeight: '100vh', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <h2 style={{ color: '#7B9A7E', textAlign: 'center', marginBottom: '2rem' }}>🧘 Daily Meditation</h2>

      {!showContent ? (
        <>
          <h4 style={{ color: '#444', textAlign: 'center', marginBottom: '1.5rem' }}>Select a Meditation Topic:</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
            {topics.map((topic) => (
              <button
                key={topic}
                onClick={() => handleTopicSelect(topic)}
                style={{
                  padding: '12px 24px',
                  borderRadius: '16px',
                  border: '2px solid #A8C09A',
                  backgroundColor: '#E8D5B7',
                  cursor: 'pointer',
                  fontSize: '16px',
                  transition: 'all 0.3s ease',
                  color: '#5a5a5a',
                  fontWeight: '500',
                }}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = '#A8C09A';
                  e.target.style.color = 'white';
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = '#E8D5B7';
                  e.target.style.color = '#5a5a5a';
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                {topic}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h3 style={{ color: '#7B9A7E', textAlign: 'center', marginBottom: '1.5rem' }}>
            Topic: {selectedTopic}
          </h3>

          <div style={{ 
            backgroundColor: 'white', 
            padding: '1.5rem', 
            borderRadius: '16px', 
            marginBottom: '2rem',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
          }}>
            <p style={{ color: '#444', marginBottom: '1rem' }}>
              <strong>📖 Scripture:</strong> Psalm 46:10 — <em>"Be still and know that I am God."</em>
            </p>

            <div>
              <p style={{ marginBottom: '0.5rem' }}><strong>🧠 Reflect:</strong></p>
              <ul style={{ color: '#666', lineHeight: '1.6' }}>
                <li>What does this reveal about God?</li>
                <li>How can I live this out today?</li>
              </ul>
            </div>
          </div>

          {/* Breathing Timer */}
          <div
            style={{
              backgroundColor: 'white',
              padding: '3rem',
              borderRadius: '24px',
              textAlign: 'center',
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
              marginBottom: '2rem',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Progress bar */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              height: '4px',
              backgroundColor: '#7B9A7E',
              width: `${progress}%`,
              transition: 'width 1s linear'
            }}></div>

            <div style={{
              fontSize: '24px',
              color: '#7B9A7E',
              marginBottom: '1rem',
              fontWeight: '600'
            }}>
              🌬️ {currentPhase.name}
            </div>
            
            <div style={{
              fontSize: '72px',
              fontWeight: 'bold',
              color: '#7B9A7E',
              marginBottom: '1rem',
              fontFamily: 'system-ui',
              lineHeight: '1'
            }}>
              {timeLeft}
            </div>
            
            <div style={{
              fontSize: '16px',
              color: '#666',
              opacity: 0.8
            }}>
              seconds
            </div>
          </div>

          {/* Control Buttons */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '12px',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={handleStart}
              style={controlBtnStyle('#7B9A7E', !isRunning)}
              disabled={isRunning}
            >
              ▶️ Start
            </button>
            <button
              onClick={handlePause}
              style={controlBtnStyle('#E8D5B7', isRunning)}
              disabled={!isRunning}
            >
              ⏸ Pause
            </button>
            <button
              onClick={handleReset}
              style={controlBtnStyle('#FF6B9D', true)}
            >
              ⏹ Reset
            </button>
          </div>

          {/* Back button */}
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button
              onClick={() => {
                setShowContent(false);
                handleReset();
              }}
              style={{
                background: 'none',
                border: '2px solid #A8C09A',
                color: '#7B9A7E',
                padding: '8px 16px',
                borderRadius: '12px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              ← Back to Topics
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const controlBtnStyle = (bg, enabled) => ({
  padding: '12px 24px',
  fontSize: '16px',
  borderRadius: '16px',
  border: 'none',
  backgroundColor: enabled ? bg : '#ccc',
  color: '#fff',
  cursor: enabled ? 'pointer' : 'not-allowed',
  minWidth: '100px',
  fontWeight: '500',
  transition: 'all 0.3s ease',
  opacity: enabled ? 1 : 0.6,
  transform: 'translateY(0)',
  boxShadow: enabled ? '0 4px 12px rgba(0,0,0,0.15)' : 'none'
});

export default Meditation;