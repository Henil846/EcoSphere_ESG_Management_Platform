import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DashboardLayout from '../../components/DashboardLayout';
import './Social.css';

export default function SocialPage() {
  const [activeTab, setActiveTab] = useState('CSR ACTIVITIES');
  const [genericModal, setGenericModal] = useState({ show: false, title: '', desc: '' });

  const [activities, setActivities] = useState([]);

  const fetchActivities = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/data/social/activities');
      setActivities(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  const approvalQueue = [
    { name: 'Aditi Rao', initials: 'AR', activity: 'Tree Plantation', proof: 'photo.jpg', proofType: 'img', points: '50', status: 'PENDING' },
    { name: 'Karan Shah', initials: 'KS', activity: 'ESG Workshop', proof: 'cert.pdf', proofType: 'doc', points: '30', status: 'APPROVED' }
  ];

  return (
    <DashboardLayout searchPlaceholder="Search social metrics...">
      <div className="soc-page">
        <header className="soc-header">
          <div className="soc-header-left">
            <h1 className="soc-title">Social.</h1>
            <p className="soc-subtitle">
              Measuring organizational impact through community engagement, workforce diversity, and ethical participation.
            </p>
          </div>
          <button className="soc-btn-primary" onClick={() => setGenericModal({ show: true, title: 'New CSR Proposal', desc: 'Submit a proposal for a new community initiative.' })}>+ NEW CSR PROPOSAL</button>
        </header>

        <div className="soc-tabs-container">
          <div className="soc-tabs">
            {['CSR ACTIVITIES', 'EMPLOYEE PARTICIPATION', 'DIVERSITY DASHBOARD'].map((tab) => (
              <button 
                key={tab}
                className={`soc-tab ${activeTab === tab ? 'soc-tab--active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'CSR ACTIVITIES' && (
          <>
            <div className="soc-actions">
              <button className="soc-btn-primary soc-btn-primary--small" onClick={() => setGenericModal({ show: true, title: 'New Activity', desc: 'Create a new local activity.' })}>+ NEW ACTIVITY</button>
            </div>

        <div className="soc-cards-grid">
          {activities.map((act, idx) => (
            <div className="soc-act-card" key={idx}>
              <div className="soc-act-header">
                <span className="soc-act-icon">{act.icon}</span>
                <h3 className="soc-act-title">{act.title}</h3>
              </div>
              <div className="soc-act-meta">
                <span>{act.joined} joined</span>
                <span>{act.status}</span>
              </div>
              <button className="soc-act-btn" onClick={() => setGenericModal({ show: true, title: 'Join Activity', desc: `Are you sure you want to participate in ${act.title}?` })}>JOIN</button>
            </div>
          ))}
        </div>

        <h3 className="soc-section-kicker">Employee Participation: approval queue</h3>

        <div className="soc-table-card">
          <table className="soc-table">
            <thead>
              <tr>
                <th>EMPLOYEE</th>
                <th>ACTIVITY/CHALLENGE</th>
                <th>PROOF</th>
                <th>POINTS</th>
                <th>APPROVAL</th>
              </tr>
            </thead>
            <tbody>
              {approvalQueue.map((item, idx) => (
                <tr key={idx}>
                  <td>
                    <div className="soc-emp">
                      <div className="soc-emp-avatar">{item.initials}</div>
                      <span>{item.name}</span>
                    </div>
                  </td>
                  <td>{item.activity}</td>
                  <td>
                    <div className="soc-proof-link">
                      {item.proofType === 'img' ? (
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                      ) : (
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                      )}
                      <span>{item.proof}</span>
                    </div>
                  </td>
                  <td>{item.points}</td>
                  <td>
                    <span className={`soc-pill ${item.status === 'APPROVED' ? 'soc-pill--blue' : 'soc-pill--gray'}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="soc-table-actions">
            <button className="soc-btn-outline" onClick={() => setGenericModal({ show: true, title: 'Reject Request', desc: 'Are you sure you want to reject this CSR hours request?' })}>REJECT</button>
            <button className="soc-btn-primary soc-btn-primary--small" onClick={() => setGenericModal({ show: true, title: 'Approve Request', desc: 'Approve the selected CSR hours?' })}>APPROVE</button>
          </div>
        </div>

        <div className="soc-bottom-grid">
          <div className="soc-widget soc-widget--white">
            <div className="soc-widget-header">
              <span className="soc-widget-title">DIVERSITY MIX</span>
              <svg className="soc-widget-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><rect x="18" y="3" width="4" height="18"/><rect x="10" y="8" width="4" height="13"/><rect x="2" y="13" width="4" height="8"/></svg>
            </div>
            <div className="soc-div-list">
              <div className="soc-div-item">
                <div className="soc-div-info">
                  <span>Gender Parity</span>
                  <span>48% F / 52% M</span>
                </div>
                <div className="soc-div-bar-bg">
                  <div className="soc-div-bar-fill soc-div-bar-fill--blue" style={{ width: '48%' }}></div>
                </div>
              </div>
              <div className="soc-div-item">
                <div className="soc-div-info">
                  <span>Global Representation</span>
                  <span>64.2%</span>
                </div>
                <div className="soc-div-bar-bg">
                  <div className="soc-div-bar-fill soc-div-bar-fill--gray" style={{ width: '64.2%' }}></div>
                </div>
              </div>
              <div className="soc-div-item">
                <div className="soc-div-info">
                  <span>Gen Z / Millennial Mix</span>
                  <span>38%</span>
                </div>
                <div className="soc-div-bar-bg">
                  <div className="soc-div-bar-fill soc-div-bar-fill--gray" style={{ width: '38%' }}></div>
                </div>
              </div>
            </div>
            <a href="#" className="soc-widget-link">VIEW FULL DASHBOARD &rarr;</a>
          </div>

          <div className="soc-widget soc-widget--black">
            <div className="soc-widget-header">
              <span className="soc-widget-title soc-widget-title--gray">TOTAL SOCIAL CAPITAL</span>
              <svg className="soc-widget-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
            </div>
            <div className="soc-cap-value">$1.42M</div>
            <div className="soc-cap-chart">
              <div className="soc-cap-bar" style={{ height: '30%' }}></div>
              <div className="soc-cap-bar" style={{ height: '40%' }}></div>
              <div className="soc-cap-bar" style={{ height: '25%' }}></div>
              <div className="soc-cap-bar" style={{ height: '50%' }}></div>
              <div className="soc-cap-bar soc-cap-bar--active" style={{ height: '80%' }}></div>
              <div className="soc-cap-bar" style={{ height: '45%' }}></div>
              <div className="soc-cap-bar" style={{ height: '35%' }}></div>
            </div>
            <span className="soc-cap-footer">Q1-Q4 SOCIAL REVENUE ALLOCATION</span>
          </div>
        </div>
        </>
        )}

        {activeTab === 'EMPLOYEE PARTICIPATION' && (
          <div className="soc-table-card" style={{ padding: '4rem 2rem', textAlign: 'center', marginTop: '2rem' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Employee Participation</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Track individual employee engagement and CSR hours.</p>
            <button className="soc-btn-primary" style={{ margin: '0 auto' }} onClick={() => setGenericModal({ show: true, title: 'Log Hours', desc: 'Log CSR hours for an employee.' })}>LOG HOURS</button>
          </div>
        )}

        {activeTab === 'DIVERSITY DASHBOARD' && (
          <div className="soc-table-card" style={{ padding: '4rem 2rem', textAlign: 'center', marginTop: '2rem' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Diversity Dashboard</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Detailed breakdown of workforce diversity and inclusion metrics.</p>
            <button className="soc-btn-primary" style={{ margin: '0 auto' }} onClick={() => setGenericModal({ show: true, title: 'Update Metrics', desc: 'Update diversity metrics for the current quarter.' })}>UPDATE METRICS</button>
          </div>
        )}

      </div>

      <footer className="soc-footer">
        <div className="soc-footer-brand">
          <div className="soc-footer-logo">EcoSphere</div>
          <div className="soc-footer-copy">© 2024 EcoSphere Enterprise. All rights reserved.</div>
        </div>
        <div className="soc-footer-links">
          <a href="#" className="soc-footer-link">Privacy Policy</a>
          <a href="#" className="soc-footer-link">Terms of Service</a>
          <a href="#" className="soc-footer-link">Compliance Documentation</a>
          <a href="#" className="soc-footer-link">Support</a>
        </div>
      </footer>

      {genericModal.show && (
        <div className="soc-modal-overlay" onClick={() => setGenericModal({ show: false, title: '', desc: '' })}>
          <div className="soc-modal" onClick={e => e.stopPropagation()}>
            <button className="soc-modal__close" onClick={() => setGenericModal({ show: false, title: '', desc: '' })}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <h2 className="soc-modal__title">{genericModal.title}</h2>
            <p className="soc-modal__desc">{genericModal.desc}</p>
            
            <div className="soc-modal__form">
              <div className="soc-modal__field">
                <label>Title / Identifier</label>
                <input 
                  type="text" 
                  placeholder="Enter details..." 
                  onChange={(e) => setGenericModal({...genericModal, titleField: e.target.value})} 
                />
              </div>
              <div className="soc-modal__field">
                <label>Additional Data</label>
                <input type="text" placeholder="Optional data..." />
              </div>
              <button className="soc-modal__submit" onClick={async () => {
                try {
                  if (genericModal.title === 'New CSR Proposal') {
                    // Create new CSR Activity
                    const response = await axios.post('http://localhost:5000/api/data/social/activities', {
                      title: genericModal.titleField || 'New Activity',
                      joined: 0,
                      status: 'OPEN'
                    });
                    setActivities([response.data, ...activities]);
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
