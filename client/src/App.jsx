import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import Auth from './pages/Auth';
import InputForm from './pages/InputForm';
import Dashboard from './pages/Dashboard';
import MockTest from './pages/MockTest';
import PrepHub from './pages/PrepHub';

function NavBar() {
  const location = useLocation();
  if (location.pathname === '/') return null; // No nav on login page

  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, width: '100%', padding: '1.5rem 3rem', display: 'flex', alignItems: 'center', gap: '2rem', zIndex: 50, background: 'linear-gradient(to bottom, rgba(11,15,25,0.95) 0%, transparent 100%)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div style={{ fontWeight: '800', fontSize: '1.2rem', color: 'var(--primary)', marginRight: '2rem' }}>PlacementPro</div>
      <Link to="/form" style={{ color: location.pathname === '/form' ? 'var(--primary)' : 'var(--text-main)', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }}>Analysis Form</Link>
      <Link to="/test" style={{ color: location.pathname === '/test' ? 'var(--primary)' : 'var(--text-main)', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }}>Mock Test</Link>
      <Link to="/prep" style={{ color: location.pathname === '/prep' ? 'var(--primary)' : 'var(--text-main)', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }}>Prep Hub</Link>
      <Link to="/dashboard" style={{ color: location.pathname === '/dashboard' ? 'var(--primary)' : 'var(--text-main)', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }}>Dashboard</Link>
      <div style={{ flexGrow: 1 }} />
      <span style={{ color: 'var(--danger)', cursor: 'pointer', fontWeight: '500' }} onClick={() => { localStorage.clear(); window.location.href = '/'; }}>Logout</span>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <NavBar />
        <Routes>
          <Route path="/" element={<Auth />} />
          <Route path="/form" element={<InputForm />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/test" element={<MockTest />} />
          <Route path="/prep" element={<PrepHub />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
export default App;
