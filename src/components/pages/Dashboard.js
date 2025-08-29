import React from 'react';

export default function Dashboard() {
  return (
    <section className="page">
      <h2>Accueil</h2>
      <div className="cards">
        <div className="card">
          <h3>Équipe active</h3>
          <p>Aperçu rapide de votre équipe active. (Données factices)</p>
        </div>
        <div className="card">
          <h3>Objectifs</h3>
          <p>Terminez des objectifs quotidiens pour gagner des récompenses.</p>
        </div>
        <div className="card">
          <h3>Événements</h3>
          <p>Événements en cours et défis à relever.</p>
        </div>
      </div>
    </section>
  );
}
