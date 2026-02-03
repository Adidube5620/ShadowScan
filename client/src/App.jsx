import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import Teams from './pages/Teams';
import DefenceOps from './pages/DefenceOps';
import TacticalVods from './pages/TacticalVods';
import Settings from './pages/Settings';
import EsportsDashboard from './pages/EsportsDashboard';
import PlaceholderPage from './pages/PlaceholderPage';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard/:teamId" element={<Dashboard />} />
          {/* Fallback to Home if just /dashboard is hit without ID */}
          <Route path="/dashboard" element={<Navigate to="/" replace />} />

          {/* New Routes */}
          <Route path="/teams" element={<Teams />} />
          <Route path="/defensive-ops" element={<DefenceOps />} />
          <Route path="/vods" element={<TacticalVods />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/esports" element={<EsportsDashboard />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
