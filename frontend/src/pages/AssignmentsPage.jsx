import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';

export default function AssignmentsPage() {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);
  const [search, setSearch] = useState('');

  if (!user) return null;

  useEffect(() => {
    api.get('/assignments')
      .then(res => setAssignments(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = assignments.filter(a =>
    a.title?.toLowerCase().includes(search.toLowerCase()) ||
    a.subject?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <div className="page-container">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 className="page-title">📝 Assignments</h1>
            <p className="page-subtitle">Complete lab assignments and coding tasks for your courses</p>
          </div>
          <input className="form-input" style={{ maxWidth: '280px' }} placeholder="🔍 Search assignments..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="stat-card"><div className="stat-value">{assignments.length}</div><div className="stat-label">Total Assignments</div></div>
          <div className="stat-card"><div className="stat-value">{assignments.filter(a => a.difficulty === 'easy').length}</div><div className="stat-label">Easy</div></div>
          <div className="stat-card"><div className="stat-value">{assignments.filter(a => a.difficulty === 'hard').length}</div><div className="stat-label">Challenging</div></div>
        </div>

        {loading && <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '3rem' }}>⏳ Loading assignments...</p>}

        <div style={{ display: 'grid', gap: '1rem' }}>
          {filtered.map((asgn, idx) => (
            <div key={asgn.id} className="glass-card" style={{ padding: '1.25rem 1.5rem', cursor: 'pointer', transition: 'all 0.2s' }}
              onClick={() => setExpandedId(expandedId === asgn.id ? null : asgn.id)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div className="problem-number">{idx + 1}</div>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-primary)' }}>{asgn.title}</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                      {asgn.subject} {asgn.deadline ? `• Due: ${asgn.deadline}` : ''}
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <span className={`badge ${asgn.difficulty === 'easy' ? 'badge-easy' : asgn.difficulty === 'medium' ? 'badge-medium' : 'badge-hard'}`}>
                    {asgn.difficulty}
                  </span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '1.25rem', transform: expandedId === asgn.id ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }}>→</span>
                </div>
              </div>

              {expandedId === asgn.id && (
                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)' }}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6', whiteSpace: 'pre-line', marginBottom: '1rem' }}>{asgn.description}</p>
                  
                  {asgn.tags?.length > 0 && (
                    <div className="tags-row" style={{ marginBottom: '1rem' }}>
                      {asgn.tags.map((tag, i) => <span key={i} className="tag">{tag}</span>)}
                    </div>
                  )}

                  {asgn.tasks?.length > 0 && (
                    <div style={{ display: 'grid', gap: '0.5rem' }}>
                      <p style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)' }}>📋 Tasks:</p>
                      {asgn.tasks.map((task, i) => (
                        <div key={i} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '8px', padding: '0.75rem 1rem', border: '1px solid var(--glass-border)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <p style={{ fontWeight: '600', fontSize: '0.85rem', color: 'var(--accent-blue)' }}>Task {i + 1}: {task.title}</p>
                            <span className={`badge ${task.difficulty === 'easy' ? 'badge-easy' : task.difficulty === 'medium' ? 'badge-medium' : 'badge-hard'}`} style={{ fontSize: '0.7rem' }}>
                              {task.difficulty}
                            </span>
                          </div>
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{task.description}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {!loading && filtered.length === 0 && (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '3rem' }}>No assignments found.</p>
        )}
      </div>
    </>
  );
}
