import React, { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import './Social.css';

const csrActivities = [
  {
    title: 'Urban Reforestation 2024',
    desc: 'Planting 10,000 native saplings in urban heat islands across 5 major metropolitan areas.',
    tag: 'ONGOING',
    budget: '$245,000',
    impact: '92',
    img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&auto=format&fit=crop&q=60'
  },
  {
    title: 'FutureTech Academy',
    desc: 'Providing STEM education and coding bootcamps for underprivileged youth.',
    tag: 'ONGOING',
    budget: '$180,000',
    impact: '88',
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&auto=format&fit=crop&q=60'
  },
  {
    title: 'Community Hub Initiative',
    desc: 'Renovating abandoned warehouses into community centers powered by solar.',
    tag: 'PLANNING',
    budget: '$550,000',
    impact: 'TBD',
    img: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=500&auto=format&fit=crop&q=60'
  },
  {
    title: 'Green Grid Outreach',
    desc: 'Subsidizing residential solar panel installations for low-income neighborhoods.',
    tag: 'REVIEW',
    budget: '$120,000',
    impact: '85',
    img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=500&auto=format&fit=crop&q=60'
  }
];

export default function SocialPage() {
  const [activeTab, setActiveTab] = useState('csr');

  return (
    <DashboardLayout searchPlaceholder="Search social initiatives...">
      <div className="soc-page">
        <header className="soc-header">
          <div>
            <h1 className="soc-title">Social.</h1>
            <p className="soc-subtitle">
              Managing community impact, corporate social responsibility, and fostering a diverse, equitable workplace.
            </p>
          </div>
          <button className="soc-btn-primary">New CSR Proposal</button>
        </header>

        <div className="soc-tabs">
          <button className={`soc-tab ${activeTab === 'csr' ? 'soc-tab--active' : ''}`} onClick={() => setActiveTab('csr')}>CSR Activities</button>
          <button className={`soc-tab ${activeTab === 'employee' ? 'soc-tab--active' : ''}`} onClick={() => setActiveTab('employee')}>Employee Participation</button>
          <button className={`soc-tab ${activeTab === 'diversity' ? 'soc-tab--active' : ''}`} onClick={() => setActiveTab('diversity')}>Diversity Dashboard</button>
        </div>

        <div className="soc-grid">
          <div className="soc-main-content">
            <div className="soc-cards-grid">
              {csrActivities.map((card, idx) => (
                <div className="soc-card" key={idx}>
                  <div className="soc-card-img-wrapper">
                    <img src={card.img} alt={card.title} className="soc-card-img" />
                    <span className="soc-card-tag">{card.tag}</span>
                  </div>
                  <div className="soc-card-body">
                    <h3 className="soc-card-title">{card.title}</h3>
                    <p className="soc-card-desc">{card.desc}</p>
                    <div className="soc-card-footer">
                      <div className="soc-card-metric">
                        <span className="soc-card-metric-label">Budget Allocated</span>
                        <span className="soc-card-metric-value">{card.budget}</span>
                      </div>
                      <div className="soc-card-metric" style={{textAlign: 'right'}}>
                        <span className="soc-card-metric-label">Impact Score</span>
                        <span className="soc-card-metric-value soc-card-metric-value--dark">{card.impact}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="soc-sidebar">
            <div className="soc-widget">
              <div className="soc-widget-header">
                <span className="soc-widget-title">Diversity Mix</span>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 10 10"/></svg>
              </div>
              <div className="soc-div-list">
                <div className="soc-div-item">
                  <div className="soc-div-top">
                    <span>Gender Parity (F/M)</span>
                    <span className="soc-div-val">48 / 52</span>
                  </div>
                  <div className="soc-div-bar-bg">
                    <div className="soc-div-bar-fill" style={{ width: '48%' }}></div>
                  </div>
                </div>
                <div className="soc-div-item">
                  <div className="soc-div-top">
                    <span>Global Representation</span>
                    <span className="soc-div-val">24 Nations</span>
                  </div>
                  <div className="soc-div-bar-bg">
                    <div className="soc-div-bar-fill" style={{ width: '75%', background: '#10b981' }}></div>
                  </div>
                </div>
                <div className="soc-div-item">
                  <div className="soc-div-top">
                    <span>Gen Z / Millennial Mix</span>
                    <span className="soc-div-val">62%</span>
                  </div>
                  <div className="soc-div-bar-bg">
                    <div className="soc-div-bar-fill" style={{ width: '62%', background: '#8b5cf6' }}></div>
                  </div>
                </div>
              </div>
              <a href="#" className="soc-div-link">
                View Full Demographics
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>

            <div className="soc-widget">
              <div className="soc-widget-header">
                <span className="soc-widget-title">Approval Workflow</span>
              </div>
              <div className="soc-wf-list">
                <div className="soc-wf-item">
                  <div className="soc-wf-icon soc-wf-icon--done"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
                  <div className="soc-wf-content">
                    <span className="soc-wf-name">Budget Verification</span>
                    <span className="soc-wf-desc">Approved by Finance Team</span>
                  </div>
                </div>
                <div className="soc-wf-item">
                  <div className="soc-wf-icon soc-wf-icon--done"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
                  <div className="soc-wf-content">
                    <span className="soc-wf-name">Compliance Review</span>
                    <span className="soc-wf-desc">Cleared by Legal Dept</span>
                  </div>
                </div>
                <div className="soc-wf-item">
                  <div className="soc-wf-icon soc-wf-icon--active"></div>
                  <div className="soc-wf-content">
                    <span className="soc-wf-name soc-wf-name--active">Executive Board Approval</span>
                    <span className="soc-wf-desc">Awaiting Q3 board meeting</span>
                    <div className="soc-wf-actions">
                      <button className="soc-wf-btn">Remind</button>
                      <button className="soc-wf-btn">Details</button>
                    </div>
                  </div>
                </div>
                <div className="soc-wf-item">
                  <div className="soc-wf-icon"></div>
                  <div className="soc-wf-content">
                    <span className="soc-wf-name soc-wf-name--pending">Public Announcement</span>
                    <span className="soc-wf-desc">Scheduled post-approval</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="soc-cap-widget">
              <span className="soc-cap-title">Total Social Capital</span>
              <span className="soc-cap-value">$1.42M</span>
              <div className="soc-cap-bars">
                <div className="soc-cap-bar" style={{height: '30%'}}></div>
                <div className="soc-cap-bar" style={{height: '45%'}}></div>
                <div className="soc-cap-bar" style={{height: '25%'}}></div>
                <div className="soc-cap-bar" style={{height: '60%'}}></div>
                <div className="soc-cap-bar" style={{height: '40%'}}></div>
                <div className="soc-cap-bar" style={{height: '80%'}}></div>
                <div className="soc-cap-bar soc-cap-bar--active" style={{height: '100%'}}></div>
              </div>
              <span className="soc-cap-footer">YTD Investment in Community Initiatives</span>
            </div>
          </aside>
        </div>
      </div>
    </DashboardLayout>
  );
}
