import React, { useState } from 'react';

export default function Login({ onSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    // Simple mock validation: require non-empty and rudimentary email shape
    const emailOk = /.+@.+\..+/.test(email);
    if (!emailOk) {
      setError('Veuillez saisir une adresse e-mail valide.');
      return;
    }
    if (!password) {
      setError('Veuillez saisir votre mot de passe.');
      return;
    }
    // Demo-only: mark as authenticated
    try {
      if (remember) {
        localStorage.setItem('demo_auth', '1');
      } else {
        sessionStorage.setItem('demo_auth', '1');
      }
    } catch (_) {
      // ignore storage errors
    }
    onSuccess?.();
  };

  return (
    <div className="login-wrap">
      <div className="login-card" role="dialog" aria-labelledby="login-title">
        {/* Header/wordmark area similar to EA's top area (no proprietary logos) */}
        <div style={{display:'flex', justifyContent:'center', marginBottom:12}}>
          <div style={{height:32, width:120, border:'1px solid #263040', borderRadius:6, display:'grid', placeItems:'center', fontWeight:800, letterSpacing:1}}>FC</div>
        </div>
        <h1 id="login-title" className="login-title">Connexion</h1>
        <p className="login-subtitle">Connectez-vous pour accéder à l'application (interface de démonstration).</p>
        <form onSubmit={handleSubmit} className="login-form">
          <label className="login-label">
            Adresse e-mail
            <input
              type="email"
              autoComplete="username"
              className="login-input"
              placeholder="votre@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="login-label">
            Mot de passe
            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                className="login-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="ghost"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </label>

          <div className="login-row">
            <label className="checkbox">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              Rester connecté
            </label>
            <a className="link" href="#" onClick={(e)=> e.preventDefault()}>Mot de passe oublié ?</a>
          </div>

          {error && <div className="login-error" role="alert">{error}</div>}

          <button type="submit" className="primary login-submit">Se connecter</button>
        </form>

        <div className="login-footer">
          <span className="muted">Vous n'avez pas de compte ?</span>
          <a className="link" href="#" onClick={(e)=> e.preventDefault()}>Créer un compte</a>
        </div>

        <p className="tiny muted">Note: Cet écran est une imitation de l'expérience de connexion à des fins de démonstration et ne se connecte pas aux services d'EA.</p>
      </div>
    </div>
  );
}
