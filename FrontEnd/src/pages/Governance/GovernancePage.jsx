import React, { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import './Governance.css';

const audits = [
  { name: 'Annual Sustainability Review', date: 'March 2024', status: 'completed', desc: 'Completed. Score: 98/100. No critical issues found.' },
  { name: 'Supply Chain Ethics Audit', date: 'In Progress', status: 'progress', desc: 'Underway in SEA region. 45% documentation verified.' },
  { name: 'Financial Transparency Audit', date: 'Q3 2024', status: 'pending', desc: 'Scheduled for September 15. Preparation begins in August.' },
];

const issues = [
  {
    title: 'Unverified Supplier Source',
    desc: 'Material sourcing for Project Alpha',
    risk: 'high',
    riskLabel: 'High Risk',
    assigneeInitials: 'MK',
    assigneeName: 'Marcus K.',
    action: 'Review',
  },
  {
    title: 'Policy Update Required',
    desc: 'Data privacy regulation 2.0',
    risk: 'med',
    riskLabel: 'Med Risk',
    assigneeInitials: 'SL',
    assigneeName: 'Sarah L.',
    action: 'Update',
  },
  {
    title: 'Minor Disclosure Gap',
    desc: 'Q1 Regional report footnoting',
    risk: 'low',
    riskLabel: 'Low Risk',
    assigneeInitials: 'AR',
    assigneeName: 'Alex R.',
    action: 'Dismiss',
  },
];

export default function GovernancePage() {
  const [activeTab, setActiveTab] = useState('policies');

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
          <button 
            className={`gov-tab ${activeTab === 'policies' ? 'gov-tab--active' : ''}`}
            onClick={() => setActiveTab('policies')}
          >
            Policies
          </button>
          <button 
            className={`gov-tab ${activeTab === 'acknowledgements' ? 'gov-tab--active' : ''}`}
            onClick={() => setActiveTab('acknowledgements')}
          >
            Policy Acknowledgements
          </button>
          <button 
            className={`gov-tab ${activeTab === 'audits' ? 'gov-tab--active' : ''}`}
            onClick={() => setActiveTab('audits')}
          >
            Audits
          </button>
          <button 
            className={`gov-tab ${activeTab === 'issues' ? 'gov-tab--active' : ''}`}
            onClick={() => setActiveTab('issues')}
          >
            Compliance Issues
          </button>
        </div>

        <div className="gov-grid">
          {/* Left Column: Timeline */}
          <div className="gov-timeline-widget">
            <div className="gov-timeline-header">
              <h3 className="gov-timeline-title">Audit Timeline</h3>
              <svg className="gov-timeline-more" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="1"></circle>
                <circle cx="19" cy="12" r="1"></circle>
                <circle cx="5" cy="12" r="1"></circle>
              </svg>
            </div>

            <div className="gov-timeline">
              {audits.map((audit, idx) => (
                <div className="gov-timeline-item" key={idx}>
                  <div className={`gov-timeline-icon gov-timeline-icon--${audit.status}`}>
                    {audit.status === 'completed' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    )}
                    {audit.status === 'progress' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14"></path></svg>
                    )}
                    {audit.status === 'pending' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="12" cy="12" r="10"></circle></svg>
                    )}
                  </div>
                  <div className="gov-timeline-content">
                    <span className={`gov-timeline-date ${audit.status === 'progress' ? 'gov-timeline-date--active' : ''}`}>
                      {audit.date}
                    </span>
                    <span className="gov-timeline-name">{audit.name}</span>
                    <p className="gov-timeline-desc">{audit.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="gov-timeline-btn">Schedule New Audit</button>
          </div>

          {/* Right Column: Issues & Stats */}
          <div className="gov-issues-wrapper">
            <div className="gov-issues-card">
              <div className="gov-issues-header">
                <h3 className="gov-issues-title">Active Compliance Issues</h3>
                <span className="gov-badge-critical">4 Critical</span>
              </div>
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>Issue Description</th>
                    <th>Risk Level</th>
                    <th>Assigned To</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {issues.map((issue, idx) => (
                    <tr key={idx}>
                      <td>
                        <div className="gov-issue-name">{issue.title}</div>
                        <div className="gov-issue-desc">{issue.desc}</div>
                      </td>
                      <td>
                        <div className={`gov-risk gov-risk--${issue.risk}`}>
                          <span className="gov-risk-dot"></span>
                          {issue.riskLabel}
                        </div>
                      </td>
                      <td>
                        <div className="gov-assignee">
                          <div className="gov-assignee-avatar">{issue.assigneeInitials}</div>
                          {issue.assigneeName}
                        </div>
                      </td>
                      <td>
                        <button className="gov-action-btn">{issue.action}</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="gov-stats-grid">
              <div className="gov-stat-card">
                <h3 className="gov-stat-title">Board Diversity Score</h3>
                <div className="gov-stat-value-row">
                  <span className="gov-stat-value">84%</span>
                  <span className="gov-stat-meta">+2.4% vs LY</span>
                </div>
                <div className="gov-stat-bar-bg">
                  <div className="gov-stat-bar-fill" style={{ width: '84%' }}></div>
                </div>
              </div>

              <div className="gov-stat-card">
                <h3 className="gov-stat-title">Conflict of Interest Disclosures</h3>
                <div className="gov-stat-value-row">
                  <span className="gov-stat-value">100%</span>
                  <span className="gov-stat-meta gov-stat-meta--text">Total Compliance</span>
                </div>
                <div className="gov-stat-bar-bg">
                  <div className="gov-stat-bar-fill" style={{ width: '100%', background: '#10b981' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
