import React, { useState } from 'react';

export default function Transfers() {
  const [query, setQuery] = useState('');
  return (
    <section className="page">
      <h2>Transferts</h2>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Rechercher un joueur (factice)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="primary">Rechercher</button>
      </div>
      <p className="muted">Aucune recherche effectuée. Entrez un nom et cliquez sur Rechercher.</p>
    </section>
  );
}
