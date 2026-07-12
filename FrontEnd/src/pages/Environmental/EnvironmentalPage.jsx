import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DashboardLayout from '../../components/DashboardLayout';
import './Environmental.css';

export default function EnvironmentalPage() {
  const [activeTab, setActiveTab] = useState('ENVIRONMENTAL GOALS');
  const [filterQuery, setFilterQuery] = useState('');
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [genericModal, setGenericModal] = useState({ show: false, title: '', desc: '' });
  const [newGoal, setNewGoal] = useState({ name: '', dept: '', target: '', current: '' });

  const [goals, setGoals] = useState([]);

  const fetchGoals = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/environmental/goals');
      setGoals(response.data);
    } catch (error) {
      console.error("Error fetching goals", error);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const filteredGoals = goals.filter(g => 
    g.name.toLowerCase().includes(filterQuery.toLowerCase()) || 
    g.dept.toLowerCase().includes(filterQuery.toLowerCase()) ||
    g.scope.toLowerCase().includes(filterQuery.toLowerCase())
  );

  const handleAddGoal = async () => {
    if (newGoal.name) {
      try {
        const payload = {
          ...newGoal,
          scope: 'Scope 1 - Direct',
          progress: 0,
          deadline: '2026-12-31',
          status: 'blue'
        };
        const response = await axios.post('http://localhost:5000/api/environmental/goals', payload);
        setGoals([response.data, ...goals]);
        setNewGoal({ name: '', dept: '', target: '', current: '' });
        setShowGoalModal(false);
      } catch (error) {
        console.error("Error adding goal", error);
      }
    }
  };

  const handleDelete = async () => {
    if (goals.length > 0) {
      const confirmDelete = window.confirm("Are you sure you want to delete the last goal?");
      if (confirmDelete) {
        try {
          // Delete the most recently added goal (first in array usually, or last depending on sort)
          // Since backend sorts by createdAt DESC, goals[0] is the newest.
          const goalToDelete = goals[0];
          await axios.delete(`http://localhost:5000/api/environmental/goals/${goalToDelete.id}`);
          setGoals(goals.slice(1));
        } catch (error) {
          console.error("Error deleting goal", error);
        }
      }
    }
  };

  const handleExport = () => {
    alert("Exporting data to CSV...");
  };

  return (
    <DashboardLayout searchPlaceholder="Search across environmental data...">
      <div className="env-page">
        <header className="env-header">
          <h1 className="env-title">Environmental.</h1>
          <p className="env-subtitle">
            Comprehensive monitoring of ecological impact vectors and carbon accounting.
          </p>
        </header>

        <div className="env-tabs-container">
          <div className="env-tabs">
            {['EMISSION FACTORS', 'PRODUCT ESG PROFILES', 'CARBON TRANSACTIONS', 'ENVIRONMENTAL GOALS'].map((tab) => (
              <button 
                key={tab}
                className={`env-tab ${activeTab === tab ? 'env-tab--active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'ENVIRONMENTAL GOALS' && (
          <>
            <div className="env-actions-row">
              <div className="env-actions-left">
            <button className="env-btn env-btn-primary" onClick={() => setShowGoalModal(true)}>+ NEW GOAL</button>
            <button className="env-btn env-btn-outline" onClick={() => alert('Select a goal to edit')}>EDIT</button>
            <button className="env-btn env-btn-outline" onClick={handleDelete}>DELETE</button>
            <button className="env-btn env-btn-outline" onClick={handleExport}>
              EXPORT
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
          </div>
          <div className="env-actions-right">
            <div className="env-filter-box">
              <input 
                type="text" 
                placeholder="Filter by status..." 
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
              />
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>
            </div>
          </div>
        </div>

        <div className="env-table-card">
          <table className="env-table">
            <thead>
              <tr>
                <th>NAME</th>
                <th>DEPARTMENT</th>
                <th className="text-right">TARGET CO₂</th>
                <th className="text-right">CURRENT CO₂</th>
                <th>PROGRESS</th>
                <th>DEADLINE</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredGoals.map((goal, idx) => (
                <tr key={idx}>
                  <td>
                    <div className="env-goal-name-block">
                      <strong className="env-goal-name">{goal.name}</strong>
                      <span className="env-goal-scope">{goal.scope}</span>
                    </div>
                  </td>
                  <td>{goal.dept}</td>
                  <td className="text-right">{goal.target}</td>
                  <td className="text-right">{goal.current}</td>
                  <td>
                    <div className="env-progress-cell">
                      <div className="env-progress-bar-bg">
                        <div className="env-progress-bar-fill" style={{ width: `${goal.progress}%` }}></div>
                      </div>
                      <span className="env-progress-val">{goal.progress}%</span>
                    </div>
                  </td>
                  <td>{goal.deadline}</td>
                  <td>
                    <div className={`env-status-circle env-status-circle--${goal.status}`}></div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="env-bottom-grid">
          <div className="env-widget">
            <h3 className="env-widget-title">ACTIVE INITIATIVES</h3>
            <div className="env-widget-val">12</div>
            <div className="env-widget-subtext env-text-blue">+2 from last quarter</div>
          </div>
          
          <div className="env-widget">
            <h3 className="env-widget-title">TOTAL REDUCTION</h3>
            <div className="env-widget-val">568 t</div>
            <div className="env-widget-subtext">Cumulative CO₂ impact</div>
          </div>
          
          <div className="env-widget env-widget--regional">
            <h3 className="env-widget-title">REGIONAL PROGRESS</h3>
            <div className="env-widget-val">92%</div>
            <div className="env-widget-subtext">EMEA Cluster average</div>
            <svg className="env-widget-bg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          </div>
        </div>
      </>
        )}

        {activeTab === 'EMISSION FACTORS' && (
          <div className="env-table-card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Emission Factors Database</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Manage and update your carbon conversion factors here.</p>
            <button className="env-btn env-btn-primary" style={{ margin: '0 auto' }} onClick={() => setGenericModal({ show: true, title: 'Create New Factor', desc: 'Enter details for a new carbon conversion factor.' })}>+ NEW FACTOR</button>
          </div>
        )}

        {activeTab === 'PRODUCT ESG PROFILES' && (
          <div className="env-table-card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Product ESG Profiles</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Lifecycle assessments and ESG ratings for your product portfolio.</p>
            <button className="env-btn env-btn-primary" style={{ margin: '0 auto' }} onClick={() => setGenericModal({ show: true, title: 'Add Product Profile', desc: 'Input lifecycle assessment data for a product.' })}>ADD PRODUCT</button>
          </div>
        )}

        {activeTab === 'CARBON TRANSACTIONS' && (
          <div className="env-table-card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Carbon Transactions</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Track carbon credit purchases, offsets, and trades.</p>
            <button className="env-btn env-btn-primary" style={{ margin: '0 auto' }} onClick={() => setGenericModal({ show: true, title: 'Record Transaction', desc: 'Log a new carbon offset or credit purchase.' })}>RECORD TRANSACTION</button>
          </div>
        )}
      </div>
      
      <footer className="env-footer">
        <div className="env-footer-brand">
          <div className="env-footer-logo">EcoSphere</div>
          <div className="env-footer-copy">© 2024 EcoSphere Enterprise. All rights reserved.</div>
        </div>
        <div className="env-footer-links">
          <a href="#" className="env-footer-link">Privacy Policy</a>
          <a href="#" className="env-footer-link">Compliance</a>
          <a href="#" className="env-footer-link">Support</a>
        </div>
      </footer>

      {showGoalModal && (
        <div className="env-modal-overlay" onClick={() => setShowGoalModal(false)}>
          <div className="env-modal" onClick={e => e.stopPropagation()}>
            <button className="env-modal__close" onClick={() => setShowGoalModal(false)}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <h2 className="env-modal__title">Create New Goal</h2>
            <p className="env-modal__desc">Define a new environmental target for your department.</p>
            
            <div className="env-modal__form">
              <div className="env-modal__field">
                <label>Goal Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Reduce Plastic Waste" 
                  value={newGoal.name}
                  onChange={e => setNewGoal({...newGoal, name: e.target.value})}
                />
              </div>
              <div className="env-modal__field">
                <label>Department</label>
                <select value={newGoal.dept} onChange={e => setNewGoal({...newGoal, dept: e.target.value})}>
                  <option value="">Select Department...</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Logistics">Logistics</option>
                  <option value="Corporate">Corporate</option>
                  <option value="R&D">R&D</option>
                </select>
              </div>
              <div className="env-modal__field">
                <label>Target Reduction (CO2e or tons)</label>
                <input 
                  type="text" 
                  placeholder="e.g. 50 t" 
                  value={newGoal.target}
                  onChange={e => setNewGoal({...newGoal, target: e.target.value})}
                />
              </div>
              <button className="env-modal__submit" onClick={handleAddGoal}>Create Goal</button>
            </div>
          </div>
        </div>
      )}

      {genericModal.show && (
        <div className="env-modal-overlay" onClick={() => setGenericModal({ show: false, title: '', desc: '' })}>
          <div className="env-modal" onClick={e => e.stopPropagation()}>
            <button className="env-modal__close" onClick={() => setGenericModal({ show: false, title: '', desc: '' })}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <h2 className="env-modal__title">{genericModal.title}</h2>
            <p className="env-modal__desc">{genericModal.desc}</p>
            
            <div className="env-modal__form">
              <div className="env-modal__field">
                <label>Name / Identifier</label>
                <input type="text" placeholder="Enter details..." />
              </div>
              <div className="env-modal__field">
                <label>Value</label>
                <input type="number" placeholder="Enter amount..." />
              </div>
              <button className="env-modal__submit" onClick={() => {
                alert(`${genericModal.title} successfully recorded!`);
                setGenericModal({ show: false, title: '', desc: '' });
              }}>Submit</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
