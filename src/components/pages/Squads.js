import React from 'react';

const mockPlayers = [
  { id: 1, name: 'J. Doe', pos: 'ST', rating: 84 },
  { id: 2, name: 'A. Smith', pos: 'CM', rating: 82 },
  { id: 3, name: 'M. Dupont', pos: 'CB', rating: 80 },
];

export default function Squads() {
  return (
    <section className="page">
      <h2>Équipes</h2>
      <div className="squad-grid">
        {mockPlayers.map(p => (
          <div key={p.id} className="player-card">
            <div className="rating">{p.rating}</div>
            <div className="pos">{p.pos}</div>
            <div className="name">{p.name}</div>
          </div>
        ))}
      </div>
      <button className="primary">Gérer l'équipe</button>
    </section>
  );
}
