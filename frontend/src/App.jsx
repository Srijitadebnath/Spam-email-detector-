import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <div className="relative min-h-screen overflow-hidden bg-[var(--bg-main)] text-[var(--text-main)] font-[var(--font-body)]">
        <div className="blob bg-[var(--color-brand-teal)] w-[400px] h-[400px] top-[-100px] left-[-100px]"></div>
        <div className="blob bg-[var(--color-brand-pink)] w-[300px] h-[300px] bottom-[-50px] right-[-50px]" style={{ animationDelay: '2s' }}></div>
        
        <div className="relative z-10 w-full h-full min-h-screen">
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/landing" element={<Landing />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;