import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function Landing() {
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e?.preventDefault?.();
    setLoading(true);
    setError(null);
    try {
      // Try login first
      const res = await fetch(`${API}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      let data = null;
      try { data = await res.json(); } catch (err) { }

      if (res.ok) {
        console.log('Login success', { data });
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate('/home');
        return;
      }

      // If login failed, try to register automatically (create account)
      const name = email.split('@')[0] || email;
      const reg = await fetch(`${API}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      let regData = null;
      try { regData = await reg.json(); } catch (err) { }
      if (reg.ok) {
        console.log('Auto-register success', { regData });
        localStorage.setItem('token', regData.token);
        localStorage.setItem('user', JSON.stringify(regData.user));
        navigate('/home');
        return;
      }

      // otherwise show error from login or register (prefer JSON message)
      const msg = (data && data.message) || (regData && regData.message) || (res.statusText ? `${res.status} ${res.statusText}` : `Server error (${res.status})`);
      console.error('Auth failure', { loginResp: { status: res.status, body: data }, registerResp: { status: reg.status, body: regData } });
      throw new Error(msg);
    } catch (err) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        setError('Network error: could not reach the API server. Is the backend running?');
      } else {
        setError(err.message || 'Authentication failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <div style={{ textAlign: 'center', maxWidth: 600 }}>
        <h1>Welcome to Car Store</h1>
        <p className="muted">Browse curated electric and sports cars — click Enter to continue to the site.</p>

        <div style={{ marginTop: 24, display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button className="btn" onClick={() => navigate('/home')}>Enter</button>
          <button className="btn outline" onClick={() => setShowLogin((s) => !s)}>Login</button>
        </div>

        {showLogin && (
          <form onSubmit={submit} style={{ marginTop: 18, maxWidth: 360, marginLeft: 'auto', marginRight: 'auto' }} className="auth-form">
            <label style={{ display: 'block', textAlign: 'left', marginBottom: 8 }}>
              Email
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
            </label>
            <label style={{ display: 'block', textAlign: 'left', marginBottom: 8 }}>
              Password
              <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
            </label>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 8 }}>
              <button type="submit" className="btn" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
              <button type="button" className="btn outline" onClick={() => setShowLogin(false)}>Cancel</button>
            </div>
            {error && <div className="error" style={{ marginTop: 8 }}>{error}</div>}
          </form>
        )}
      </div>
    </main>
  );
}
