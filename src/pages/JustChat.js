import React, { useState } from 'react';
import axios from 'axios';

const JustChat = () => {
  const [input, setInput] = useState('');
  const [chat, setChat] = useState([]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();

    setChat([...chat, { sender: 'user', text: userMsg }]);
    setInput('');

    try {
      const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/chat`, {
        userMessage: userMsg,
      });
      const reply = res.data.reply;
      setChat((prev) => [...prev, { sender: 'bot', text: reply }]);
    } catch (err) {
      setChat((prev) => [
        ...prev,
        { sender: 'bot', text: 'Error talking to AI agent. Try again.' },
      ]);
    }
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
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#7B9A7E' }}>💬 Just Chat</h2>

      <div
        style={{
          border: '1px solid #A8C09A',
          padding: '1rem',
          height: '350px',
          overflowY: 'auto',
          backgroundColor: '#fff',
          borderRadius: '8px',
          boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
        }}
      >
        {chat.map((msg, index) => (
          <div
            key={index}
            style={{
              textAlign: msg.sender === 'user' ? 'right' : 'left',
              margin: '0.75rem 0',
            }}
          >
            <span
              style={{
                background: msg.sender === 'user' ? '#A8C09A' : '#E8D5B7',
                padding: '0.5rem 1rem',
                borderRadius: '12px',
                display: 'inline-block',
                maxWidth: '75%',
              }}
            >
              <b>{msg.sender === 'user' ? 'You' : 'DSCPL'}:</b> {msg.text}
            </span>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Say something..."
          style={{
            width: '60%',
            padding: '0.6rem',
            borderRadius: '8px',
            border: '1px solid #ccc',
            fontSize: '16px',
            outline: 'none',
          }}
        />
        <button
          onClick={handleSend}
          style={{
            marginLeft: '1rem',
            padding: '0.6rem 1.2rem',
            fontSize: '16px',
            borderRadius: '8px',
            backgroundColor: '#7B9A7E',
            color: '#fff',
            border: 'none',
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default JustChat;

