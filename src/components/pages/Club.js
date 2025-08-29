import React from 'react';

export default function Club() {
  return (
    <section className="page">
      <h2>Club</h2>
      <p className="muted">Gérez votre club : badges, maillots, stades, etc. (interface factice)</p>
      <div className="cards">
        <div className="card"><h3>Badges</h3><p>3 objets</p></div>
        <div className="card"><h3>Maillots</h3><p>5 objets</p></div>
        <div className="card"><h3>Stades</h3><p>1 objet</p></div>
      </div>
    </section>
  );
}
