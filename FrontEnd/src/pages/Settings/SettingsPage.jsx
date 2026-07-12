import React, { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import './Settings.css';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('DEPARTMENTS');
  
  const [toggles, setToggles] = useState({
    emissionCalc: true,
    requireEvidence: false,
    autoAward: true,
    emailAlerts: false
  });

  const handleToggle = (key) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const departments = [
    { name: 'Manufacturing', code: 'MFG', head: 'S. Nair', parent: '—', employees: '134', status: 'ACTIVE' },
    { name: 'Logistics', code: 'LOG', head: 'R. Iyer', parent: 'Manufacturing', employees: '58', status: 'ACTIVE' },
    { name: 'Corporate', code: 'COF', head: 'A. Mehta', parent: '—', employees: '41', status: 'ACTIVE' },
  ];

  return (
    <DashboardLayout searchPlaceholder="System / Configuration">
      <div className="set-page">
        <header className="set-header">
          <h1 className="set-title">Settings.</h1>
          <p className="set-subtitle">
            Configure enterprise-wide ESG parameters, department permissions, and notification protocols.
          </p>
        </header>

        <div className="set-tabs">
          {['DEPARTMENTS', 'CATEGORIES', 'ESG CONFIGURATION', 'NOTIFICATION SETTINGS'].map(tab => (
            <button
              key={tab}
              className={`set-tab-btn ${activeTab === tab ? 'set-tab-btn--active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="set-actions">
          <button className="set-action-btn set-action-btn--primary">
            + NEW DEPARTMENT
          </button>
          <button className="set-action-btn">EDIT</button>
          <button className="set-action-btn">DELETE</button>
        </div>

        <div className="set-table-container">
          <table className="set-table">
            <thead>
              <tr>
                <th>NAME</th>
                <th>CODE</th>
                <th>HEAD</th>
                <th>PARENT DEPT</th>
                <th>EMPLOYEES</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((dept, idx) => (
                <tr key={idx}>
                  <td>{dept.name}</td>
                  <td className="set-td-muted">{dept.code}</td>
                  <td>{dept.head}</td>
                  <td className="set-td-muted">{dept.parent}</td>
                  <td>{dept.employees}</td>
                  <td>
                    <span className="set-status-pill">{dept.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="set-esg-section">
          <h3 className="set-esg-kicker">ESG CONFIGURATION & NOTIFICATIONS</h3>
          
          <div className="set-toggle-list">
            <div className="set-toggle-row">
              <span className="set-toggle-label">Enable auto emission calculation</span>
              <button 
                className={`set-toggle-switch ${toggles.emissionCalc ? 'set-toggle-switch--on' : ''}`}
                onClick={() => handleToggle('emissionCalc')}
              >
                <div className="set-toggle-knob">
                  {toggles.emissionCalc && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
                </div>
              </button>
            </div>
            
            <div className="set-toggle-row">
              <span className="set-toggle-label">Require evidence for all CSR activities</span>
              <button 
                className={`set-toggle-switch ${toggles.requireEvidence ? 'set-toggle-switch--on' : ''}`}
                onClick={() => handleToggle('requireEvidence')}
              >
                <div className="set-toggle-knob">
                  {toggles.requireEvidence && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
                </div>
              </button>
            </div>

            <div className="set-toggle-row">
              <span className="set-toggle-label">Auto-award badges on challenge completion</span>
              <button 
                className={`set-toggle-switch ${toggles.autoAward ? 'set-toggle-switch--on' : ''}`}
                onClick={() => handleToggle('autoAward')}
              >
                <div className="set-toggle-knob">
                  {toggles.autoAward && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
                </div>
              </button>
            </div>

            <div className="set-toggle-row">
              <span className="set-toggle-label">Email alerts for new compliance issues</span>
              <button 
                className={`set-toggle-switch ${toggles.emailAlerts ? 'set-toggle-switch--on' : ''}`}
                onClick={() => handleToggle('emailAlerts')}
              >
                <div className="set-toggle-knob">
                  {toggles.emailAlerts && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
                </div>
              </button>
            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
