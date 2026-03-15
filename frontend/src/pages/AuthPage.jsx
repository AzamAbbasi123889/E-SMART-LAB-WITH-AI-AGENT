import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axiosInstance';

export default function AuthPage() {
  const [tab, setTab] = useState('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '', role: 'student' });

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/auth/login', loginForm);
      const { user, token } = res.data;
      login(user, token);
      if (user.role === 'faculty') navigate('/faculty');
      else navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      console.log('Attempting register...', registerForm);
      const res = await api.post('/auth/register', registerForm);
      const { user, token } = res.data;
      console.log('Register successful:', { user, token });
      login(user, token);
      const target = user.role === 'faculty' ? '/faculty' : '/dashboard';
      console.log('Navigating to:', target);
      navigate(target);
    } catch (err) {
      console.error('Register error:', err.response?.data || err);
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-glow" />
      <div className="auth-card">
        <div className="auth-logo">
          <span className="logo-icon">🧠</span>
          <h1>E-Smart Tech Lab</h1>
          <p>Coding Practice Platform for BTech CSE</p>
        </div>

        <div className="auth-tabs">
          <button className={`auth-tab ${tab === 'login' ? 'active' : ''}`} onClick={() => { setTab('login'); setError(''); }}>
            Login
          </button>
          <button className={`auth-tab ${tab === 'register' ? 'active' : ''}`} onClick={() => { setTab('register'); setError(''); }}>
            Register
          </button>
        </div>

        {error && <div className="auth-error">⚠️ {error}</div>}
        
        <div style={{ position: 'fixed', bottom: '10px', right: '10px', opacity: 0.2 }}>
            <button onClick={() => { localStorage.clear(); window.location.href='/'; }} className="btn-secondary">Reset System</button>
        </div>

        {tab === 'login' ? (
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Email Address</label>
              <input className="form-input" type="email" placeholder="student@college.edu" required
                value={loginForm.email} onChange={e => setLoginForm({ ...loginForm, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input className="form-input" type="password" placeholder="Enter your password" required
                value={loginForm.password} onChange={e => setLoginForm({ ...loginForm, password: e.target.value })} />
            </div>
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }} disabled={loading}>
              {loading ? <><span className="spinner" /> Logging in...</> : '🚀 Login'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label>Full Name</label>
              <input className="form-input" type="text" placeholder="Your Name" required
                value={registerForm.name} onChange={e => setRegisterForm({ ...registerForm, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input className="form-input" type="email" placeholder="student@college.edu" required
                value={registerForm.email} onChange={e => setRegisterForm({ ...registerForm, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input className="form-input" type="password" placeholder="Create password" required
                value={registerForm.password} onChange={e => setRegisterForm({ ...registerForm, password: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Register As</label>
              <select className="form-input lang-select" value={registerForm.role}
                onChange={e => setRegisterForm({ ...registerForm, role: e.target.value })}>
                <option value="student">🎓 Student</option>
                <option value="faculty">👨‍🏫 Faculty</option>
              </select>
            </div>
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }} disabled={loading}>
              {loading ? <><span className="spinner" /> Creating account...</> : '✨ Create Account'}
            </button>
          </form>
        )}

        <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '1.5rem' }}>
          E-Smart Tech Lab © 2024 — BTech CSE Edition
        </p>
      </div>
    </div>
  );
}
