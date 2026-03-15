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

export default function PracticePage() {
  const { user } = useAuth();
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeDifficulty, setActiveDifficulty] = useState('All');
  const [activeTag, setActiveTag] = useState('All');

  if (!user) return null;

  useEffect(() => {
    api.get('/problems')
      .then(res => setProblems(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const allTags = ['All', ...new Set(problems.flatMap(p => p.tags || []).filter(Boolean))];

  const filtered = problems.filter(p => {
    const matchSearch = p.title?.toLowerCase().includes(search.toLowerCase()) ||
      p.description?.toLowerCase().includes(search.toLowerCase());
    const matchDiff = activeDifficulty === 'All' || p.difficulty === activeDifficulty;
    const matchTag = activeTag === 'All' || p.tags?.includes(activeTag);
    return matchSearch && matchDiff && matchTag;
  });

  return (
    <>
      <Navbar />
      <div className="page-container">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 className="page-title">💻 Practice Arena</h1>
            <p className="page-subtitle">Filter problems by difficulty and topic — practice makes perfect!</p>
          </div>
          <input className="form-input" style={{ maxWidth: '280px' }} placeholder="🔍 Search problems..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        {/* Difficulty Filter */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
          {['All', 'easy', 'medium', 'hard'].map(d => (
            <button key={d} className={activeDifficulty === d ? 'btn-primary' : 'btn-secondary'}
              style={{ padding: '0.4rem 1rem', fontSize: '0.85rem', textTransform: 'capitalize' }}
              onClick={() => setActiveDifficulty(d)}>
              {d === 'easy' ? '🟢' : d === 'medium' ? '🟡' : d === 'hard' ? '🔴' : '📋'} {d}
            </button>
          ))}
        </div>

        {/* Tag Filter */}
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          {allTags.map(tag => (
            <button key={tag} onClick={() => setActiveTag(tag)}
              style={{
                padding: '0.3rem 0.75rem', fontSize: '0.75rem', borderRadius: '999px', border: '1px solid var(--glass-border)',
                background: activeTag === tag ? 'var(--accent-blue)' : 'rgba(255,255,255,0.05)',
                color: activeTag === tag ? '#fff' : 'var(--text-muted)', cursor: 'pointer', transition: 'all 0.2s'
              }}>
              {tag}
            </button>
          ))}
        </div>

        <div className="stats-grid">
          <div className="stat-card"><div className="stat-value">{problems.length}</div><div className="stat-label">Total</div></div>
          <div className="stat-card"><div className="stat-value" style={{ color: 'var(--accent-green)' }}>{problems.filter(p => p.difficulty === 'easy').length}</div><div className="stat-label">Easy</div></div>
          <div className="stat-card"><div className="stat-value" style={{ color: 'var(--accent-yellow)' }}>{problems.filter(p => p.difficulty === 'medium').length}</div><div className="stat-label">Medium</div></div>
          <div className="stat-card"><div className="stat-value" style={{ color: 'var(--accent-red)' }}>{problems.filter(p => p.difficulty === 'hard').length}</div><div className="stat-label">Hard</div></div>
        </div>

        {loading && <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '3rem' }}>⏳ Loading problems...</p>}

        <div className="problems-grid">
          {filtered.map((problem, idx) => (
            <Link key={problem.id} to={`/problem/${problem.id}`} className="problem-card">
              <div className="problem-card-left">
                <div className="problem-number">{idx + 1}</div>
                <div className="problem-info">
                  <h3>{problem.title}</h3>
                  <p>{problem.description?.slice(0, 80)}...</p>
                  {problem.tags?.length > 0 && (
                    <div style={{ display: 'flex', gap: '0.3rem', marginTop: '0.35rem', flexWrap: 'wrap' }}>
                      {problem.tags.map((tag, i) => (
                        <span key={i} style={{ fontSize: '0.65rem', padding: '0.15rem 0.5rem', borderRadius: '999px', background: 'rgba(255,255,255,0.06)', color: 'var(--text-muted)' }}>{tag}</span>
                      ))}
                    </div>
                  )}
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
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '3rem' }}>No problems match your filters.</p>
          )}
        </div>
      </div>
    </>
  );
}
