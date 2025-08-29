import React from 'react';

export default function TopNav({ title, onToggleSidebar, onLogout }) {
  return (
    <header className="topnav">
      <button className="icon-button" aria-label="Toggle menu" onClick={onToggleSidebar}>
        ☰
      </button>
      <h1 className="app-title">FC Ultimate Team • {title}</h1>
      <div className="spacer" />
      <button className="icon-button" aria-label="Notifications">🔔</button>
      <button className="icon-button" aria-label="Logout" onClick={onLogout}>Déconnexion</button>
      <button className="avatar" aria-label="Profile">UT</button>
    </header>
  );
}
