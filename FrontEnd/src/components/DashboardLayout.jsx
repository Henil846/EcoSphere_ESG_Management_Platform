import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import ThemeToggle from './ThemeToggle';
import './DashboardLayout.css';

const sidebarNav = [
  { id: 'dashboard', path: '/dashboard', label: 'Dashboard', icon: 'grid', desc: 'Overview of all ESG metrics' },
  { id: 'environmental', path: '/environmental', label: 'Environmental', icon: 'leaf', desc: 'Carbon accounting & emissions' },
  { id: 'social', path: '/social', label: 'Social', icon: 'users', desc: 'Employee participation & CSR' },
  { id: 'governance', path: '/governance', label: 'Governance', icon: 'briefcase', desc: 'Compliance & board oversight' },
  { id: 'gamification', path: '/gamification', label: 'Gamification', icon: 'award', desc: 'Leaderboards & achievements' },
  { id: 'reports', path: '/reports', label: 'Reports', icon: 'file-text', desc: 'Generate & export data' },
  { id: 'settings', path: '/settings', label: 'Settings', icon: 'settings', desc: 'Manage your account' },
  { id: 'help', path: '/help', label: 'Help & Support', icon: 'help', desc: 'Get assistance' }
];

const iconPaths = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  leaf: <><path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75"/></>,
  users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
  briefcase: <><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></>,
  award: <><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></>,
  'file-text': <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>,
  help: <><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></>
};

function Icon({ name, className = '' }) {
  return (
    <svg className={`dash-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {iconPaths[name]}
    </svg>
  );
}

export default function DashboardLayout({ children, searchPlaceholder = "Search ESG data..." }) {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Dropdown States
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showSearchMenu, setShowSearchMenu] = useState(false);
  
  // Search State
  const [searchQuery, setSearchQuery] = useState('');
  
  // Notifications State
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Q3 Emissions report is ready for review', time: '10m ago', read: false },
    { id: 2, text: 'New policy document uploaded by HR', time: '1h ago', read: false },
    { id: 3, text: 'Your Carbon footprint dropped by 2%', time: '1d ago', read: true }
  ]);

  const searchRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };
  
  const unreadCount = notifications.filter(n => !n.read).length;

  const filteredSearch = sidebarNav.filter(item => 
    item.label.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          {sidebarNav.slice(0, 6).map((item) => {
            const isActive = location.pathname.includes(item.path);
            return (
              <button
                key={item.id}
                className={`dash-sidebar__item ${isActive ? 'dash-sidebar__item--active' : ''}`}
                onClick={() => navigate(item.path)}
              >
                <Icon name={item.icon} />
                <span className="dash-sidebar__label">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="dash-sidebar__bottom">
          <button 
            className={`dash-sidebar__item ${location.pathname.includes('/settings') ? 'dash-sidebar__item--active' : ''}`} 
            onClick={() => navigate('/settings')}
          >
            <Icon name="settings" />
            <span className="dash-sidebar__label">Settings</span>
          </button>
        </div>
      </aside>

      <main className="dash-main">
        <header className="dash-topbar">
          
          {/* Search Bar */}
          <div className="dash-topbar__search-wrapper" ref={searchRef}>
            <div className="dash-topbar__search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input 
                type="text" 
                placeholder={searchPlaceholder} 
                className="dash-topbar__search-input" 
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSearchMenu(true);
                }}
                onFocus={() => setShowSearchMenu(true)}
              />
            </div>
            {showSearchMenu && searchQuery.trim() !== '' && (
              <div className="dash-search-menu">
                {filteredSearch.length > 0 ? (
                  filteredSearch.map(item => (
                    <button 
                      key={item.id} 
                      className="dash-search-menu__item"
                      onClick={() => {
                        navigate(item.path);
                        setShowSearchMenu(false);
                        setSearchQuery('');
                      }}
                    >
                      <div className="dash-search-menu__icon"><Icon name={item.icon} /></div>
                      <div className="dash-search-menu__text">
                        <span className="dash-search-menu__title">{item.label}</span>
                        <span className="dash-search-menu__desc">{item.desc}</span>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="dash-search-menu__empty">No results found for "{searchQuery}"</div>
                )}
              </div>
            )}
          </div>

          <div className="dash-topbar__right">
            
            {/* Notifications */}
            <div className="dash-profile-wrapper">
              <button 
                className="dash-topbar__icon-btn" 
                title="Notifications"
                onClick={() => {
                  setShowNotifMenu(!showNotifMenu);
                  setShowProfileMenu(false);
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
                {unreadCount > 0 && <span className="dash-topbar__badge">{unreadCount}</span>}
              </button>
              
              {showNotifMenu && (
                <>
                  <div className="dash-profile-overlay" onClick={() => setShowNotifMenu(false)} />
                  <div className="dash-notif-menu">
                    <div className="dash-notif-menu__header">
                      <span className="dash-notif-menu__title">Notifications</span>
                      {unreadCount > 0 && (
                        <button className="dash-notif-menu__mark" onClick={markAllRead}>Mark all read</button>
                      )}
                    </div>
                    <div className="dash-notif-menu__list">
                      {notifications.length > 0 ? (
                        notifications.map(n => (
                          <div key={n.id} className={`dash-notif-item ${!n.read ? 'dash-notif-item--unread' : ''}`}>
                            <div className="dash-notif-item__dot" />
                            <div className="dash-notif-item__content">
                              <p className="dash-notif-item__text">{n.text}</p>
                              <span className="dash-notif-item__time">{n.time}</span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="dash-search-menu__empty">No notifications</div>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            <ThemeToggle className="dash-topbar__icon-btn" />
            
            {/* Profile Menu */}
            <div className="dash-profile-wrapper">
              <div
                className="dash-topbar__avatar"
                onClick={() => {
                  setShowProfileMenu(!showProfileMenu);
                  setShowNotifMenu(false);
                }}
                title="Profile"
              >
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
                        <span className="dash-profile-menu__email">{user?.email || '—'}</span>
                      </div>
                    </div>
                    <div className="dash-profile-menu__divider" />
                    <button className="dash-profile-menu__item" onClick={() => { setShowProfileMenu(false); navigate('/settings'); }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                      Profile
                    </button>
                    <button className="dash-profile-menu__item" onClick={() => { setShowProfileMenu(false); navigate('/settings'); }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
                      Settings
                    </button>
                    <Link to="/help" className="dash-profile-menu__item" onClick={() => setShowProfileMenu(false)}>
                      <Icon name="help" />
                      Help & Support
                    </Link>
                    <div className="dash-profile-menu__divider" />
                    <button className="dash-profile-menu__item dash-profile-menu__item--danger" onClick={handleLogout}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                      Log Out
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>
        
        <div className="dash-content">
          {children}
        </div>
        
      </main>
    </div>
  );
}
