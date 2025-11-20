import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './VoterScanPage.css';

function VoterScanPage() {
  const navigate = useNavigate();
  const [scanning, setScanning] = useState(false);
  const [scannedVoter, setScannedVoter] = useState(null);
  const [error, setError] = useState('');

  // Mock voter database
  const mockVoterDatabase = {
    'FP001': { voterId: 'V001234', name: 'John Doe', hasVoted: true },
    'FP002': { voterId: 'V001235', name: 'Jane Smith', hasVoted: true },
    'FP003': { voterId: 'V001236', name: 'Michael Johnson', hasVoted: false },
    'FP004': { voterId: 'V001237', name: 'Sarah Williams', hasVoted: true },
    'FP005': { voterId: 'V001238', name: 'Robert Brown', hasVoted: false },
  };

  const handleScan = () => {
    setScanning(true);
    setError('');
    setScannedVoter(null);

    // Simulate fingerprint scanning
    setTimeout(() => {
      // Randomly select a voter from mock database
      const fingerprints = Object.keys(mockVoterDatabase);
      const randomFingerprint = fingerprints[Math.floor(Math.random() * fingerprints.length)];
      const voter = mockVoterDatabase[randomFingerprint];

      setScannedVoter(voter);
      setScanning(false);
    }, 2000);
  };

  const handleClearResult = () => {
    setScannedVoter(null);
    setError('');
  };

  const handleConfirmVote = () => {
    if (scannedVoter && !scannedVoter.hasVoted) {
      // Mark as voted
      setScannedVoter({ ...scannedVoter, hasVoted: true });
      setTimeout(() => {
        alert('Vote successfully casted!');
        handleClearResult();
      }, 500);
    }
  };

  return (
    <div className="voter-scan-container">
      <div className="scan-header">
        <h1>📱 Voter Fingerprint Scanner</h1>
        <button className="back-button" onClick={() => navigate('/admin')}>← Back to Admin</button>
      </div>

      <main className="scan-main">
        <div className="scanner-section">
          <div className={`scanner-window ${scanning ? 'scanning' : ''} ${scannedVoter ? 'scanned' : ''}`}>
            <div className="scanner-content">
              {!scanning && !scannedVoter && (
                <>
                  <div className="fingerprint-icon-large">👆</div>
                  <p>Place your finger on the scanner</p>
                </>
              )}

              {scanning && (
                <>
                  <div className="scanner-animation">
                    <div className="scanner-wave"></div>
                    <div className="scanner-wave"></div>
                    <div className="scanner-wave"></div>
                  </div>
                  <p>Scanning fingerprint...</p>
                </>
              )}

              {scannedVoter && !scanning && (
                <div className="voter-info-display">
                  <div className="checkmark-animation">✓</div>
                  <p className="status-text">Voter Identified!</p>
                </div>
              )}
            </div>
          </div>

          <button 
            className="scan-button"
            onClick={handleScan}
            disabled={scanning || scannedVoter}
          >
            {scanning ? 'Scanning...' : scannedVoter ? 'Scan Complete' : 'Start Scan'}
          </button>
        </div>

        {scannedVoter && (
          <div className={`voter-details-section ${scannedVoter.hasVoted ? 'voted' : 'pending'}`}>
            <div className="voter-card">
              <div className="voter-card-header">
                <h2>Voter Information</h2>
                <span className={`status-indicator ${scannedVoter.hasVoted ? 'voted' : 'not-voted'}`}>
                  {scannedVoter.hasVoted ? '✓ Already Voted' : '⏳ Not Voted Yet'}
                </span>
              </div>

              <div className="voter-details">
                <div className="detail-item">
                  <span className="detail-label">Voter ID:</span>
                  <span className="detail-value">{scannedVoter.voterId}</span>
                </div>

                <div className="detail-item">
                  <span className="detail-label">Name:</span>
                  <span className="detail-value">{scannedVoter.name}</span>
                </div>

                <div className="detail-item">
                  <span className="detail-label">Voting Status:</span>
                  <span className={`detail-value ${scannedVoter.hasVoted ? 'voted-status' : 'pending-status'}`}>
                    {scannedVoter.hasVoted ? 'Voted' : 'Eligible to Vote'}
                  </span>
                </div>
              </div>

              <div className="voter-card-actions">
                {scannedVoter.hasVoted ? (
                  <div className="already-voted-message">
                    <div className="warning-icon">⚠️</div>
                    <p>This voter has already cast their vote. Duplicate voting is not allowed.</p>
                  </div>
                ) : (
                  <>
                    <button className="confirm-vote-button" onClick={handleConfirmVote}>
                      ✓ Confirm Vote
                    </button>
                    <button className="cancel-button" onClick={handleClearResult}>
                      Cancel
                    </button>
                  </>
                )}

                {scannedVoter.hasVoted && !error && (
                  <button className="clear-button" onClick={handleClearResult}>
                    Scan Next Voter
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="error-section">
            <div className="error-box">
              <p className="error-title">Scan Failed</p>
              <p className="error-message">{error}</p>
              <button className="retry-button" onClick={handleClearResult}>
                Try Again
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="scan-footer">
        <p>Biometric Voting System | Fingerprint Authentication Enabled</p>
      </footer>
    </div>
  );
}

export default VoterScanPage;
