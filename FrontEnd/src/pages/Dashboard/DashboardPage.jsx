import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/DashboardLayout';
import './Dashboard.css';

const statCards = [
  { 
    icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/></svg>, 
    label: 'ENVIRONMENTAL SCORE', 
    value: '82', 
    change: '+ 2.4 %', 
    barColor: 'blue',
    pct: '82%'
  },
  { 
    icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>, 
    label: 'SOCIAL SCORE', 
    value: '74', 
    change: '- 0.8 %', 
    barColor: 'blue',
    pct: '74%'
  },
  { 
    icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="12" rx="2" ry="2"/><path d="M12 10V2"/><path d="M8 2h8"/><path d="M8 6h8"/></svg>, 
    label: 'GOVERNANCE SCORE', 
    value: '88', 
    change: '+ 1.2 %', 
    barColor: 'gray',
    pct: '88%'
  },
  { 
    icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>, 
    label: 'OVERALL ESG SCORE', 
    value: '81', 
    change: '+ 0.5 %', 
    barColor: 'blue',
    pct: '81%'
  },
];

const recentActivity = [
  {
    icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#2563eb" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
    text: "Priya completed 'Zero Waste Week'"
  },
  {
    icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#4b5563" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>,
    text: "Action required: Compliance issue in Logistics"
  },
  {
    icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    text: "42 new Carbon Transactions logged"
  },
  {
    icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#4b5563" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
    text: "R&D acknowledged Anti-Corruption Policy"
  }
];

function EmissionChart() {
  const w = 500, h = 200, px = 20, py = 20;
  const cw = w - px * 2, ch = h - py * 2;
  
  // Custom curve path for mockup representation
  const d = `M ${px} ${py + ch - 10} C ${px+50} ${py+ch/2}, ${px+80} ${py+ch/2}, ${px+100} ${py+ch} C ${px+150} ${py+ch}, ${px+180} ${py+20}, ${px+220} ${py+20} C ${px+260} ${py+20}, ${px+280} ${py+ch-10}, ${px+320} ${py+ch-10} C ${px+340} ${py+ch-10}, ${px+360} ${py}, ${px+380} ${py} C ${px+390} ${py}, ${px+410} ${py+ch/1.5}, ${px+cw} ${py+ch/1.5}`;

  const months = ['JAN', 'MAR', 'MAY', 'JUL', 'SEP', 'NOV'];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="dash-chart-svg">
      <path d={d} fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" />
      {/* Decorative vertical dashes from mockup */}
      <line x1={px+50} y1={py+ch/2 + 20} x2={px+50} y2={py+ch/2 + 30} stroke="#2563eb" strokeWidth="2" strokeLinecap="round"/>
      <line x1={px+150} y1={py+ch - 10} x2={px+150} y2={py+ch} stroke="#2563eb" strokeWidth="2" strokeLinecap="round"/>
      <line x1={px+250} y1={py+40} x2={px+250} y2={py+50} stroke="#2563eb" strokeWidth="2" strokeLinecap="round"/>
      <line x1={px+350} y1={py+60} x2={px+350} y2={py+70} stroke="#2563eb" strokeWidth="2" strokeLinecap="round"/>
      <line x1={px+450} y1={py+30} x2={px+450} y2={py+40} stroke="#2563eb" strokeWidth="2" strokeLinecap="round"/>
      
      <div className="dash-chart-labels" style={{position:'absolute', bottom:0, left:0, width:'100%', display:'flex', justifyContent:'space-between', padding:'0 20px', boxSizing:'border-box'}}>
        {months.map(m => (
          <span key={m} style={{fontSize:'0.65rem', color:'#9ca3af', fontWeight:600}}>{m}</span>
        ))}
      </div>
    </svg>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  return (
    <DashboardLayout searchPlaceholder="Search ESG data...">
      <div className="dash-page">
        <header className="dash-header">
          <h1 className="dash-title">Dashboard.</h1>
          <p className="dash-subtitle">EXECUTIVE ESG OVERVIEW</p>
        </header>

        <div className="dash-stats-grid">
          {statCards.map((card, idx) => (
            <div className="dash-stat-card" key={idx}>
              <div className="dash-stat-top">
                <span className="dash-stat-icon">{card.icon}</span>
                <span className="dash-stat-change">{card.change}</span>
              </div>
              <div className="dash-stat-label">{card.label}</div>
              <div className="dash-stat-val">
                <span className="dash-stat-score">{card.value}</span>
                <span className="dash-stat-base"> / 100</span>
              </div>
              <div className="dash-stat-bar-bg">
                <div className={`dash-stat-bar-fill ${card.barColor === 'gray' ? 'dash-stat-bar-fill--gray' : 'dash-stat-bar-fill--blue'}`} style={{ width: card.pct }}></div>
              </div>
            </div>
          ))}
        </div>

        <div className="dash-mid-grid">
          <div className="dash-card">
            <div className="dash-card-header">
              <div className="dash-card-info">
                <h3 className="dash-card-title">Emissions Trend (12 mo)</h3>
                <p className="dash-card-desc">Metric tons of CO2e per fiscal month</p>
              </div>
              <div className="dash-card-filter">
                <span>LAST 12 MONTHS</span>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
              </div>
            </div>
            <div className="dash-chart-wrapper">
              <EmissionChart />
            </div>
          </div>

          <div className="dash-card dash-card--relative">
            <h3 className="dash-card-title">Department ESG Ranking</h3>
            <div className="dash-ranking-content">
              {/* Mockup shows a blank area here with labels at bottom */}
              <div className="dash-ranking-labels">
                <span>SALE</span>
                <span>MFG</span>
                <span>LOGI</span>
                <span>CORP</span>
                <span>R&D</span>
              </div>
            </div>
            
            <button className="dash-fab" onClick={() => setShowModal(true)}>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </button>
          </div>
        </div>

        <div className="dash-bottom-grid">
          <div className="dash-card">
            <div className="dash-card-title-row">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#2563eb" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <h3 className="dash-card-title">Recent Activity</h3>
            </div>
            <div className="dash-activity-list">
              {recentActivity.map((act, idx) => (
                <div className="dash-activity-item" key={idx}>
                  <div className="dash-activity-icon">{act.icon}</div>
                  <span className="dash-activity-text">{act.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="dash-card">
            <div className="dash-card-title-row">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#2563eb" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              <h3 className="dash-card-title">Quick Actions</h3>
            </div>
            <div className="dash-actions-list">
              <button className="dash-action-btn dash-action-btn--blue" onClick={() => setShowModal(true)}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                LOG CARBON DATA
              </button>
              <button className="dash-action-btn dash-action-btn--gray" onClick={() => navigate('/gamification')}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
                START CHALLENGE
              </button>
              <button className="dash-action-btn dash-action-btn--gray" onClick={() => navigate('/reports')}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
                VIEW REPORTS
              </button>
            </div>
          </div>
        </div>

      </div>

      <footer className="dash-footer">
        <div className="dash-footer-brand">
          <div className="dash-footer-logo">EcoSphere</div>
          <div className="dash-footer-copy">© 2024 EcoSphere Enterprise. All rights reserved.</div>
        </div>
        <div className="dash-footer-links">
          <a href="#" className="dash-footer-link">Privacy Policy</a>
          <a href="#" className="dash-footer-link">Terms of Service</a>
          <a href="#" className="dash-footer-link">Compliance Documentation</a>
          <a href="#" className="dash-footer-link">Support</a>
        </div>
      </footer>

      {showModal && (
        <div className="dash-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="dash-modal" onClick={e => e.stopPropagation()}>
            <button className="dash-modal__close" onClick={() => setShowModal(false)}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <h2 className="dash-modal__title">Log Carbon Data</h2>
            <p className="dash-modal__desc">Enter your emissions data for the current period.</p>
            
            <div className="dash-modal__form">
              <div className="dash-modal__field">
                <label>Emission Source</label>
                <select>
                  <option>Electricity (Scope 2)</option>
                  <option>Company Vehicles (Scope 1)</option>
                  <option>Business Travel (Scope 3)</option>
                  <option>Waste Disposal (Scope 3)</option>
                </select>
              </div>
              <div className="dash-modal__field">
                <label>Amount (kg CO2e)</label>
                <input type="number" placeholder="e.g. 500" />
              </div>
              <button className="dash-modal__submit" onClick={async () => {
                try {
                  const sourceEl = document.querySelector('.dash-modal__field select');
                  const amountEl = document.querySelector('.dash-modal__field input[type="number"]');
                  
                  await axios.post('http://localhost:5000/api/data/environmental/emissions', {
                    source: sourceEl ? sourceEl.value : 'Unknown Source',
                    amount: amountEl && amountEl.value ? parseInt(amountEl.value) : 0
                  });
                  
                  alert('Carbon data logged successfully!');
                  setShowModal(false);
                  if(amountEl) amountEl.value = '';
                } catch (err) {
                  console.error(err);
                  alert('Error processing request.');
                }
              }}>Submit Data</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
