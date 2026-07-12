import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DashboardLayout from '../../components/DashboardLayout';
import './Gamification.css';

export default function GamificationPage() {
  const [activeTab, setActiveTab] = useState('CHALLENGES');
  const [activeSubTab, setActiveSubTab] = useState('ACTIVE');
  const [genericModal, setGenericModal] = useState({ show: false, title: '', desc: '' });

  const [challenges, setChallenges] = useState([]);

  const fetchChallenges = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/data/gamification/challenges');
      setChallenges(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchChallenges();
  }, []);

  const badges = [
    { name: 'GREEN BEGINNER', active: false, icon: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 18v-6"/><path d="M9 14l3-2 3 2"/></svg> },
    { name: 'CARBON SAVER', active: true, icon: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/></svg> },
    { name: 'SUSTAINABILITY CHAMPION', active: false, icon: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/></svg> },
    { name: 'TEAM PLAYER', active: false, icon: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
  ];

  const leaderboard = [
    { rank: '1', name: 'Manufacturing Dept', xp: '4,820' },
    { rank: '2', name: 'Aditi Rao', xp: '3,910' },
    { rank: '3', name: 'Corporate Dept', xp: '3,505' },
  ];

  return (
    <DashboardLayout searchPlaceholder="Search challenges, users, or badges...">
      <div className="gam-page">
        <header className="gam-header">
          <div className="gam-header-left">
            <span className="gam-kicker">INTERNAL ENGAGEMENT</span>
            <h1 className="gam-title">Gamification.</h1>
          </div>
          
          <div className="gam-score-card">
            <div className="gam-score-icon-box">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </div>
            <div className="gam-score-info">
              <span className="gam-score-label">CURRENT SCORE</span>
              <span className="gam-score-value"><strong>12,450</strong> pts</span>
            </div>
          </div>
        </header>

        <div className="gam-tabs-group">
          {['CHALLENGES', 'PARTICIPATION', 'BADGES', 'REWARDS', 'LEADERBOARD'].map((tab) => (
            <button 
              key={tab} 
              className={`gam-tab-item ${activeTab === tab ? 'gam-tab-item--active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'CHALLENGES' && (
          <>
            <div className="gam-actions">
              <button className="gam-btn-primary" onClick={() => setGenericModal({ show: true, title: 'New Challenge', desc: 'Create a new gamification challenge for employees.' })}>+ NEW CHALLENGE</button>
            </div>

        <div className="gam-subtabs-group">
          {['DRAFT', 'ACTIVE', 'UNDER REVIEW', 'COMPLETED', 'ARCHIVED'].map((tab) => (
            <button 
              key={tab} 
              className={`gam-subtab-item ${activeSubTab === tab ? 'gam-subtab-item--active' : ''}`}
              onClick={() => setActiveSubTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="gam-challenges-grid">
          {challenges.filter(c => c.status === activeSubTab).length > 0 ? (
            challenges.filter(c => c.status === activeSubTab).map((c, idx) => (
              <div className="gam-challenge-card" key={idx}>
                <div className="gam-card-header">
                  <span className="gam-card-icon">{c.icon}</span>
                  <h3 className="gam-card-title">{c.title}</h3>
                </div>
                <div className="gam-card-meta">
                  <span>XP: {c.xp} • {c.difficulty}</span>
                  <span>DEADLINE {c.deadline}</span>
                </div>
                <div className="gam-card-status">
                  <span className={`gam-status-pill ${c.status === 'ACTIVE' ? 'gam-status-pill--active' : 'gam-status-pill--draft'}`}>
                    {c.status}
                  </span>
                </div>
                <button className="gam-btn-join" onClick={() => setGenericModal({ show: true, title: 'Join Challenge', desc: `Are you sure you want to join the ${c.title} challenge?` })}>JOIN CHALLENGE</button>
              </div>
            ))
          ) : (
            <div style={{ gridColumn: '1 / -1', padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
              No challenges found in this category.
            </div>
          )}
        </div>

        <div className="gam-bottom-grid">
          <div className="gam-widget">
            <div className="gam-widget-header">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#2563eb" strokeWidth="2"><path d="M12 15l-3 4-2-1-1-2 4-3"/><path d="M12 15l3 4 2-1 1-2-4-3"/><circle cx="12" cy="8" r="5"/></svg>
              <h2 className="gam-widget-title"><i>Badge Gallery</i></h2>
            </div>
            <div className="gam-badge-grid">
              {badges.map((b, idx) => (
                <div className={`gam-badge-item ${b.active ? 'gam-badge-item--active' : ''}`} key={idx}>
                  <div className="gam-badge-icon">{b.icon}</div>
                  <span className="gam-badge-name">{b.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="gam-widget">
            <div className="gam-widget-header">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#2563eb" strokeWidth="2"><path d="M8 21h8m-4-4v4m0-14V3M7.34 5.34l1.41 1.41M16.66 5.34l-1.41 1.41M2 12h2m18 0h-2m-3.66 6.66l-1.41-1.41M7.34 18.66l1.41-1.41"/></svg>
              <h2 className="gam-widget-title"><i>Leaderboard</i></h2>
            </div>
            <table className="gam-lb-table">
              <thead>
                <tr>
                  <th>RANK</th>
                  <th>EMPLOYEE/DEPT</th>
                  <th>XP</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((lb, idx) => (
                  <tr key={idx}>
                    <td className="gam-lb-rank-col">
                      <span className={lb.rank === '1' ? 'gam-lb-rank-1' : ''}>{lb.rank}</span>
                    </td>
                    <td className="gam-lb-name-col"><strong>{lb.name}</strong></td>
                    <td className="gam-lb-xp-col">{lb.xp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        </>
        )}

        {activeTab === 'PARTICIPATION' && (
          <div className="gam-widget" style={{ padding: '4rem 2rem', textAlign: 'center', marginTop: '2rem' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Employee Participation</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Detailed breakdown of engagement metrics across departments.</p>
            <button className="gam-btn-primary" style={{ margin: '0 auto' }} onClick={() => setGenericModal({ show: true, title: 'Export Data', desc: 'Export participation metrics to CSV.' })}>EXPORT DATA</button>
          </div>
        )}

        {activeTab === 'BADGES' && (
          <div className="gam-widget" style={{ padding: '4rem 2rem', textAlign: 'center', marginTop: '2rem' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Badge Management</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Create, edit, and assign custom achievement badges.</p>
            <button className="gam-btn-primary" style={{ margin: '0 auto' }} onClick={() => setGenericModal({ show: true, title: 'Create Badge', desc: 'Design a new gamification badge.' })}>CREATE BADGE</button>
          </div>
        )}

        {activeTab === 'REWARDS' && (
          <div className="gam-widget" style={{ padding: '4rem 2rem', textAlign: 'center', marginTop: '2rem' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Rewards Catalog</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Manage the points store and redeemable rewards.</p>
            <button className="gam-btn-primary" style={{ margin: '0 auto' }} onClick={() => setGenericModal({ show: true, title: 'Add Reward', desc: 'Add a new item to the rewards catalog.' })}>ADD REWARD</button>
          </div>
        )}

        {activeTab === 'LEADERBOARD' && (
          <div className="gam-widget" style={{ padding: '4rem 2rem', textAlign: 'center', marginTop: '2rem' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Global Leaderboards</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>View top performers by region, department, and individuals.</p>
            <button className="gam-btn-primary" style={{ margin: '0 auto' }} onClick={() => alert("Filters applied.")}>FILTER RESULTS</button>
          </div>
        )}

      </div>

      {genericModal.show && (
        <div className="gam-modal-overlay" onClick={() => setGenericModal({ show: false, title: '', desc: '' })}>
          <div className="gam-modal" onClick={e => e.stopPropagation()}>
            <button className="gam-modal__close" onClick={() => setGenericModal({ show: false, title: '', desc: '' })}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <h2 className="gam-modal__title">{genericModal.title}</h2>
            <p className="gam-modal__desc">{genericModal.desc}</p>
            
            <div className="gam-modal__form">
              <div className="gam-modal__field">
                <label>Title / Identifier</label>
                <input 
                  type="text" 
                  placeholder="Enter details..." 
                  onChange={(e) => setGenericModal({...genericModal, titleField: e.target.value})} 
                />
              </div>
              <div className="gam-modal__field">
                <label>Notes / Value / XP</label>
                <input 
                  type="text" 
                  placeholder="Optional data..." 
                  onChange={(e) => setGenericModal({...genericModal, valField: e.target.value})} 
                />
              </div>
              <button className="gam-modal__submit" onClick={async () => {
                try {
                  if (genericModal.title === 'New Challenge') {
                    const response = await axios.post('http://localhost:5000/api/data/gamification/challenges', {
                      title: genericModal.titleField || 'New Challenge',
                      xp: parseInt(genericModal.valField) || 100,
                      difficulty: 'MEDIUM',
                      deadline: '12/31',
                      status: 'ACTIVE'
                    });
                    setChallenges([response.data, ...challenges]);
                  }
                  alert(`${genericModal.title} processed successfully!`);
                  setGenericModal({ show: false, title: '', desc: '', titleField: '', valField: '' });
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
