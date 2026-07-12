import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import ThemeToggle from '../../components/ThemeToggle';
import './Settings.css';

const sidebarNav = [
  { id: 'dashboard', label: 'Dashboard', icon: 'grid', path: '/dashboard' },
  { id: 'environmental', label: 'Environmental', icon: 'leaf' },
  { id: 'social', label: 'Social', icon: 'users' },
  { id: 'governance', label: 'Governance', icon: 'briefcase' },
  { id: 'gamification', label: 'Gamification', icon: 'award' },
  { id: 'reports', label: 'Reports', icon: 'file-text' },
];

const iconPaths = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  leaf: <><path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75"/></>,
  users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
  briefcase: <><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></>,
  award: <><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></>,
  'file-text': <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>,
};

function Icon({ name, className = '' }) {
  return (
    <svg className={`dash-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {iconPaths[name]}
    </svg>
  );
}

const settingsTabs = [
  { id: 'profile', label: 'User Profile', icon: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></> },
  { id: 'departments', label: 'Departments', icon: <><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></> },
  { id: 'esg', label: 'ESG Configuration', icon: <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></> },
  { id: 'notifications', label: 'Notifications', icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></> },
];

export default function SettingsPage() {
  const { user, fetchProfile, updateProfile, logout } = useAuthStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [saveStatus, setSaveStatus] = useState(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  useEffect(() => {
    if (user) {
      const parts = (user.name || '').split(' ');
      setFirstName(parts[0] || '');
      setLastName(parts.slice(1).join(' ') || '');
      setEmail(user.email || '');
      setPhone(user.phone || '');
      setLocation(user.location || '');
    }
  }, [user]);

  const handleSave = async () => {
    const fullName = [firstName, lastName].filter(Boolean).join(' ');
    const result = await updateProfile({
      name: fullName,
      email,
      phone: phone || undefined,
      location: location || undefined,
    });
    if (result.success) {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus(null), 2500);
    } else {
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="dash">
      <aside className="dash-sidebar">
        <div className="dash-sidebar__top">
          <div className="dash-sidebar__brand">
            <span className="dash-sidebar__brand-name">EcoSphere</span>
            <span className="dash-sidebar__brand-sub">Enterprise ESG</span>
          </div>
        </div>

        <nav className="dash-sidebar__nav">
          {sidebarNav.map((item) => (
            <button
              key={item.id}
              className={`dash-sidebar__item ${item.id !== 'dashboard' ? 'dash-sidebar__item--disabled' : ''}`}
              onClick={() => item.path && navigate(item.path)}
            >
              <Icon name={item.icon} />
              <span className="dash-sidebar__label">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="dash-sidebar__bottom">
          <button className="dash-sidebar__item dash-sidebar__item--active">
            <Icon name="settings" />
            <span className="dash-sidebar__label">Settings</span>
          </button>
        </div>

        {user && (
          <div className="set-sidebar-user">
            <div className="set-sidebar-user__avatar">
              {(user.name || user.email || 'U').charAt(0).toUpperCase()}
            </div>
            <div className="set-sidebar-user__info">
              <span className="set-sidebar-user__name">{user.name || 'User'}</span>
              <span className="set-sidebar-user__role">{user.role || 'Administrator'}</span>
            </div>
          </div>
        )}
      </aside>

      <main className="dash-main">
        <header className="dash-topbar">
          <div className="set-breadcrumb">
            <span>System</span>
            <span className="set-breadcrumb__sep">/</span>
            <span>Configuration</span>
          </div>
          <div className="dash-topbar__right">
            <button className="dash-topbar__icon-btn" title="Notifications">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
            </button>
            <ThemeToggle className="dash-topbar__icon-btn" />
            <div className="dash-profile-wrapper">
              <div className="dash-topbar__avatar" onClick={() => setShowProfileMenu(!showProfileMenu)} title="Profile">
                {(user?.name || user?.email || 'U').charAt(0).toUpperCase()}
              </div>
              {showProfileMenu && (
                <>
                  <div className="dash-profile-overlay" onClick={() => setShowProfileMenu(false)} />
                  <div className="dash-profile-menu">
                    <div className="dash-profile-menu__header">
                      <div className="dash-profile-menu__avatar">
                        {(user?.name || user?.email || 'U').charAt(0).toUpperCase()}
                      </div>
                      <div className="dash-profile-menu__info">
                        <span className="dash-profile-menu__name">{user?.name || 'User'}</span>
                        <span className="dash-profile-menu__email">{user?.email || ''}</span>
                      </div>
                    </div>
                    <div className="dash-profile-menu__divider" />
                    <button className="dash-profile-menu__item" onClick={() => { setShowProfileMenu(false); navigate('/dashboard'); }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
                      Dashboard
                    </button>
                    <div className="dash-profile-menu__divider" />
                    <button className="dash-profile-menu__item dash-profile-menu__item--danger" onClick={handleLogout}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                      Log Out
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <div className="dash-content">
          <div className="dash-content__header">
            <h1 className="dash-content__title">Settings.</h1>
            <p className="dash-content__subtitle">Configure enterprise-wide ESG parameters, department permissions, and notification protocols.</p>
          </div>

          <div className="set-layout">
            <nav className="set-tabs">
              {settingsTabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`set-tab ${activeTab === tab.id ? 'set-tab--active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <svg className="set-tab__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    {tab.icon}
                  </svg>
                  <span className="set-tab__label">{tab.label}</span>
                </button>
              ))}
            </nav>

            <div className="set-panel">
              {activeTab === 'profile' && (
                <div className="set-section">
                  <div className="set-section__header">
                    <div>
                      <h2 className="set-section__title">User Profile</h2>
                      <p className="set-section__desc">Update your personal information and system role.</p>
                    </div>
                    <button
                      className={`set-save-btn ${saveStatus === 'saved' ? 'set-save-btn--saved' : ''}`}
                      onClick={handleSave}
                      disabled={saveStatus === 'saved'}
                    >
                      {saveStatus === 'saved' ? (
                        <><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg> Saved</>
                      ) : (
                        'Save Changes'
                      )}
                    </button>
                  </div>

                  {saveStatus === 'error' && (
                    <div className="set-error">Failed to save. Please try again.</div>
                  )}

                  <div className="set-form-grid">
                    <div className="set-field">
                      <label className="set-field__label">First Name</label>
                      <input
                        className="set-field__input"
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="First Name"
                      />
                    </div>
                    <div className="set-field">
                      <label className="set-field__label">Last Name</label>
                      <input
                        className="set-field__input"
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Last Name"
                      />
                    </div>
                  </div>

                  <div className="set-field set-field--full">
                    <label className="set-field__label">Email Address</label>
                    <input
                      className="set-field__input"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                    />
                  </div>

                  <div className="set-avatar-section">
                    <div className="set-avatar-preview">
                      {(user?.name || 'U').charAt(0).toUpperCase()}
                    </div>
                    <div className="set-avatar-actions">
                      <span className="set-field__label">Avatar Image</span>
                      <div className="set-avatar-links">
                        <label className="set-avatar-link set-avatar-link--blue">
                          Upload New
                          <input type="file" accept="image/*" hidden />
                        </label>
                        <button className="set-avatar-link set-avatar-link--red">Remove</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'departments' && (
                <div className="set-section">
                  <div className="set-section__header">
                    <div>
                      <h2 className="set-section__title">Departments</h2>
                      <p className="set-section__desc">Manage department structures and ESG responsibilities.</p>
                    </div>
                  </div>
                  <div className="set-dept-grid">
                    {['Operations', 'Logistics', 'Manufacturing', 'Research & Dev', 'Finance', 'Human Resources'].map((dept) => (
                      <div key={dept} className="set-dept-card">
                        <div className="set-dept-card__icon">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                        </div>
                        <span className="set-dept-card__name">{dept}</span>
                        <span className="set-dept-card__status">Active</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'esg' && (
                <div className="set-section">
                  <div className="set-section__header">
                    <div>
                      <h2 className="set-section__title">ESG Configuration</h2>
                      <p className="set-section__desc">Configure ESG reporting frameworks and thresholds.</p>
                    </div>
                  </div>
                  <div className="set-esg-list">
                    {[
                      { name: 'GRI Standards', status: true, desc: 'Global Reporting Initiative framework' },
                      { name: 'SASB Metrics', status: true, desc: 'Sustainability Accounting Standards' },
                      { name: 'TCFD Disclosures', status: false, desc: 'Task Force on Climate-related Financial Disclosures' },
                      { name: 'CDP Reporting', status: true, desc: 'Carbon Disclosure Project integration' },
                    ].map((item) => (
                      <div key={item.name} className="set-esg-item">
                        <div>
                          <span className="set-esg-item__name">{item.name}</span>
                          <span className="set-esg-item__desc">{item.desc}</span>
                        </div>
                        <label className="set-toggle">
                          <input type="checkbox" defaultChecked={item.status} />
                          <span className="set-toggle__track" />
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div className="set-section">
                  <div className="set-section__header">
                    <div>
                      <h2 className="set-section__title">Notifications</h2>
                      <p className="set-section__desc">Manage alert preferences and notification channels.</p>
                    </div>
                  </div>
                  <div className="set-esg-list">
                    {[
                      { name: 'Email Alerts', desc: 'Receive ESG updates via email', status: true },
                      { name: 'Compliance Deadlines', desc: 'Reminders for upcoming compliance deadlines', status: true },
                      { name: 'Carbon Spike Alerts', desc: 'Immediate alerts for emission anomalies', status: true },
                      { name: 'Weekly Digest', desc: 'Weekly summary of ESG performance', status: false },
                      { name: 'Audit Notifications', desc: 'Get notified about audit status changes', status: true },
                    ].map((item) => (
                      <div key={item.name} className="set-esg-item">
                        <div>
                          <span className="set-esg-item__name">{item.name}</span>
                          <span className="set-esg-item__desc">{item.desc}</span>
                        </div>
                        <label className="set-toggle">
                          <input type="checkbox" defaultChecked={item.status} />
                          <span className="set-toggle__track" />
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <footer className="dash-footer">
          <div className="dash-footer__left">
            <span className="dash-footer__brand">EcoSphere</span>
            <span className="dash-footer__copy">&copy; 2024 EcoSphere Enterprise. All rights reserved.</span>
          </div>
          <div className="dash-footer__links">
            <Link to="/privacy" className="dash-footer__link">Privacy Policy</Link>
            <Link to="/terms" className="dash-footer__link">Terms of Service</Link>
            <Link to="/help" className="dash-footer__link">Support</Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
