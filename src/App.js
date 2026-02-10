import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css'; // ✅ Import the styles

// --- Import Components ---
import Home from './components/Home';                 
import LoginRegister from './components/LoginRegister'; 
import DoctorLogin from './components/DoctorLogin';     
import AdminLogin from './components/AdminLogin';       
import PatientDashboard from './components/PatientDashboard';
import DoctorDashboard from './components/DoctorDashboard'; 
import AdminDashboard from './components/AdminDashboard';

// --- Protected Route Wrapper ---
const ProtectedRoute = ({ user, children }) => {
  if (!user) {
    return <Navigate to="/" replace />; 
  }
  return children;
};

// --- Main App Component ---
function App() {
  // Load user from localStorage to persist login
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("hospital_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Login Handler
  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("hospital_user", JSON.stringify(userData));
  };

  // Logout Handler
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("hospital_user");
    window.location.href = "/"; 
  };

  return (
    <Router>
      <div className="app-wrapper">
        
        {/* ✅ NAVBAR (Only visible when logged in) */}
        {user && (
            <nav className="navbar">
              <div className="nav-brand">
                {/* 🖼️ YOUR NEW LOGO HERE */}
               
                <div className="brand-text">
                  <span className="brand-title">Smart Queue</span>
                  <span className="brand-subtitle">Management System</span>
                </div>
              </div>

              <div className="nav-user">
                <div className="user-info">
                  <span className="user-name">Welcome, {user.name}</span>
                  <span className="user-role">{user.role}</span>
                </div>
                
                <button onClick={handleLogout} className="btn-logout">
                  Logout
                </button>
              </div>
            </nav>
        )}

        {/* --- ROUTES --- */}
        <div className={user ? "content-padded" : "content-full"}>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/patient-login" element={
              !user ? <LoginRegister onLoginSuccess={handleLogin} /> : <Navigate to="/dashboard" replace />
            } />

            <Route path="/doctor-login" element={
              !user ? <DoctorLogin setUser={handleLogin} /> : <Navigate to="/dashboard" replace />
            } />

            <Route path="/admin-login" element={
              !user ? <AdminLogin onLoginSuccess={handleLogin} /> : <Navigate to="/dashboard" replace />
            } />

            <Route path="/dashboard" element={
              <ProtectedRoute user={user}>
                {/* Role-Based Dashboard Rendering */}
                {user?.role === 'ADMIN' && <AdminDashboard user={user} />}
                {user?.role === 'DOCTOR' && <DoctorDashboard user={user} onLogout={handleLogout} />}
                {user?.role === 'PATIENT' && <PatientDashboard user={user} onLogout={handleLogout} />}
              </ProtectedRoute>
            } />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;