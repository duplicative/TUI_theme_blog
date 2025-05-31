import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';
import TerminalLayout from './components/TerminalLayout';
import Home from './pages/Home';
import Blog from './pages/Blog';
import Articles from './pages/Articles';
import Feedz from './pages/Feedz';
import Posty from './pages/Posty';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Load terminal fonts
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    
    // Simulate terminal loading
    setTimeout(() => setLoaded(true), 1500);
    
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  if (!loaded) {
    return (
      <div className="fixed inset-0 bg-[#121212] flex size-full flex-col items-center justify-center gap-4 p-8 text-green-500 font-mono">
        <div className="text-xl text-[#A700FF]">&gt; Initializing terminal...</div>
        <div className="h-1 w-64 bg-green-900 rounded-full overflow-hidden">
          <div className="h-full bg-green-500 animate-pulse" style={{ width: '70%' }}></div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <TerminalLayout>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/feedz" element={<Feedz />} />
          <Route path="/posty" element={<Posty />} />
          <Route path="/" element={<Navigate to="/home" replace />} />
        </Routes>
      </TerminalLayout>
    </Router>
  );
}
