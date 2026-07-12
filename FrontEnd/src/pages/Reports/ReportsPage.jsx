import React, { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import './Reports.css';

const reportCards = [
  {
    kicker: 'QUARTERLY DISCLOSURE',
    title: 'Q3 Carbon Footprint',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="18" y="3" width="4" height="18"/><rect x="10" y="8" width="4" height="13"/><rect x="2" y="13" width="4" height="8"/>
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400&h=200'
  },
  {
    kicker: 'COMPLIANCE',
    title: 'Social Equity Audit',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1543286386-2e659306cd6c?auto=format&fit=crop&q=80&w=400&h=200'
  },
  {
    kicker: 'GOVERNANCE',
    title: 'Board Oversight 2024',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="m10 13 4 4"/><path d="m14 13-4 4"/>
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&q=80&w=400&h=200'
  }
];

const targetMetrics = [
  { id: 'carbon', label: 'Carbon Intensity', active: true },
  { id: 'water', label: 'Water Scarcity Impact', active: false },
  { id: 'dei', label: 'DEI Ratio', active: false },
  { id: 'board', label: 'Board Independence', active: false },
  { id: 'waste', label: 'Waste Diversion', active: false }
];

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState('summary');
  const [metrics, setMetrics] = useState(targetMetrics);
  const [includeRawData, setIncludeRawData] = useState(false);
  const [vendorComparison, setVendorComparison] = useState(true);

  const toggleMetric = (id) => {
    setMetrics(metrics.map(m => m.id === id ? { ...m, active: !m.active } : m));
  };

  return (
    <DashboardLayout searchPlaceholder="Search reports, metrics, or tag">
      <div className="rep-page">
        <header className="rep-header">
          <h1 className="rep-title">Reports</h1>
          <p className="rep-subtitle">
            Comprehensive auditing of Enterprise ESG performance metrics, carbon footprints, and
            social impact disclosures for fiscal year 2024.
          </p>
        </header>

        <div className="rep-tabs">
          <button className={`rep-tab ${activeTab === 'summary' ? 'rep-tab--active' : ''}`} onClick={() => setActiveTab('summary')}>ESG Summary</button>
          <button className={`rep-tab ${activeTab === 'env' ? 'rep-tab--active' : ''}`} onClick={() => setActiveTab('env')}>Environmental</button>
          <button className={`rep-tab ${activeTab === 'soc' ? 'rep-tab--active' : ''}`} onClick={() => setActiveTab('soc')}>Social</button>
          <button className={`rep-tab ${activeTab === 'gov' ? 'rep-tab--active' : ''}`} onClick={() => setActiveTab('gov')}>Governance</button>
          <button className={`rep-tab ${activeTab === 'custom' ? 'rep-tab--active' : ''}`} onClick={() => setActiveTab('custom')}>Custom Builder</button>
        </div>

        <div className="rep-cards-grid">
          {reportCards.map((card, idx) => (
            <div className="rep-card" key={idx}>
              <div className="rep-card-top">
                <span className="rep-card-kicker">{card.kicker}</span>
                <span className="rep-card-icon">{card.icon}</span>
              </div>
              <h3 className="rep-card-title">{card.title}</h3>
              <div className="rep-card-img-wrapper">
                {/* Using generic placeholders to represent the charts from mockup */}
                <img src={card.image} alt={card.title} className="rep-card-img" />
              </div>
              <div className="rep-card-actions">
                <button className="rep-action-btn">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                  PDF
                </button>
                <button className="rep-action-btn">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
                  CSV
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="rep-builder-box">
          <div className="rep-builder-left">
            <h2 className="rep-builder-title">Custom Builder</h2>
            <p className="rep-builder-desc">
              Generate bespoke audit documentation by selecting specific parameters, date
              ranges, and entity nodes across your global supply chain.
            </p>
            
            <div className="rep-toggle-row">
              <span className="rep-toggle-label">Include Raw Data</span>
              <label className="rep-toggle">
                <input type="checkbox" checked={includeRawData} onChange={(e) => setIncludeRawData(e.target.checked)} />
                <span className="rep-slider"></span>
              </label>
            </div>
            
            <div className="rep-toggle-row">
              <span className="rep-toggle-label">Vendor Comparison</span>
              <label className="rep-toggle">
                <input type="checkbox" checked={vendorComparison} onChange={(e) => setVendorComparison(e.target.checked)} />
                <span className="rep-slider"></span>
              </label>
            </div>
          </div>
          
          <div className="rep-builder-right">
            <div className="rep-form-row">
              <div className="rep-form-group">
                <span className="rep-form-label">Report Entity</span>
                <select className="rep-select">
                  <option>Global Enterprise Ope</option>
                  <option>North America Region</option>
                  <option>EMEA Region</option>
                  <option>APAC Region</option>
                </select>
              </div>
              <div className="rep-form-group">
                <span className="rep-form-label">Time Period</span>
                <div className="rep-date-inputs">
                  <input type="date" className="rep-input" defaultValue="2024-01-01" />
                  <span>to</span>
                  <input type="date" className="rep-input" defaultValue="2024-12-31" />
                </div>
              </div>
            </div>

            <div className="rep-form-group" style={{ marginBottom: '2rem' }}>
              <span className="rep-form-label">Target Metrics</span>
              <div className="rep-pills">
                {metrics.map(metric => (
                  <button 
                    key={metric.id}
                    className={`rep-pill ${metric.active ? 'rep-pill--active' : ''}`}
                    onClick={() => toggleMetric(metric.id)}
                  >
                    {metric.label}
                  </button>
                ))}
              </div>
            </div>

            <button className="rep-build-btn">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
              Generate Intelligence Report
            </button>
          </div>
        </div>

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
    </DashboardLayout>
  );
}
