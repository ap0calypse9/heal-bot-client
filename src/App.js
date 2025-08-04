import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Devotion from './pages/Devotion';
import Prayer from './pages/Prayer';
import Meditation from './pages/Meditation';
import Accountability from './pages/Accountability';
import JustChat from './pages/JustChat';
import CalendarSync from './pages/CalendarSync';
import Dashboard from './pages/Dashboard';
import SOS from './pages/SOS';
import InspirationFeed from './pages/InspirationFeed';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/devotion" element={<Devotion />} />
        <Route path="/prayer" element={<Prayer />} />
        <Route path="/meditation" element={<Meditation />} />
        <Route path="/accountability" element={<Accountability />} />
        <Route path="/just-chat" element={<JustChat />} />
        <Route path="/calendar" element={<CalendarSync />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/sos" element={<SOS />} />
        <Route path="/inspiration" element={<InspirationFeed />} />
      </Routes>
    </Router>
  );
}

export default App;
