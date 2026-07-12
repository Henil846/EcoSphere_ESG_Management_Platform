import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DashboardLayout from '../../components/DashboardLayout';
import './Governance.css';

export default function GovernancePage() {
  const [activeTab, setActiveTab] = useState('AUDITS');
  const [genericModal, setGenericModal] = useState({ show: false, title: '', desc: '' });

  const [audits, setAudits] = useState([]);

  const fetchAudits = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/data/governance/audits');
      setAudits(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAudits();
  }, []);

  const issues = [
    { title: 'Missing MSDS sheets', severity: 'HIGH', dept: 'Manufacturing', status: 'OPEN' },
    { title: 'Late vendor disclosure', severity: 'MEDIUM', dept: 'Procurement', status: 'IN REVIEW' },
  ];

  return (
    <DashboardLayout searchPlaceholder="Search audits or policies...">
      <div className="gov-page">
        <header className="gov-header">
          <h1 className="gov-title">Governance.</h1>
          <p className="gov-subtitle">
            Ensuring transparency, ethical conduct, and rigorous compliance across all enterprise operations through centralized policy management and audit tracking.
          </p>
        </header>

        <div className="gov-tabs">
          {['POLICIES', 'POLICY ACKNOWLEDGEMENTS', 'AUDITS', 'COMPLIANCE ISSUES'].map(tab => (
            <button 
              key={tab}
              className={`gov-tab ${activeTab === tab ? 'gov-tab--active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'AUDITS' && (
          <>
            <div className="gov-card">
              <div className="gov-card-actions">
                <button className="gov-btn gov-btn--primary" onClick={() => setGenericModal({ show: true, title: 'New Audit', desc: 'Schedule or record a new compliance audit.' })}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                  NEW AUDIT
                </button>
                <button className="gov-btn gov-btn--outline" onClick={() => alert("Exporting Governance Data...")}>
                  EXPORT
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </button>
          </div>

          <table className="gov-table">
            <thead>
              <tr>
                <th>TITLE</th>
                <th>DEPARTMENT</th>
                <th>AUDITOR</th>
                <th>DATE</th>
                <th>FINDINGS</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {audits.map((audit, idx) => (
                <tr key={idx}>
                  <td className="gov-td-bold">{audit.title}</td>
                  <td className="gov-td-muted">{audit.dept}</td>
                  <td className="gov-td-muted">{audit.auditor}</td>
                  <td className="gov-td-muted">{audit.date}</td>
                  <td className="gov-td-muted">{audit.findings}</td>
                  <td>
                    <span className={`gov-pill ${audit.status === 'COMPLETED' ? 'gov-pill--blue' : 'gov-pill--gray'}`}>
                      {audit.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="gov-issues-kicker">
          Compliance Issues raised from Audits — severity-tagged, resolution tracked
        </h3>

        <div className="gov-card gov-card--issues">
          <table className="gov-table">
            <thead>
              <tr>
                <th>ISSUE</th>
                <th>SEVERITY</th>
                <th>DEPARTMENT</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {issues.map((issue, idx) => (
                <tr key={idx}>
                  <td className="gov-td-bold">{issue.title}</td>
                  <td>
                    <span className={`gov-pill ${issue.severity === 'HIGH' ? 'gov-pill--blue' : 'gov-pill--gray'}`}>
                      {issue.severity}
                    </span>
                  </td>
                  <td className="gov-td-muted">{issue.dept}</td>
                  <td>
                    <span className={`gov-pill ${issue.status === 'OPEN' ? 'gov-pill--blue' : 'gov-pill--gray'}`}>
                      {issue.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </>
        )}

        {activeTab === 'POLICIES' && (
          <div className="gov-card" style={{ padding: '4rem 2rem', textAlign: 'center', marginTop: '2rem' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Corporate Policies</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Manage, draft, and publish internal governance policies.</p>
            <button className="gov-btn gov-btn--primary" style={{ margin: '0 auto' }} onClick={() => setGenericModal({ show: true, title: 'Draft Policy', desc: 'Create a new corporate policy document.' })}>DRAFT POLICY</button>
          </div>
        )}

        {activeTab === 'POLICY ACKNOWLEDGEMENTS' && (
          <div className="gov-card" style={{ padding: '4rem 2rem', textAlign: 'center', marginTop: '2rem' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Acknowledgements</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Track employee signatures and compliance acknowledgements.</p>
            <button className="gov-btn gov-btn--outline" style={{ margin: '0 auto' }} onClick={() => alert("Sending reminders...")}>SEND REMINDERS</button>
          </div>
        )}

        {activeTab === 'COMPLIANCE ISSUES' && (
          <div className="gov-card" style={{ padding: '4rem 2rem', textAlign: 'center', marginTop: '2rem' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>All Compliance Issues</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Centralized tracker for all flagged risks and compliance breaches.</p>
            <button className="gov-btn gov-btn--primary" style={{ margin: '0 auto' }} onClick={() => setGenericModal({ show: true, title: 'Log Issue', desc: 'Log a new compliance issue manually.' })}>LOG ISSUE</button>
          </div>
        )}

        <button className="gov-fab" onClick={() => setGenericModal({ show: true, title: 'Quick Action', desc: 'Create a quick governance task.' })}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            <path d="M9 12l2 2 4-4"></path>
          </svg>
        </button>

      </div>

      {genericModal.show && (
        <div className="gov-modal-overlay" onClick={() => setGenericModal({ show: false, title: '', desc: '' })}>
          <div className="gov-modal" onClick={e => e.stopPropagation()}>
            <button className="gov-modal__close" onClick={() => setGenericModal({ show: false, title: '', desc: '' })}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <h2 className="gov-modal__title">{genericModal.title}</h2>
            <p className="gov-modal__desc">{genericModal.desc}</p>
            
            <div className="gov-modal__form">
              <div className="gov-modal__field">
                <label>Title / Identifier</label>
                <input 
                  type="text" 
                  placeholder="Enter details..." 
                  onChange={(e) => setGenericModal({...genericModal, titleField: e.target.value})} 
                />
              </div>
              <div className="gov-modal__field">
                <label>Notes</label>
                <input type="text" placeholder="Optional notes..." />
              </div>
              <button className="gov-modal__submit" onClick={async () => {
                try {
                  if (genericModal.title === 'New Audit') {
                    const response = await axios.post('http://localhost:5000/api/data/governance/audits', {
                      title: genericModal.titleField || 'New Audit',
                      dept: 'General',
                      date: '2024-01-01',
                      findings: 0,
                      status: 'PENDING'
                    });
                    setAudits([response.data, ...audits]);
                  }
                  alert(`${genericModal.title} successfully recorded!`);
                  setGenericModal({ show: false, title: '', desc: '', titleField: '' });
                } catch (err) {
                  console.error(err);
                  alert('Error processing request.');
                }
              }}>Submit</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
