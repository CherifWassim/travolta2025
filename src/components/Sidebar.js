import React from 'react';

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Accueil' },
  { key: 'squads', label: 'Équipes' },
  { key: 'transfers', label: 'Transferts' },
  { key: 'store', label: 'Boutique' },
  { key: 'club', label: 'Club' }
];

export default function Sidebar({ active, onSelect, collapsed }) {
  return (
    <nav className={`sidebar ${collapsed ? 'collapsed' : ''}`} aria-label="Section navigation">
      <ul>
        {NAV_ITEMS.map(item => (
          <li key={item.key}>
            <button
              className={`nav-link ${active === item.key ? 'active' : ''}`}
              onClick={() => onSelect(item.key)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
