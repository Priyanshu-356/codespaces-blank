import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

function AdminDashboard({ onLogout }) {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalVoters: 1250,
    votedCount: 847,
    remainingCount: 403,
    votingPercentage: 67.76
  });

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const handleOpenVoterTerminal = () => {
    navigate('/voter');
  };

  // Mock data for recent voters
  const recentVoters = [
    { id: 1, voterId: 'V001234', name: 'John Doe', timestamp: '10:32 AM', status: 'Voted' },
    { id: 2, voterId: 'V001235', name: 'Jane Smith', timestamp: '10:28 AM', status: 'Voted' },
    { id: 3, voterId: 'V001236', name: 'Michael Johnson', timestamp: '10:15 AM', status: 'Voted' },
    { id: 4, voterId: 'V001237', name: 'Sarah Williams', timestamp: '09:50 AM', status: 'Voted' },
    { id: 5, voterId: 'V001238', name: 'Robert Brown', timestamp: '09:35 AM', status: 'Attempted Duplicate' },
  ];

  return (
    <div className="admin-container">
      <header className="admin-header">
        <div className="header-content">
          <div className="header-title">
            <h1>🗳️ Voting System Dashboard</h1>
          </div>
          <button className="logout-button" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="admin-main">
        <div className="dashboard-controls">
          <button className="open-voter-button" onClick={handleOpenVoterTerminal}>
            📱 Open Voter Terminal
          </button>
        </div>

        <div className="stats-container">
          <div className="stat-card total">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <div className="stat-label">Total Registered Voters</div>
              <div className="stat-value">{stats.totalVoters}</div>
            </div>
          </div>

          <div className="stat-card voted">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <div className="stat-label">Votes Casted</div>
              <div className="stat-value">{stats.votedCount}</div>
            </div>
          </div>

          <div className="stat-card pending">
            <div className="stat-icon">⏳</div>
            <div className="stat-content">
              <div className="stat-label">Remaining Voters</div>
              <div className="stat-value">{stats.remainingCount}</div>
            </div>
          </div>

          <div className="stat-card percentage">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <div className="stat-label">Voting Percentage</div>
              <div className="stat-value">{stats.votingPercentage}%</div>
            </div>
          </div>
        </div>

        <div className="chart-section">
          <div className="voting-progress">
            <h2>Voting Progress</h2>
            <div className="progress-bar-container">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${stats.votingPercentage}%` }}
                ></div>
              </div>
              <div className="progress-text">
                <span>{stats.votedCount} of {stats.totalVoters} voters</span>
              </div>
            </div>
          </div>

          <div className="pie-chart">
            <h2>Vote Distribution</h2>
            <div className="chart-placeholder">
              <svg viewBox="0 0 100 100">
                <circle 
                  cx="50" 
                  cy="50" 
                  r="45" 
                  fill="none" 
                  stroke="#667eea" 
                  strokeWidth="30"
                  strokeDasharray={`${stats.votingPercentage * 2.83} 283`}
                  transform="rotate(-90 50 50)"
                />
                <circle 
                  cx="50" 
                  cy="50" 
                  r="45" 
                  fill="none" 
                  stroke="#e0e0e0" 
                  strokeWidth="30"
                />
                <text x="50" y="50" textAnchor="middle" dy="0.3em" fontSize="20" fill="#333">
                  {Math.round(stats.votingPercentage)}%
                </text>
              </svg>
            </div>
          </div>
        </div>

        <div className="activity-section">
          <h2>Recent Voting Activity</h2>
          <div className="activity-table-wrapper">
            <table className="activity-table">
              <thead>
                <tr>
                  <th>Voter ID</th>
                  <th>Name</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentVoters.map((voter) => (
                  <tr key={voter.id} className={voter.status === 'Voted' ? 'voted' : 'attempted-duplicate'}>
                    <td>{voter.voterId}</td>
                    <td>{voter.name}</td>
                    <td>{voter.timestamp}</td>
                    <td>
                      <span className={`status-badge ${voter.status === 'Voted' ? 'success' : 'warning'}`}>
                        {voter.status === 'Voted' ? '✓ Voted' : '⚠ Duplicate Attempt'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
