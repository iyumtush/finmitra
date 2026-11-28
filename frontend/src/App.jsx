import React, { useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import AuthPage from './components/auth/AuthPage';
import DashboardPage from './pages/DashboardPage';

// ─── Backend Auto-Wakeup & Keep-Alive ───
// Automatically pings the Render backend as soon as any user visits the website
// to trigger cold-start warm-up in the background, and keeps it alive every 10 mins.
function useBackendKeepAlive() {
  useEffect(() => {
    const pingBackend = async () => {
      try {
        await fetch('/api/auth/login', {
          method: 'GET',
          cache: 'no-store',
          keepalive: true
        });
      } catch (e) {
        // Silent background wake-up attempt
      }
    };

    // 1. Immediate background wake-up ping on page load
    pingBackend();

    // 2. Periodic keep-alive ping every 10 minutes (Render free tier sleeps after 15 mins)
    const interval = setInterval(pingBackend, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);
}

function MainApp() {
  useBackendKeepAlive();
  const { user, token } = useAuth();

  if (!token || !user) {
    return <AuthPage />;
  }

  return <DashboardPage />;
}

// FinMitra Main Application Entry Point
export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <MainApp />
      </AuthProvider>
    </ThemeProvider>
  );
}
