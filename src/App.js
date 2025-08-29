import React, { useState, useMemo } from 'react';
import './App.css';
import TopNav from './components/TopNav';
import Sidebar from './components/Sidebar';
import Dashboard from './components/pages/Dashboard';
import Squads from './components/pages/Squads';
import Transfers from './components/pages/Transfers';
import Store from './components/pages/Store';
import Club from './components/pages/Club';
import Login from './components/auth/Login';

function App() {
  const [active, setActive] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [authed, setAuthed] = useState(() => {
    try {
      return localStorage.getItem('demo_auth') === '1' || sessionStorage.getItem('demo_auth') === '1';
    } catch (_) {
      return false;
    }
  });

  const title = useMemo(() => {
    switch (active) {
      case 'squads':
        return 'Équipes';
      case 'transfers':
        return 'Transferts';
      case 'store':
        return 'Boutique';
      case 'club':
        return 'Club';
      default:
        return 'Accueil';
    }
  }, [active]);

  if (!authed) {
    return <Login onSuccess={() => setAuthed(true)} />;
  }

  return (
    <div className="app-root">
      <TopNav title={title} onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} onLogout={() => {
        try { localStorage.removeItem('demo_auth'); sessionStorage.removeItem('demo_auth'); } catch(_) {}
        setAuthed(false);
      }} />
      <div className="layout">
        <Sidebar active={active} onSelect={setActive} collapsed={sidebarCollapsed} />
        <main className="content" role="main">
          {active === 'dashboard' && <Dashboard />}
          {active === 'squads' && <Squads />}
          {active === 'transfers' && <Transfers />}
          {active === 'store' && <Store />}
          {active === 'club' && <Club />}
        </main>
      </div>
      <footer className="footer">Interface factice inspirée de EA Sports FC Ultimate Team. Aucune affiliation.</footer>
    </div>
  );
}

export default App;
