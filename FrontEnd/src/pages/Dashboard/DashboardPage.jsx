import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import './Dashboard.css';

export default function DashboardPage() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <Link to="/" className="dashboard-header__logo">EcoSphere</Link>
        <nav className="dashboard-header__nav">
          <span className="dashboard-header__user">
            {user?.email || 'User'}
          </span>
          <button
            className="dashboard-header__logout"
            onClick={handleLogout}
          >
            Logout
          </button>
        </nav>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-welcome">
          <p className="dashboard-welcome__subtitle">Workspace</p>
          <h1 className="dashboard-welcome__title">
            Welcome to your<br />workspace.
          </h1>
          <p className="dashboard-welcome__text">
            You are successfully authenticated. This is your dashboard — it will be built out with your application features.
          </p>
          <div className="dashboard-welcome__meta">
            <div className="dashboard-meta-item">
              <span className="dashboard-meta-item__label">User ID</span>
              <span className="dashboard-meta-item__value">{user?.id || '—'}</span>
            </div>
            <div className="dashboard-meta-item">
              <span className="dashboard-meta-item__label">Email</span>
              <span className="dashboard-meta-item__value">{user?.email || '—'}</span>
            </div>
            <div className="dashboard-meta-item">
              <span className="dashboard-meta-item__label">Role</span>
              <span className="dashboard-meta-item__value">{user?.role || '—'}</span>
            </div>
          </div>
        </div>
      </main>

      <footer className="dashboard-footer">
        <span className="dashboard-footer__copy">
          © 2024 EcoSphere Intelligence Redefined.
        </span>
      </footer>
    </div>
  );
}
