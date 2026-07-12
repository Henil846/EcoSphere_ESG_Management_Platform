import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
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
