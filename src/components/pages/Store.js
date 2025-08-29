import React from 'react';

export default function Store() {
  return (
    <section className="page">
      <h2>Boutique</h2>
      <div className="cards">
        <div className="card">
          <h3>Pack Bronze</h3>
          <p>Contenu aléatoire (factice)</p>
          <button className="primary">Acheter 400</button>
        </div>
        <div className="card">
          <h3>Pack Argent</h3>
          <p>Contenu aléatoire (factice)</p>
          <button className="primary">Acheter 2500</button>
        </div>
        <div className="card">
          <h3>Pack Or</h3>
          <p>Contenu aléatoire (factice)</p>
          <button className="primary">Acheter 7500</button>
        </div>
      </div>
    </section>
  );
}
