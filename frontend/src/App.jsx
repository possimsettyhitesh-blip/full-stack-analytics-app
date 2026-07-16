import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function App() {
  const [sessionId, setSessionId] = useState(localStorage.getItem('sessionId'));

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/" 
          element={sessionId ? <Navigate to="/dashboard" /> : <Login setSessionId={setSessionId} />} 
        />
        <Route 
          path="/dashboard" 
          element={sessionId ? <Dashboard sessionId={sessionId} setSessionId={setSessionId} /> : <Navigate to="/" />} 
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
