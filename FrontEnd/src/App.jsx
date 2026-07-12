import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import useAuthStore from './store/authStore';
import LoginPage from './pages/Auth/LoginPage';
import SignupPage from './pages/Auth/SignupPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import EnvironmentalPage from './pages/Environmental/EnvironmentalPage';
import SocialPage from './pages/Social/SocialPage';
import GovernancePage from './pages/Governance/GovernancePage';
import GamificationPage from './pages/Gamification/GamificationPage';
import ReportsPage from './pages/Reports/ReportsPage';
import HelpPage from './pages/Help/HelpPage';
import LegalPage from './pages/Legal/LegalPage';
import SettingsPage from './pages/Settings/SettingsPage';

// Redirect authenticated users away from auth pages
function GuestRoute({ children }) {
  const user = useAuthStore((s) => s.user);
  return user ? <Navigate to="/dashboard" replace /> : children;
}

// Protect routes that require authentication
function ProtectedRoute({ children }) {
  const user = useAuthStore((s) => s.user);
  return user ? children : <Navigate to="/login" replace />;
}

function App() {
  const fetchProfile = useAuthStore((s) => s.fetchProfile);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    fetchProfile().finally(() => setIsInitializing(false));
  }, [fetchProfile]);

  if (isInitializing) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: 'var(--bg-secondary)' }}>
        <div style={{ width: '40px', height: '40px', border: '3px solid var(--border)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={
          <GuestRoute><LoginPage /></GuestRoute>
        } />
        <Route path="/signup" element={
          <GuestRoute><SignupPage /></GuestRoute>
        } />
        <Route path="/dashboard" element={
          <ProtectedRoute><DashboardPage /></ProtectedRoute>
        } />
        <Route path="/environmental" element={
          <ProtectedRoute><EnvironmentalPage /></ProtectedRoute>
        } />
        <Route path="/social" element={
          <ProtectedRoute><SocialPage /></ProtectedRoute>
        } />
        <Route path="/governance" element={
          <ProtectedRoute><GovernancePage /></ProtectedRoute>
        } />
        <Route path="/gamification" element={
          <ProtectedRoute><GamificationPage /></ProtectedRoute>
        } />
        <Route path="/reports" element={
          <ProtectedRoute><ReportsPage /></ProtectedRoute>
        } />
        <Route path="/settings" element={
          <ProtectedRoute><SettingsPage /></ProtectedRoute>
        } />

        {/* Public pages */}
        <Route path="/help" element={<HelpPage />} />
        <Route path="/privacy" element={<LegalPage />} />
        <Route path="/terms" element={<LegalPage />} />
        <Route path="/security" element={<LegalPage />} />

        {/* Redirect root to dashboard if logged in, else login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
