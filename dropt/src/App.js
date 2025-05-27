import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Globe from './components/Globe';
import Profile from './pages/Profile';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Globe />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
