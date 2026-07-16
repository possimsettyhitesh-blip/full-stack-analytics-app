import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import image4 from '../assets/image4_transparent.png';

const API_URL = '';

export default function Login({ setSessionId }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(false);
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('sessionId', data.sessionId);
        setSessionId(data.sessionId);
        navigate('/dashboard');
      } else {
        setError(true);
      }
    } catch (error) {
      console.error("Login failed:", error);
      setError(true);
    }
  };

  return (
    <div className="login-container">
      <div className="login-image-panel">
        <img src={image4} alt="Eco illustration" className="login-hero-image" />
      </div>
      <div className="login-form-panel">
        <div className="login-logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
            <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
          </svg>
        </div>
        <h2>EcoTracker</h2>
        <p className="login-subtitle">Login to track your CO2 footprint</p>
        
        <div className="login-box">
          {error && <div className="error-message">Failed to login</div>}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Username</label>
              <input 
                type="text" 
                placeholder="Enter your username"
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                required 
              />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>
            <button type="submit" className="btn btn-login">Login / Register</button>
          </form>
        </div>
      </div>
    </div>
  );
}
