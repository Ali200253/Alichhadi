import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function AuthGate() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const submit = async (e) => {
    e?.preventDefault?.();
    setLoading(true);
    setError(null);
    try {
      // try to login first
      const res = await fetch(`${API}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate('/home');
        return;
      }

      // if login failed, attempt register (user doesn't exist)
      const name = email.split('@')[0] || email;
      const reg = await fetch(`${API}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const regData = await reg.json();
      if (reg.ok) {
        localStorage.setItem('token', regData.token);
        localStorage.setItem('user', JSON.stringify(regData.user));
        navigate('/home');
        return;
      }

      // otherwise surface error from login or register
      throw new Error(data.message || regData.message || 'Authentication failed');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: '60px auto', padding: 20 }}>
      <h2 style={{ textAlign: 'center' }}>Sign in / Sign up</h2>
      <p style={{ textAlign: 'center' }} className="muted">Enter your email and password. If you don't have an account we'll create one for you.</p>

      <form onSubmit={submit} className="auth-form">
        <label>
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
        </label>
        <label>
          Password
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" minLength={6} required />
        </label>

        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 12 }}>
          <button type="submit" className="btn" disabled={loading}>{loading ? 'Please wait...' : 'Continue'}</button>
        </div>

        {error && <div className="error" style={{ marginTop: 12 }}>{error}</div>}
      </form>
    </div>
  );
}
