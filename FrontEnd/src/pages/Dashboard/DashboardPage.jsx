import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import ThemeToggle from '../../components/ThemeToggle';
import './Dashboard.css';

const sidebarNav = [
  { id: 'dashboard', label: 'Dashboard', icon: 'grid' },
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
  logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
};

function Icon({ name, className = '' }) {
  return (
    <svg className={`dash-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {iconPaths[name]}
    </svg>
  );
}

const statCards = [
  { icon: <><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></>, label: 'Environmental Score', value: '82.4', change: '+2.4%', up: true },
  { icon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>, label: 'Social Score', value: '76.1', change: '-0.8%', up: false },
  { icon: <><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></>, label: 'Governance Score', value: '94.8', change: '+1.2%', up: true },
  { icon: <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>, label: 'Overall ESG Score', value: '84.4', change: '+0.5%', up: true },
];

const deptCompliance = [
  { name: 'Operations', value: 98, color: '#2563eb' },
  { name: 'Logistics', value: 84, color: '#2563eb' },
  { name: 'Manufacturing', value: 72, color: '#2563eb' },
  { name: 'Research & Dev', value: 91, color: '#2563eb' },
];

const recentActivities = [
  { icon: 'check', action: 'Q3 Environmental Audit Verified', meta: '2 hours ago â€¢ Systems Admin' },
  { icon: 'alert', action: 'Carbon Spike Detected - Region 4', meta: '5 hours ago â€¢ IoT Monitor' },
  { icon: 'user', action: 'New Social Impact Partner Added', meta: 'Yesterday â€¢ ESG Director' },
];

const chartPoints = [
  { x: 0, y: 65 }, { x: 1, y: 58 }, { x: 2, y: 62 }, { x: 3, y: 55 },
  { x: 4, y: 48 }, { x: 5, y: 52 }, { x: 6, y: 45 }, { x: 7, y: 38 },
  { x: 8, y: 55 }, { x: 9, y: 68 }, { x: 10, y: 62 }, { x: 11, y: 58 },
];

function EmissionChart() {
  const w = 460, h = 180, px = 40, py = 20;
  const cw = w - px * 2, ch = h - py * 2;
  const maxY = 80;
  const pts = chartPoints.map((p, i) => ({
    x: px + (i / 11) * cw,
    y: py + ((maxY - p.y) / maxY) * ch,
  }));

  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const cx1 = pts[i].x + (pts[i + 1].x - pts[i].x) / 3;
    const cx2 = pts[i + 1].x - (pts[i + 1].x - pts[i].x) / 3;
    d += ` C ${cx1} ${pts[i].y}, ${cx2} ${pts[i + 1].y}, ${pts[i + 1].x} ${pts[i + 1].y}`;
  }

  const fillD = d + ` L ${pts[pts.length - 1].x} ${h - py} L ${pts[0].x} ${h - py} Z`;
  const months = ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'];

  return (
    <svg viewBox={`0 0 ${w} ${h + 24}`} className="dash-chart-svg">
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.15"/>
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={fillD} fill="url(#chartGrad)"/>
      <path d={d} fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round"/>
      {months.map((m, i) => (
        <text key={m} x={px + (i * 2 / 10) * cw} y={h + 14} textAnchor="middle" className="dash-chart-label">{m}</text>
      ))}
    </svg>
  );
}

export default function DashboardPage() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState('dashboard');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [exportFormat, setExportFormat] = useState('pdf');

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleUpload = () => {
    if (!uploadFile) return;
    setUploadSuccess(true);
    setTimeout(() => {
      setUploadSuccess(false);
      setUploadFile(null);
      setActiveModal(null);
    }, 2000);
  };

  const handleExport = () => {
    const link = document.createElement('a');
    link.href = '#';
    link.download = `EcoSphere_ESG_Report.${exportFormat}`;
    setActiveModal(null);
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
              className={`dash-sidebar__item ${activeNav === item.id ? 'dash-sidebar__item--active' : ''} ${item.id !== 'dashboard' ? 'dash-sidebar__item--disabled' : ''}`}
              onClick={() => item.id === 'dashboard' && setActiveNav(item.id)}
            >
              <Icon name={item.icon} />
              <span className="dash-sidebar__label">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="dash-sidebar__bottom">
          <button className="dash-sidebar__item" onClick={() => navigate('/settings')}>
            <Icon name="settings" />
            <span className="dash-sidebar__label">Settings</span>
          </button>
        </div>
      </aside>

      <main className="dash-main">
        <header className="dash-topbar">
          <div className="dash-topbar__search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input type="text" placeholder="Search ESG data..." className="dash-topbar__search-input" />
          </div>
          <div className="dash-topbar__right">
            <button className="dash-topbar__icon-btn" title="Notifications">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
            </button>
            <ThemeToggle className="dash-topbar__icon-btn" />
            <div className="dash-profile-wrapper">
              <div
                className="dash-topbar__avatar"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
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
                        <span className="dash-profile-menu__email">{user?.email || 'â€”'}</span>
                      </div>
                    </div>
                    <div className="dash-profile-menu__divider" />
                    <button className="dash-profile-menu__item" onClick={() => setShowProfileMenu(false)}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                      Profile
                    </button>
                    <button className="dash-profile-menu__item" onClick={() => setShowProfileMenu(false)}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
                      Settings
                    </button>
                    <Link to="/help" className="dash-profile-menu__item" onClick={() => setShowProfileMenu(false)}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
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
          <div className="dash-content__header">
            <h1 className="dash-content__title">Dashboard.</h1>
            <p className="dash-content__subtitle">Executive ESG Overview</p>
          </div>

          <div className="dash-stats">
            {statCards.map((stat, i) => (
              <div key={i} className="dash-stat">
                <div className="dash-stat__top">
                  <svg className="dash-stat__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    {stat.icon}
                  </svg>
                  <span className={`dash-stat__change ${stat.up ? 'dash-stat__change--up' : 'dash-stat__change--down'}`}>
                    {stat.change}
                  </span>
                </div>
                <span className="dash-stat__label">{stat.label}</span>
                <div className="dash-stat__value-row">
                  <span className="dash-stat__value">{stat.value}</span>
                  <span className="dash-stat__unit">/100</span>
                </div>
                <div className="dash-stat__divider" />
              </div>
            ))}
          </div>

          <div className="dash-mid-grid">
            <div className="dash-card dash-card--chart">
              <div className="dash-card__header">
                <div>
                  <h3 className="dash-card__title">Carbon Emission Trend</h3>
                  <p className="dash-card__desc">Metric tons of CO2e per fiscal month</p>
                </div>
                <span className="dash-card__filter">Last 12 Months â–¾</span>
              </div>
              <EmissionChart />
            </div>

            <div className="dash-card dash-card--actions">
              <h3 className="dash-card__title">Quick Actions</h3>
              <p className="dash-card__desc">Expedite reporting and compliance reviews.</p>
              <div className="dash-actions">
                <button className="dash-action dash-action--primary" onClick={() => setActiveModal('upload')}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                  Upload Data
                </button>
                <button className="dash-action" onClick={() => setActiveModal('audit')}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                  Review Audit
                </button>
                <button className="dash-action" onClick={() => setActiveModal('export')}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                  Export Report
                </button>
              </div>
            </div>
          </div>

          <div className="dash-bottom-grid">
            <div className="dash-card">
              <h3 className="dash-card__title">Department ESG Compliance</h3>
              <div className="dash-dept-list">
                {deptCompliance.map((dept, i) => (
                  <div key={i} className="dash-dept">
                    <div className="dash-dept__header">
                      <span className="dash-dept__name">{dept.name}</span>
                      <span className="dash-dept__pct">{dept.value}%</span>
                    </div>
                    <div className="dash-dept__bar-bg">
                      <div className="dash-dept__bar-fill" style={{ width: `${dept.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="dash-card">
              <div className="dash-card__header">
                <h3 className="dash-card__title">Recent Activities</h3>
                <span className="dash-card__link">View All</span>
              </div>
              <div className="dash-recent-list">
                {recentActivities.map((item, i) => (
                  <div key={i} className="dash-recent">
                    <div className={`dash-recent__icon dash-recent__icon--${item.icon}`}>
                      {item.icon === 'check' && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                      )}
                      {item.icon === 'alert' && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                      )}
                      {item.icon === 'user' && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
                      )}
                    </div>
                    <div className="dash-recent__content">
                      <span className="dash-recent__action">{item.action}</span>
                      <span className="dash-recent__meta">{item.meta}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <footer className="dash-footer">
          <div className="dash-footer__left">
            <span className="dash-footer__brand">EcoSphere</span>
            <span className="dash-footer__copy">Â© 2024 EcoSphere Enterprise. All rights reserved.</span>
          </div>
          <div className="dash-footer__links">
            <Link to="/privacy" className="dash-footer__link">Privacy Policy</Link>
            <Link to="/terms" className="dash-footer__link">Terms of Service</Link>
            <Link to="/help" className="dash-footer__link">Support</Link>
          </div>
        </footer>
      </main>

      {/* â”€â”€ Modals â”€â”€ */}
      {activeModal && (
        <div className="dash-modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="dash-modal" onClick={(e) => e.stopPropagation()}>
            <button className="dash-modal__close" onClick={() => setActiveModal(null)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>

            {activeModal === 'upload' && (
              <>
                <div className="dash-modal__icon dash-modal__icon--blue">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                </div>
                <h3 className="dash-modal__title">Upload ESG Data</h3>
                <p className="dash-modal__desc">Upload CSV, XLSX, or JSON files containing environmental, social, or governance data.</p>
                {uploadSuccess ? (
                  <div className="dash-modal__success">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                    File uploaded successfully!
                  </div>
                ) : (
                  <>
                    <label className="dash-modal__dropzone">
                      <input type="file" accept=".csv,.xlsx,.json" onChange={(e) => setUploadFile(e.target.files[0])} hidden />
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                      <span>{uploadFile ? uploadFile.name : 'Click to select or drag & drop'}</span>
                      <span className="dash-modal__dropzone-hint">CSV, XLSX, JSON â€” Max 25MB</span>
                    </label>
                    <button className="dash-modal__btn dash-modal__btn--primary" onClick={handleUpload} disabled={!uploadFile}>
                      Upload File
                    </button>
                  </>
                )}
              </>
            )}

            {activeModal === 'audit' && (
              <>
                <div className="dash-modal__icon dash-modal__icon--emerald">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                </div>
                <h3 className="dash-modal__title">Review Audit</h3>
                <p className="dash-modal__desc">Latest compliance audits pending review.</p>
                <div className="dash-modal__list">
                  {[
                    { name: 'Q3 Environmental Audit', status: 'Pending', date: 'Jul 8, 2026' },
                    { name: 'Annual GRI Disclosure', status: 'In Review', date: 'Jul 5, 2026' },
                    { name: 'Supply Chain Ethics Audit', status: 'Pending', date: 'Jun 28, 2026' },
                  ].map((audit, i) => (
                    <div key={i} className="dash-modal__list-item">
                      <div>
                        <span className="dash-modal__list-name">{audit.name}</span>
                        <span className="dash-modal__list-date">{audit.date}</span>
                      </div>
                      <span className={`dash-modal__badge dash-modal__badge--${audit.status === 'Pending' ? 'warning' : 'info'}`}>
                        {audit.status}
                      </span>
                    </div>
                  ))}
                </div>
                <button className="dash-modal__btn" onClick={() => setActiveModal(null)}>Close</button>
              </>
            )}

            {activeModal === 'export' && (
              <>
                <div className="dash-modal__icon dash-modal__icon--purple">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                </div>
                <h3 className="dash-modal__title">Export Report</h3>
                <p className="dash-modal__desc">Generate and download your ESG report.</p>
                <div className="dash-modal__options">
                  {['pdf', 'xlsx', 'csv'].map((fmt) => (
                    <label key={fmt} className={`dash-modal__option ${exportFormat === fmt ? 'dash-modal__option--active' : ''}`}>
                      <input type="radio" name="format" value={fmt} checked={exportFormat === fmt} onChange={() => setExportFormat(fmt)} hidden />
                      <span className="dash-modal__option-label">{fmt.toUpperCase()}</span>
                      <span className="dash-modal__option-desc">
                        {fmt === 'pdf' ? 'Full formatted report' : fmt === 'xlsx' ? 'Editable spreadsheet' : 'Raw data export'}
                      </span>
                    </label>
                  ))}
                </div>
                <button className="dash-modal__btn dash-modal__btn--primary" onClick={handleExport}>
                  Download {exportFormat.toUpperCase()} Report
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

