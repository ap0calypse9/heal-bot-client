import React, { useEffect, useState } from 'react';

const Dashboard = () => {
  const [progress, setProgress] = useState([]);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('dscpl-progress');
    const paused = localStorage.getItem('dscpl-paused');

    if (saved) {
      setProgress(JSON.parse(saved));
    } else {
      const initial = Array(7).fill(false);
      setProgress(initial);
      localStorage.setItem('dscpl-progress', JSON.stringify(initial));
    }

    if (paused === 'true') {
      setIsPaused(true);
    }
  }, []);

  const togglePause = () => {
    const newPaused = !isPaused;
    setIsPaused(newPaused);
    localStorage.setItem('dscpl-paused', newPaused.toString());
  };

  const markTodayAsDone = () => {
    const today = new Date().getDay();
    const updated = [...progress];
    updated[today] = true;
    setProgress(updated);
    localStorage.setItem('dscpl-progress', JSON.stringify(updated));
  };

  const resetProgress = () => {
    const cleared = Array(7).fill(false);
    setProgress(cleared);
    setIsPaused(false);
    localStorage.setItem('dscpl-progress', JSON.stringify(cleared));
    localStorage.setItem('dscpl-paused', 'false');
  };

  const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div
      style={{
        padding: '2rem',
        backgroundColor: '#f5f5f5',
        minHeight: '100vh',
        fontFamily: 'Segoe UI, sans-serif',
      }}
    >
      <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>
        📊 Your Spiritual Progress Dashboard
      </h2>
      <p style={{ textAlign: 'center', fontSize: '18px' }}>
        Status: <strong>{isPaused ? '⏸ Paused' : '✅ Active'}</strong>
      </p>

      <div
        style={{
          display: 'flex',
          gap: '1rem',
          marginTop: '2rem',
          justifyContent: 'center',
          flexWrap: 'wrap',
        }}
      >
        {progress.map((done, index) => (
          <div
            key={index}
            style={{
              padding: '1rem',
              borderRadius: '10px',
             background: done ? '#A8C09A' : '#E8D5B7',
              border: '1px solid #ccc',
              textAlign: 'center',
              minWidth: '80px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
            }}
          >
            <strong>{weekday[index]}</strong>
            <div style={{ marginTop: '0.5rem', fontSize: '20px' }}>
              {done ? '✔️' : '❌'}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '3rem', textAlign: 'center' }}>
        <button onClick={markTodayAsDone} style={btnStyle}>✅ Mark Today Complete</button>
        <button onClick={togglePause} style={btnStyle}>
          {isPaused ? '▶️ Resume Program' : '⏸ Pause Program'}
        </button>
        <button onClick={resetProgress} style={btnStyle}>🔁 Reset Program</button>
      </div>
    </div>
  );
};

// same logic, just updated colors below:
const btnStyle = {
  margin: '10px',
  padding: '1rem 2rem',
  fontSize: '16px',
  borderRadius: '8px',
  border: 'none',
  backgroundColor: '#7B9A7E',
  color: '#fff',
  boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
  cursor: 'pointer',
};


export default Dashboard;
