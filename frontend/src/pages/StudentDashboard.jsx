import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';

const DIFFICULTY_MAP = {
  easy: 'badge-easy',
  medium: 'badge-medium',
  hard: 'badge-hard',
};

export default function StudentDashboard() {
  const { user } = useAuth();
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  if (!user) return null;

  useEffect(() => {
    console.log('StudentDashboard: Fetching problems...');
    api.get('/problems')
      .then(res => {
        console.log('StudentDashboard: Problems loaded:', res.data.length);
        setProblems(res.data);
      })
      .catch((err) => {
        console.error('StudentDashboard: Load failed:', err);
        setError('Failed to load problems');
      })
      .finally(() => setLoading(false));
  }, []);

  console.log('StudentDashboard: Rendering...', { user: user?.name, problemsCount: problems.length, loading });

  const filtered = problems.filter(p =>
    p.title?.toLowerCase().includes(search.toLowerCase()) ||
    p.difficulty?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <div className="page-container">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 className="page-title">Welcome back, <span style={{ background: 'var(--gradient-blue)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{user?.name} 👋</span></h1>
            <p className="page-subtitle">Pick a problem and start coding. You've got this!</p>
          </div>
          <input
            className="form-input"
            style={{ maxWidth: '280px' }}
            placeholder="🔍 Search problems..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{problems.length}</div>
            <div className="stat-label">Total Problems</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{problems.filter(p => p.difficulty === 'easy').length}</div>
            <div className="stat-label">Easy</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{problems.filter(p => p.difficulty === 'medium').length}</div>
            <div className="stat-label">Medium</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{problems.filter(p => p.difficulty === 'hard').length}</div>
            <div className="stat-label">Hard</div>
          </div>
        </div>

        {loading && <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '3rem' }}>⏳ Loading problems...</p>}
        {error && <p style={{ color: 'var(--accent-red)', textAlign: 'center', padding: '2rem' }}>⚠️ {error}</p>}

        <div className="problems-grid">
          {filtered.map((problem, idx) => (
            <Link key={problem.id} to={`/problem/${problem.id}`} className="problem-card">
              <div className="problem-card-left">
                <div className="problem-number">{idx + 1}</div>
                <div className="problem-info">
                  <h3>{problem.title}</h3>
                  <p>{problem.description?.slice(0, 80)}...</p>
                </div>
              </div>
              <div className="problem-card-right">
                <span className={`badge ${DIFFICULTY_MAP[problem.difficulty?.toLowerCase()] || 'badge-easy'}`}>
                  {problem.difficulty}
                </span>
                <span style={{ color: 'var(--text-muted)', fontSize: '1.25rem' }}>→</span>
              </div>
            </Link>
          ))}
          {!loading && filtered.length === 0 && (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '3rem' }}>No problems found.</p>
          )}
        </div>
      </div>
    </>
  );
}
