import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = '';

export default function Dashboard({ sessionId, setSessionId }) {
  const [reports, setReports] = useState([]);
  const [images, setImages] = useState([]);
  const [colorMode, setColorMode] = useState('light');
  const [showModal, setShowModal] = useState(false);
  const [finalCo2, setFinalCo2] = useState(0);
  const [clickCount, setClickCount] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const navigate = useNavigate();

  const fetchReports = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch(`${API_URL}/reports`);
      if (res.ok) {
        const data = await res.json();
        setReports(data);
      }
    } catch (err) {
      console.error("Fetch reports failed:", err);
    } finally {
      // Small delay for better UX feel
      setTimeout(() => setIsRefreshing(false), 600);
    }
  }, []);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const trackAction = async (action, additionalData = {}) => {
    try {
      await fetch(`${API_URL}/track`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, action, ...additionalData })
      });
    } catch (err) {
      console.error("Tracking failed:", err);
    }
  };

  const handleImageLoad = () => {
    // Generate one new high-quality image and append it
    const newImage = `https://picsum.photos/800/600?random=${Date.now()}`;
    setImages(prev => [...prev, newImage]);
    trackAction('IMAGE_LOAD');
  };

  const handleColorChange = () => {
    const newMode = colorMode === 'light' ? 'dark' : 'light';
    setColorMode(newMode);
    document.body.className = newMode;
    trackAction('COLOR_CHANGE', { colorMode: newMode });
  };

  const handleClickAction = () => {
    trackAction('CLICK');
    setClickCount(prev => prev + 1);
  };

  const handleLogout = async () => {
    try {
      const res = await fetch(`${API_URL}/logout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId })
      });
      if (res.ok) {
        const data = await res.json();
        setFinalCo2(data.co2Emission);
        setShowModal(true);
      }
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const closeSession = () => {
    setShowModal(false);
    localStorage.removeItem('sessionId');
    setSessionId(null);
    document.body.className = ''; // reset color mode
    navigate('/');
  };

  return (
    <div className="container dashboard-page">
      <div className="dashboard-header">
        <h1 className="dashboard-title">EcoTracker Dashboard</h1>
        <button className="btn-logout" onClick={handleLogout}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
          Logout
        </button>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>Interactive Actions</h2>
          <p className="card-subtitle">Interact with the page to simulate energy usage. Every action tracks CO2.</p>
          
          <div className="action-buttons">
            <button className="action-btn btn-green" onClick={handleImageLoad}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
              Load Images
            </button>
            <button className="action-btn btn-blue" onClick={handleColorChange}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a10 10 0 0 0-10 10c0 5.52 4.48 10 10 10s10-4.48 10-10c0-1-1-2-2-2h-1c-1.1 0-2-.9-2-2V8c0-1.1.9-2 2-2h1A10 10 0 0 0 12 2Z"></path><circle cx="7.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="10.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="14.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle></svg>
              Change Color
            </button>
            <button className="action-btn btn-purple" onClick={handleClickAction}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
              Click Action {clickCount > 0 && `(${clickCount})`}
            </button>
          </div>

          <h3 className="section-title">Loaded Images</h3>
          <div className="image-gallery">
            {images.map((src, idx) => (
              <img key={idx} src={src} alt="Loaded" onLoad={() => trackAction('IMAGE_LOAD_INDIVIDUAL')} />
            ))}
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header-row">
            <h2>Global CO2 Reports</h2>
            <button 
              className={`btn-refresh ${isRefreshing ? 'loading' : ''}`} 
              onClick={fetchReports}
              disabled={isRefreshing}
            >
              {isRefreshing ? (
                <>
                  <svg className="spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <circle cx="12" cy="12" r="10" strokeDasharray="31.4" strokeDashoffset="10"></circle>
                  </svg>
                  Refreshing...
                </>
              ) : 'Refresh'}
            </button>
          </div>
          
          <table className="reports-table">
            <thead>
              <tr>
                <th>Report ID</th>
                <th>Session ID</th>
                <th>CO2 Emitted (g)</th>
              </tr>
            </thead>
            <tbody>
              {reports.map(r => (
                <tr key={r.reportId}>
                  <td>#{r.reportId}</td>
                  <td>{r.sessionId}</td>
                  <td className="text-green">{r.co2Emission.toFixed(2)}</td>
                </tr>
              ))}
              {reports.length === 0 && (
                <tr>
                  <td colSpan="3" style={{textAlign: 'center'}}>No reports found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Session Ended</h3>
            <p>Total CO2 emitted in this session:<br /><strong>{finalCo2.toFixed(2)} grams</strong></p>
            <button className="btn" style={{backgroundColor: '#10b981'}} onClick={closeSession}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
