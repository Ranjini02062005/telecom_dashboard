import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { OrderProvider } from './context/OrderContext';
import { DashboardProvider } from './context/DashboardContext';
import DashboardPage from './pages/DashboardPage';
import DashboardConfig from './pages/DashboardConfig';
import CustomerOrders from './pages/CustomerOrders';
import './styles/global.css';

const NAV = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1" y="1" width="7" height="7" rx="2" fill="currentColor" opacity=".9"/>
        <rect x="10" y="1" width="7" height="4" rx="2" fill="currentColor" opacity=".6"/>
        <rect x="1" y="10" width="7" height="7" rx="2" fill="currentColor" opacity=".6"/>
        <rect x="10" y="7" width="7" height="10" rx="2" fill="currentColor" opacity=".4"/>
      </svg>
    ),
  },
  {
    to: '/orders',
    label: 'Customer Orders',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="3" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <path d="M2 7h14" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M6 3V1M12 3V1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M5 11h3M5 13.5h5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
];

function Sidebar() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <aside style={{
      width: 'var(--sidebar-w)',
      background: 'rgba(10,10,26,0.95)',
      backdropFilter: 'blur(20px)',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex', flexDirection: 'column',
      position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ padding: '24px 20px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
          {/* Animated logo mark */}
          <div style={{
            width: 40, height: 40, borderRadius: 12,
            background: 'linear-gradient(135deg, #00f5a0, #00d9f5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 20px rgba(0,245,160,0.4)',
            animation: 'pulse-glow 3s ease-in-out infinite',
            flexShrink: 0,
          }}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M3 16L8 10L12 13L19 6" stroke="#0a0a1a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="19" cy="6" r="2.5" fill="#0a0a1a"/>
            </svg>
          </div>
          <div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 17, fontWeight: 800,
              background: 'linear-gradient(135deg, #00f5a0, #00d9f5)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.02em',
            }}>TelecomDash</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Analytics Pro</div>
          </div>
        </div>
        {/* Live clock */}
        <div style={{
          marginTop: 12, padding: '6px 12px',
          background: 'rgba(0,245,160,0.06)',
          border: '1px solid rgba(0,245,160,0.12)',
          borderRadius: 8,
          fontFamily: 'var(--font-mono)', fontSize: 12,
          color: 'rgba(0,245,160,0.7)',
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00f5a0', display: 'inline-block', animation: 'pulse-glow 2s infinite' }}></span>
          {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </div>
      </div>

      {/* Nav label */}
      <div style={{ padding: '0 20px 10px', fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
        Navigation
      </div>

      {/* Nav items */}
      <nav style={{ padding: '0 12px', flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
        {NAV.map(({ to, label, icon }, i) => (
          <NavLink key={to} to={to} style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '11px 14px', borderRadius: 10,
            textDecoration: 'none', fontSize: 13,
            fontFamily: 'var(--font-display)', fontWeight: 600,
            background: isActive ? 'linear-gradient(135deg, rgba(0,245,160,0.15), rgba(0,217,245,0.08))' : 'transparent',
            color: isActive ? '#00f5a0' : 'rgba(255,255,255,0.5)',
            border: isActive ? '1px solid rgba(0,245,160,0.2)' : '1px solid transparent',
            transition: 'all 0.2s',
            animation: `slideRight 0.4s cubic-bezier(0.16,1,0.3,1) ${0.1 + i * 0.05}s both`,
            boxShadow: isActive ? '0 4px 20px rgba(0,245,160,0.1)' : 'none',
          })}>
            {icon}
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Bottom info */}
      <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'linear-gradient(135deg, #7c3aed, #00d9f5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 700, color: '#fff', flexShrink: 0,
          }}>H</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>Halleyx</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>Challenge II · 2026</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <OrderProvider>
        <DashboardProvider>
          <div style={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar />
            <main style={{ marginLeft: 'var(--sidebar-w)', flex: 1, minHeight: '100vh', position: 'relative', zIndex: 1 }}>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/dashboard/configure" element={<DashboardConfig />} />
                <Route path="/orders" element={<CustomerOrders />} />
              </Routes>
            </main>
          </div>
        </DashboardProvider>
      </OrderProvider>
    </BrowserRouter>
  );
}