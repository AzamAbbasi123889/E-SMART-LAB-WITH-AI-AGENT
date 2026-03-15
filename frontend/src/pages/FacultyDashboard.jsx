import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';

export default function FacultyDashboard() {
  const { user } = useAuth();
  const [problems, setProblems] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('problems');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [addingProblem, setAddingProblem] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    difficulty: 'easy',
    tags: '',
    testCases: [{ input: '', output: '' }]
  });

  if (!user) return null;

  const fetchProblems = () => {
    api.get('/problems').then(res => setProblems(res.data)).catch(() => {}).finally(() => setLoading(false));
  };

  const fetchSubmissions = () => {
    api.get('/users/submissions').then(res => setSubmissions(res.data)).catch(() => {});
  };

  useEffect(() => {
    fetchProblems();
    fetchSubmissions();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this problem?')) return;
    try {
      await api.delete(`/problems/${id}`);
      setSuccess('Problem deleted!');
      fetchProblems();
      setTimeout(() => setSuccess(''), 3000);
    } catch {
      setError('Delete failed');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleAddProblem = async (e) => {
    e.preventDefault();
    setAddingProblem(true);
    try {
      const validTestCases = formData.testCases.filter(tc => tc.input.trim() && tc.output.trim());
      await api.post('/problems/add', {
        ...formData,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        testCases: validTestCases
      });
      setSuccess('✅ Problem added successfully!');
      setFormData({ title: '', description: '', difficulty: 'easy', tags: '', testCases: [{ input: '', output: '' }] });
      fetchProblems();
      setTimeout(() => setSuccess(''), 3000);
    } catch {
      setError('Failed to add problem');
      setTimeout(() => setError(''), 3000);
    } finally {
      setAddingProblem(false);
    }
  };

  const updateTestCase = (idx, field, value) => {
    const tc = [...formData.testCases];
    tc[idx][field] = value;
    setFormData({ ...formData, testCases: tc });
  };

  const addTestCase = () => {
    setFormData({ ...formData, testCases: [...formData.testCases, { input: '', output: '' }] });
  };

  const removeTestCase = (idx) => {
    setFormData({ ...formData, testCases: formData.testCases.filter((_, i) => i !== idx) });
  };

  return (
    <>
      <Navbar />
      <div className="page-container">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <h1 className="page-title">Faculty Dashboard <span style={{ fontSize: '1.5rem' }}>👨‍🏫</span></h1>
            <p className="page-subtitle">Manage problems and view student submissions</p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className={tab === 'problems' ? 'btn-primary' : 'btn-secondary'} onClick={() => setTab('problems')}>📋 Problems</button>
            <button className={tab === 'add' ? 'btn-primary' : 'btn-secondary'} onClick={() => setTab('add')}>➕ Add Problem</button>
            <button className={tab === 'submissions' ? 'btn-primary' : 'btn-secondary'} onClick={() => setTab('submissions')}>📊 Submissions</button>
          </div>
        </div>

        {success && <div className="alert alert-success">✅ {success}</div>}
        {error && <div className="alert alert-danger">⚠️ {error}</div>}

        {/* ── Problems Tab ── */}
        {tab === 'problems' && (
          <div>
            <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
              <div className="stat-card"><div className="stat-value">{problems.length}</div><div className="stat-label">Problems</div></div>
              <div className="stat-card"><div className="stat-value">{submissions.length}</div><div className="stat-label">Submissions</div></div>
              <div className="stat-card">
                <div className="stat-value">{submissions.filter(s => s.result === 'Pass').length}</div>
                <div className="stat-label">Passed</div>
              </div>
            </div>
            {loading && <p style={{ color: 'var(--text-muted)', padding: '3rem', textAlign: 'center' }}>⏳ Loading...</p>}
            <div className="problems-grid">
              {problems.map((problem, idx) => (
                <div key={problem.id} className="problem-card" style={{ cursor: 'default' }}>
                  <div className="problem-card-left">
                    <div className="problem-number">{idx + 1}</div>
                    <div className="problem-info">
                      <h3>{problem.title}</h3>
                      <p>{problem.description?.slice(0, 80)}...</p>
                    </div>
                  </div>
                  <div className="problem-card-right">
                    <span className={`badge badge-${problem.difficulty?.toLowerCase()}`}>{problem.difficulty}</span>
                    <button className="btn-danger" onClick={() => handleDelete(problem.id)}>🗑️ Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Add Problem Tab ── */}
        {tab === 'add' && (
          <div className="glass-card" style={{ padding: '2rem', maxWidth: '750px' }}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: '700' }}>➕ Add New Problem</h2>
            <form onSubmit={handleAddProblem}>
              <div className="form-group">
                <label>Problem Title</label>
                <input className="form-input" placeholder="e.g. Two Sum" required value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea className="form-input" placeholder="Explain the problem clearly..." required rows={5} value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Difficulty</label>
                  <select className="form-input lang-select" value={formData.difficulty}
                    onChange={e => setFormData({ ...formData, difficulty: e.target.value })}>
                    <option value="easy">🟢 Easy</option>
                    <option value="medium">🟡 Medium</option>
                    <option value="hard">🔴 Hard</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Tags (comma separated)</label>
                  <input className="form-input" placeholder="array, hashmap, dp" value={formData.tags}
                    onChange={e => setFormData({ ...formData, tags: e.target.value })} />
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: '500' }}>Test Cases</label>
                  <button type="button" className="btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }} onClick={addTestCase}>
                    + Add Case
                  </button>
                </div>
                {formData.testCases.map((tc, idx) => (
                  <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '0.75rem', marginBottom: '0.75rem', alignItems: 'end' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Input #{idx + 1}</label>
                      <input className="form-input" placeholder="stdin input" value={tc.input}
                        onChange={e => updateTestCase(idx, 'input', e.target.value)} />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Expected Output #{idx + 1}</label>
                      <input className="form-input" placeholder="expected output" value={tc.output}
                        onChange={e => updateTestCase(idx, 'output', e.target.value)} />
                    </div>
                    {idx > 0 && (
                      <button type="button" className="btn-danger" style={{ padding: '0.5rem', fontSize: '0.85rem' }} onClick={() => removeTestCase(idx)}>✕</button>
                    )}
                  </div>
                ))}
              </div>

              <button className="btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center' }} disabled={addingProblem}>
                {addingProblem ? <><span className="spinner" /> Adding...</> : '🚀 Add Problem'}
              </button>
            </form>
          </div>
        )}

        {/* ── Submissions Tab ── */}
        {tab === 'submissions' && (
          <div className="glass-card" style={{ overflow: 'hidden' }}>
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--glass-border)' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: '700' }}>📊 All Student Submissions ({submissions.length})</h2>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table className="sub-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Student ID</th>
                    <th>Problem ID</th>
                    <th>Result</th>
                    <th>Language</th>
                    <th>Submitted</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.length === 0 && (
                    <tr><td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No submissions yet</td></tr>
                  )}
                  {submissions.map((sub, i) => (
                    <tr key={sub.id || i}>
                      <td>{i + 1}</td>
                      <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{sub.userId?.slice(0, 8)}...</td>
                      <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{sub.problemId?.slice(0, 8)}...</td>
                      <td>
                        <span className={`badge ${sub.result === 'Pass' ? 'badge-easy' : 'badge-hard'}`}>
                          {sub.result === 'Pass' ? '✅ Pass' : '❌ Fail'}
                        </span>
                      </td>
                      <td>{sub.language_id}</td>
                      <td style={{ fontSize: '0.8rem' }}>{sub.timestamp?.toDate ? sub.timestamp.toDate().toLocaleString() : 'N/A'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
