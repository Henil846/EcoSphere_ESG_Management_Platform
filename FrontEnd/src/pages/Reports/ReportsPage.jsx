import React, { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import './Reports.css';

const reportTypes = [
  { 
    title: 'Environmental Report', 
    desc: 'Emissions, goals, vendor & product breakdown',
    icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
  },
  { 
    title: 'Social Report', 
    desc: 'Diversity, CSR participation, training completion',
    icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  },
  { 
    title: 'Governance Report', 
    desc: 'Policies, audits, compliance & risk summary',
    icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="10" width="16" height="12" rx="2" ry="2"/><path d="M12 10V2"/><path d="M8 2h8"/><path d="M8 6h8"/></svg>
  },
  { 
    title: 'ESG Summary', 
    desc: 'Executive overview: all 4 scores + dept comparison',
    icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
  }
];

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState('ESG SUMMARY');
  const [genericModal, setGenericModal] = useState({ show: false, title: '', desc: '' });

  return (
    <DashboardLayout searchPlaceholder="Search reports, metrics, or tag">
      <div className="rep-page">
        <header className="rep-header">
          <h1 className="rep-title">Reports</h1>
          <p className="rep-subtitle">
            Comprehensive auditing of Enterprise ESG performance metrics, carbon footprints, and social impact disclosures for fiscal year 2024.
          </p>
        </header>

        <div className="rep-tabs-container">
          <div className="rep-tabs">
            {['ENVIRONMENTAL', 'SOCIAL', 'GOVERNANCE', 'ESG SUMMARY', 'CUSTOM BUILDER'].map(tab => (
              <button 
                key={tab}
                className={`rep-tab ${activeTab === tab ? 'rep-tab--active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'ESG SUMMARY' && (
          <div className="rep-grid">
            {reportTypes.map((rep, idx) => (
              <div className="rep-card" key={idx}>
                <div className="rep-card-icon">{rep.icon}</div>
                <h3 className="rep-card-title"><i>{rep.title}</i></h3>
                <p className="rep-card-desc">{rep.desc}</p>
                <button className="rep-card-btn" onClick={() => alert(`Generating ${rep.title}...`)}>GENERATE</button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'CUSTOM BUILDER' && (
          <div className="rep-builder-card">
            <div className="rep-builder-header">
              <svg className="rep-builder-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83m13.79-4l-5.74 9.94"/></svg>
              <h2 className="rep-builder-title"><i>Custom Report Builder: Filters</i></h2>
            </div>

            <div className="rep-filters-row">
              {['Date Range', 'Department', 'Module', 'Employee', 'Challenge', 'ESG Category'].map((filter, idx) => (
                <div className="rep-filter-select" key={idx} onClick={() => alert(`Opening ${filter} filter options`)}>
                  <span>{filter}</span>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                </div>
              ))}
            </div>

            <hr className="rep-divider" />

            <div className="rep-builder-actions">
              <button className="rep-btn rep-btn--blue" onClick={() => setGenericModal({ show: true, title: 'Run Report', desc: 'Configure and run this custom report.' })}>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" stroke="none"><path d="M5 3l14 9-14 9V3z"/></svg>
                RUN REPORT
              </button>
              <button className="rep-btn rep-btn--white" onClick={() => alert("Exporting to PDF...")}>EXPORT: PDF</button>
              <button className="rep-btn rep-btn--white" onClick={() => alert("Exporting to EXCEL...")}>EXPORT: EXCEL</button>
              <button className="rep-btn rep-btn--white" onClick={() => alert("Exporting to CSV...")}>EXPORT: CSV</button>
            </div>
          </div>
        )}

        {activeTab === 'ENVIRONMENTAL' && (
          <div className="rep-card" style={{ padding: '4rem 2rem', textAlign: 'center', marginTop: '2rem' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Environmental Analytics</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Detailed scopes, carbon offsets, and emissions data.</p>
            <button className="rep-btn rep-btn--blue" style={{ margin: '0 auto' }} onClick={() => setGenericModal({ show: true, title: 'Generate E-Report', desc: 'Generate a comprehensive environmental report.' })}>GENERATE REPORT</button>
          </div>
        )}

        {activeTab === 'SOCIAL' && (
          <div className="rep-card" style={{ padding: '4rem 2rem', textAlign: 'center', marginTop: '2rem' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Social Analytics</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Detailed breakdown of CSR initiatives and diversity.</p>
            <button className="rep-btn rep-btn--blue" style={{ margin: '0 auto' }} onClick={() => setGenericModal({ show: true, title: 'Generate S-Report', desc: 'Generate a comprehensive social report.' })}>GENERATE REPORT</button>
          </div>
        )}

        {activeTab === 'GOVERNANCE' && (
          <div className="rep-card" style={{ padding: '4rem 2rem', textAlign: 'center', marginTop: '2rem' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Governance Analytics</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Audit summaries, policies, and transparency metrics.</p>
            <button className="rep-btn rep-btn--blue" style={{ margin: '0 auto' }} onClick={() => setGenericModal({ show: true, title: 'Generate G-Report', desc: 'Generate a comprehensive governance report.' })}>GENERATE REPORT</button>
          </div>
        )}

      </div>

      <footer className="rep-footer">
        <div className="rep-footer-brand">
          <div className="rep-footer-logo">EcoSphere</div>
          <div className="rep-footer-copy">© 2024 EcoSphere Enterprise. All rights reserved.</div>
        </div>
        <div className="rep-footer-links">
          <a href="#" className="rep-footer-link">Privacy Policy</a>
          <a href="#" className="rep-footer-link">Terms of Service</a>
          <a href="#" className="rep-footer-link">Compliance Documentation</a>
          <a href="#" className="rep-footer-link">Support</a>
        </div>
      </footer>

      {genericModal.show && (
        <div className="rep-modal-overlay" onClick={() => setGenericModal({ show: false, title: '', desc: '' })}>
          <div className="rep-modal" onClick={e => e.stopPropagation()}>
            <button className="rep-modal__close" onClick={() => setGenericModal({ show: false, title: '', desc: '' })}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <h2 className="rep-modal__title">{genericModal.title}</h2>
            <p className="rep-modal__desc">{genericModal.desc}</p>
            
            <div className="rep-modal__form">
              <div className="rep-modal__field">
                <label>Report Name</label>
                <input type="text" placeholder="Enter report name..." />
              </div>
              <div className="rep-modal__field">
                <label>Date Range</label>
                <input type="text" placeholder="e.g. Q1-Q4 2024" />
              </div>
              <button className="rep-modal__submit" onClick={() => {
                alert(`${genericModal.title} processed successfully!`);
                setGenericModal({ show: false, title: '', desc: '' });
              }}>Submit</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
