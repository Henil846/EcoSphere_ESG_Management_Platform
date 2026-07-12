import React, { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import './Environmental.css';

const emissionFactors = [
  { category: 'Grid Electricity (Global)', unit: 'kgCO2e / kWh', factor: '0.4752', date: 'Oct 12, 2024' },
  { category: 'Natural Gas (Industrial)', unit: 'kgCO2e / Therm', factor: '5.3060', date: 'Sep 28, 2024' },
  { category: 'Aviation Fuel (Short Haul)', unit: 'kgCO2e / Passenger-km', factor: '0.2450', date: 'Aug 15, 2024' },
  { category: 'Container Shipping (Trans-Pac)', unit: 'kgCO2e / TEU-km', factor: '0.0161', date: 'Oct 01, 2024' },
  { category: 'Landfill Waste (Mixed)', unit: 'kgCO2e / Tonne', factor: '452.12', date: 'Jul 30, 2024' },
  { category: 'Recycled Aluminum', unit: 'kgCO2e / kg', factor: '0.4500', date: 'Oct 20, 2024' },
];

const envGoals = [
  { name: 'Net Zero Scope 2', pct: '78%', value: 78, desc: 'Target: December 2026. Transitioning European data centers to 100% renewable energy.' },
  { name: 'Water Neutrality', pct: '42%', value: 42, desc: 'Target: June 2028. Implementation of closed-loop recycling at Singapore fab.' },
  { name: 'Supply Chain Circularity', pct: '15%', value: 15, desc: 'Target: 2030. Initiating vendor buy-back programs for all tier-1 hardware components.' },
];

export default function EnvironmentalPage() {
  const [activeTab, setActiveTab] = useState('factors');

  return (
    <DashboardLayout searchPlaceholder="Search data points...">
      <div className="env-page">
        <header className="env-header">
          <h1 className="env-title">Environmental.</h1>
          <p className="env-subtitle">
            Comprehensive monitoring of ecological impact vectors, carbon accounting, and strategic sustainability objectives.
          </p>
        </header>

        <div className="env-tabs">
          <button 
            className={`env-tab ${activeTab === 'factors' ? 'env-tab--active' : ''}`}
            onClick={() => setActiveTab('factors')}
          >
            Emission Factors
          </button>
          <button 
            className={`env-tab ${activeTab === 'profiles' ? 'env-tab--active' : ''}`}
            onClick={() => setActiveTab('profiles')}
          >
            Product ESG Profiles
          </button>
          <button 
            className={`env-tab ${activeTab === 'carbon' ? 'env-tab--active' : ''}`}
            onClick={() => setActiveTab('carbon')}
          >
            Carbon Transactions
          </button>
          <button 
            className={`env-tab ${activeTab === 'goals' ? 'env-tab--active' : ''}`}
            onClick={() => setActiveTab('goals')}
          >
            Environmental Goals
          </button>
        </div>

        <div className="env-grid">
          <div className="env-main-content">
            <div className="env-data-header">
              <div>
                <h2 className="env-data-title">Global Emission Factors</h2>
                <p className="env-data-desc">Current coefficients for Scope 1, 2, and 3 calculations.</p>
              </div>
              <div className="env-data-actions">
                <button className="env-btn env-btn--primary">Export CSV</button>
                <button className="env-btn env-btn--outline">Filters</button>
              </div>
            </div>

            <div className="env-table-wrapper">
              <table className="env-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Unit</th>
                    <th>Emission Factor</th>
                    <th>Last Updated</th>
                  </tr>
                </thead>
                <tbody>
                  {emissionFactors.map((item, idx) => (
                    <tr key={idx}>
                      <td>
                        <div className="env-cell-category">
                          <span className="env-status-dot"></span>
                          {item.category}
                        </div>
                      </td>
                      <td className="env-cell-unit">{item.unit}</td>
                      <td className="env-cell-factor">{item.factor}</td>
                      <td className="env-cell-date">{item.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <aside className="env-sidebar">
            <div>
              <h3 className="env-goals-title">Environmental Goals</h3>
              {envGoals.map((goal, idx) => (
                <div className="env-goal" key={idx}>
                  <div className="env-goal-top">
                    <span className="env-goal-name">{goal.name}</span>
                    <span className="env-goal-pct">{goal.pct}</span>
                  </div>
                  <div className="env-goal-bar-bg">
                    <div className="env-goal-bar-fill" style={{ width: `${goal.value}%` }}></div>
                  </div>
                  <p className="env-goal-desc">{goal.desc}</p>
                </div>
              ))}
            </div>

            <div className="env-alert-widget">
              <h4 className="env-alert-title">Emission spikes detected.</h4>
              <p className="env-alert-desc">Regional logistics in Southeast Asia showing 12% above-baseline intensity.</p>
              <a href="#" className="env-alert-link">Review Logistics Data</a>
            </div>
          </aside>
        </div>
      </div>
    </DashboardLayout>
  );
}
