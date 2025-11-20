import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import VoterScanPage from './pages/VoterScanPage';
import './App.css';

function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  const handleAdminLogin = (credentials) => {
    // Mock admin login - for prototype only
    if (credentials.username === 'admin' && credentials.password === 'admin123') {
      setIsAdminLoggedIn(true);
    } else {
      return false;
    }
    return true;
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
  };

  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={<LoginPage onLogin={handleAdminLogin} />} 
        />
        <Route 
          path="/admin" 
          element={isAdminLoggedIn ? <AdminDashboard onLogout={handleAdminLogout} /> : <Navigate to="/" />} 
        />
        <Route 
          path="/voter" 
          element={<VoterScanPage />} 
        />
      </Routes>
    </Router>
  );
}

export default App;
