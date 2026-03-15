import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';

const CATEGORY_ICONS = {
  'DSA': '🧮',
  'Full Stack': '🌐',
  'System Design': '🏗️',
  'AI/ML': '🤖',
  'Python': '🐍',
  'Java': '☕',
  'C++': '⚙️',
  'Database': '🗄️',
};

const CATEGORY_COLORS = {
  'DSA': 'var(--accent-blue)',
  'Full Stack': 'var(--accent-green)',
  'System Design': 'var(--accent-purple)',
  'AI/ML': 'var(--accent-red)',
};

export default function ModulesPage() {
  const { user } = useAuth();
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  if (!user) return null;

  useEffect(() => {
    api.get('/modules')
      .then(res => setModules(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...new Set(modules.map(m => m.category).filter(Boolean))];

  const filtered = modules.filter(m => {
    const matchesSearch = m.title?.toLowerCase().includes(search.toLowerCase()) ||
      m.category?.toLowerCase().includes(search.toLowerCase());
    const matchesCat = activeCategory === 'All' || m.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <>
      <Navbar />
      <div className="page-container">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 className="page-title">📚 Learning Modules</h1>
            <p className="page-subtitle">Structured courses to master each topic step by step</p>
          </div>
          <input
            className="form-input"
            style={{ maxWidth: '280px' }}
            placeholder="🔍 Search modules..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Category Filter */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          {categories.map(cat => (
            <button
              key={cat}
              className={activeCategory === cat ? 'btn-primary' : 'btn-secondary'}
              style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
              onClick={() => setActiveCategory(cat)}
            >
              {cat !== 'All' && (CATEGORY_ICONS[cat] || '📘')} {cat}
            </button>
          ))}
        </div>

        <div className="stats-grid">
          <div className="stat-card"><div className="stat-value">{modules.length}</div><div className="stat-label">Total Modules</div></div>
          <div className="stat-card"><div className="stat-value">{modules.filter(m => m.difficulty === 'Beginner').length}</div><div className="stat-label">Beginner</div></div>
          <div className="stat-card"><div className="stat-value">{modules.filter(m => m.difficulty === 'Intermediate').length}</div><div className="stat-label">Intermediate</div></div>
          <div className="stat-card"><div className="stat-value">{modules.filter(m => m.difficulty === 'Advanced').length}</div><div className="stat-label">Advanced</div></div>
        </div>

        {loading && <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '3rem' }}>⏳ Loading modules...</p>}

        <div style={{ display: 'grid', gap: '1rem' }}>
          {filtered.map(mod => (
            <div key={mod.id} className="glass-card" style={{ padding: '1.25rem 1.5rem', cursor: 'pointer', transition: 'all 0.2s' }}
              onClick={() => setExpandedId(expandedId === mod.id ? null : mod.id)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ fontSize: '2rem' }}>{CATEGORY_ICONS[mod.category] || '📘'}</span>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-primary)' }}>{mod.title}</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                      {mod.category} • {mod.duration} • {mod.difficulty}
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <span className={`badge ${mod.difficulty === 'Beginner' ? 'badge-easy' : mod.difficulty === 'Intermediate' ? 'badge-medium' : 'badge-hard'}`}>
                    {mod.difficulty}
                  </span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '1.25rem', transform: expandedId === mod.id ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }}>→</span>
                </div>
              </div>

              {expandedId === mod.id && (
                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)' }}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1rem' }}>{mod.description}</p>
                  
                  {mod.prerequisites?.length > 0 && (
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                      <strong>Prerequisites:</strong> {mod.prerequisites.join(', ')}
                    </p>
                  )}

                  {mod.sections?.length > 0 && (
                    <div style={{ display: 'grid', gap: '0.5rem' }}>
                      <p style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)' }}>📋 Sections:</p>
                      {mod.sections.map((section, i) => (
                        <div key={i} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '8px', padding: '0.75rem 1rem', border: '1px solid var(--glass-border)' }}>
                          <p style={{ fontWeight: '600', fontSize: '0.85rem', color: 'var(--accent-blue)' }}>{i + 1}. {section.title}</p>
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{section.content?.slice(0, 200)}...</p>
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
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '3rem' }}>No modules found.</p>
        )}
      </div>
    </>
  );
}
