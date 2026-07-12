import React, { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import './Gamification.css';

const activeChallenges = [
  {
    title: 'Zero Waste Month',
    desc: "Reduce your office waste footprint by 20% compared to last quarter's average.",
    progress: 65,
    daysLeft: 14,
    icon: <path d="M12 2c-5.33 0-8 6.67-8 10 0 4.42 3.58 8 8 8s8-3.58 8-8c0-3.33-2.67-10-8-10zM12 18c-3.31 0-6-2.69-6-6 0-2.5 1.5-7 6-7s6 4.5 6 7c0 3.31-2.69 6-6 6z"/>
  },
  {
    title: 'Energy Vanguard',
    desc: 'Unplug all workstation devices before leaving. Verified via IoT sensor network.',
    progress: 82,
    daysLeft: 8,
    icon: <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
  },
  {
    title: 'Green Commuter',
    desc: 'Log 20 days of public transit or cycling to work this month.',
    progress: 45,
    daysLeft: 22,
    icon: <path d="M19 17h2v2h-2v-2zm0-14H5v14h14V3zm-2 12H7V5h10v10z"/>
  }
];

const badges = [
  { name: 'Bio-Guardian', locked: false, icon: <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zM11 7h2v6h-2zm0 8h2v2h-2z"/> },
  { name: 'Aqua Saver', locked: false, icon: <path d="M12 3c-1.27 1.5-7 8.35-7 12 0 3.87 3.13 7 7 7s7-3.13 7-7c0-3.65-5.73-10.5-7-12zm0 17c-2.76 0-5-2.24-5-5 0-2.3 3.6-7.85 5-9.67 1.4 1.81 5 7.35 5 9.67 0 2.76-2.24 5-5 5z"/> },
  { name: 'Solar Pioneer', locked: true, icon: <><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></> },
  { name: 'Policy Maven', locked: true, icon: <><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></> },
  { name: 'Circular King', locked: false, icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/> },
  { name: 'Social Ally', locked: false, icon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></> },
];

const leaderboard = [
  { rank: '01', name: 'Elena Rodriguez', dept: 'Legal & Compliance', pts: '15,840' },
  { rank: '02', name: 'Marcus Chen', dept: 'Engineering', pts: '14,200' },
  { rank: '03', name: 'You', dept: 'Sustainability', pts: '12,450', active: true },
  { rank: '04', name: 'Sarah Jenkins', dept: 'Operations', pts: '11,900' },
  { rank: '05', name: 'David Okafor', dept: 'Marketing', pts: '11,150' },
];

export default function GamificationPage() {
  const [activeTab, setActiveTab] = useState('challenges');

  return (
    <DashboardLayout searchPlaceholder="Search challenges...">
      <div className="gam-page">
        <header className="gam-header">
          <div className="gam-header-text">
            <span className="gam-kicker">Internal Engagement</span>
            <h1 className="gam-title">Gamification.</h1>
          </div>
          <div className="gam-score-card">
            <div className="gam-score-icon">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
            </div>
            <div className="gam-score-text">
              <span className="gam-score-label">Current Score</span>
              <span className="gam-score-value">12,450 <span style={{fontSize:'0.85rem', fontWeight:'normal'}}>pts</span></span>
            </div>
          </div>
        </header>

        <div className="gam-tabs">
          <button className={`gam-tab ${activeTab === 'challenges' ? 'gam-tab--active' : ''}`} onClick={() => setActiveTab('challenges')}>Challenges</button>
          <button className={`gam-tab ${activeTab === 'participation' ? 'gam-tab--active' : ''}`} onClick={() => setActiveTab('participation')}>Participation</button>
          <button className={`gam-tab ${activeTab === 'badges' ? 'gam-tab--active' : ''}`} onClick={() => setActiveTab('badges')}>Badges</button>
          <button className={`gam-tab ${activeTab === 'rewards' ? 'gam-tab--active' : ''}`} onClick={() => setActiveTab('rewards')}>Rewards</button>
          <button className={`gam-tab ${activeTab === 'leaderboard' ? 'gam-tab--active' : ''}`} onClick={() => setActiveTab('leaderboard')}>Leaderboard</button>
        </div>

        <div className="gam-section-header">
          <h3 className="gam-section-title">Active Challenges</h3>
          <div className="gam-nav-btns">
            <button className="gam-nav-btn"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg></button>
            <button className="gam-nav-btn"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg></button>
          </div>
        </div>

        <div className="gam-challenges-row">
          {activeChallenges.map((challenge, idx) => (
            <div className="gam-challenge-card" key={idx}>
              <div className="gam-challenge-header">
                <svg className="gam-challenge-icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {challenge.icon}
                </svg>
                <span className="gam-challenge-badge">{challenge.daysLeft} DAYS LEFT</span>
              </div>
              <h4 className="gam-challenge-title">{challenge.title}</h4>
              <p className="gam-challenge-desc">{challenge.desc}</p>
              <div className="gam-progress">
                <div className="gam-progress-top">
                  <span>Progress</span>
                  <span>{challenge.progress}%</span>
                </div>
                <div className="gam-progress-bg">
                  <div className="gam-progress-fill" style={{ width: `${challenge.progress}%` }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="gam-grid" style={{ marginTop: '3rem' }}>
          <div className="gam-badges-wrapper" style={{ marginTop: 0 }}>
            <div className="gam-section-header">
              <h3 className="gam-section-title">Badge Gallery</h3>
              <a href="#" className="gam-view-all">View All</a>
            </div>
            <div className="gam-badges-grid">
              {badges.map((badge, idx) => (
                <div className={`gam-badge-card ${badge.locked ? 'gam-badge-card--locked' : ''}`} key={idx}>
                  <div className={`gam-badge-icon-box ${badge.locked ? 'gam-badge-icon-box--locked' : ''}`}>
                    {badge.locked ? (
                      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    ) : (
                      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        {badge.icon}
                      </svg>
                    )}
                  </div>
                  <span className="gam-badge-name">{badge.name}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="gam-sidebar">
            <div className="gam-leaderboard">
              <div className="gam-leaderboard-header">
                <span>Global Leaderboard</span>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 21h8m-4-4v4m0-14V3M7.34 5.34l1.41 1.41M16.66 5.34l-1.41 1.41M2 12h2m18 0h-2m-3.66 6.66l-1.41-1.41M7.34 18.66l1.41-1.41"/></svg>
              </div>
              <div className="gam-lb-list">
                {leaderboard.map((user, idx) => (
                  <div className={`gam-lb-item ${user.active ? 'gam-lb-item--active' : ''}`} key={idx}>
                    <span className={`gam-lb-rank ${user.rank === '01' ? 'text-orange' : ''}`}>{user.rank}</span>
                    <div className="gam-lb-avatar">
                      <img src={`https://i.pravatar.cc/150?u=${user.name}`} alt={user.name} />
                    </div>
                    <div className="gam-lb-info">
                      <span className="gam-lb-name">{user.name}</span>
                      <span className="gam-lb-dept">{user.dept}</span>
                    </div>
                    <span className="gam-lb-pts">{user.pts} <span style={{fontSize:'0.65rem', fontWeight:'normal', color:'var(--text-secondary)'}}>PTS</span></span>
                  </div>
                ))}
              </div>
              <button className="gam-lb-btn">See Full Rankings</button>
            </div>
          </aside>
        </div>
      </div>
    </DashboardLayout>
  );
}
