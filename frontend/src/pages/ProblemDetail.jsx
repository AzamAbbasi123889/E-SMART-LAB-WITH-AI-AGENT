import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import Navbar from '../components/Navbar';
import api from '../api/axiosInstance';

const LANGUAGES = [
  { id: 71, label: '🐍 Python 3' },
  { id: 62, label: '☕ Java' },
  { id: 54, label: '⚙️ C++' },
  { id: 50, label: '🔵 C' },
  { id: 63, label: '🟨 JavaScript' },
];

const MONACO_LANG_MAP = { 71: 'python', 62: 'java', 54: 'cpp', 50: 'c', 63: 'javascript' };

export default function ProblemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [problem, setProblem] = useState(null);
  const [code, setCode] = useState('# Write your code here\n');
  const [langId, setLangId] = useState(71);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const [aiMessage, setAiMessage] = useState('');
  const [aiHintType, setAiHintType] = useState('hint');
  const [aiResponse, setAiResponse] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    api.get(`/problems/${id}`)
      .then(res => setProblem(res.data))
      .catch(() => navigate('/dashboard'));
  }, [id]);

  const handleSubmit = async () => {
    setSubmitting(true);
    setResult(null);
    try {
      const res = await api.post('/submit', { problemId: id, code, language_id: langId });
      setResult(res.data);
    } catch (err) {
      setResult({ passed: false, message: err.response?.data?.message || 'Submission failed' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleAiHint = async () => {
    setAiLoading(true);
    setAiResponse('');
    try {
      const res = await api.post('/ai/hint', {
        type: aiHintType,
        message: aiMessage || `Help me with this problem`,
        problemDescription: problem?.description,
        code: aiHintType !== 'problem' ? code : undefined,
        error: result && !result.passed ? JSON.stringify(result.details) : undefined
      });
      setAiResponse(res.data.reply);
    } catch {
      setAiResponse('⚠️ Could not get AI response. Please try again.');
    } finally {
      setAiLoading(false);
    }
  };

  if (!problem) return (
    <>
      <Navbar />
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div className="spinner" style={{ width: '3rem', height: '3rem', borderWidth: '4px' }} />
      </div>
    </>
  );

  const monacoLang = MONACO_LANG_MAP[langId] || 'python';

  return (
    <>
      <Navbar />
      <div style={{ padding: '1rem 1.5rem', position: 'relative', zIndex: 1 }}>
        <div className="problem-layout">
          {/* ── Left Panel: Problem Description + AI ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="problem-panel">
              <div className="panel-header">
                <h2>{problem.title}</h2>
                <span className={`badge badge-${problem.difficulty?.toLowerCase()}`}>{problem.difficulty}</span>
              </div>
              <div className="panel-body">
                <p className="problem-desc">{problem.description}</p>
                {problem.tags?.length > 0 && (
                  <div className="tags-row">
                    {problem.tags.map((tag, i) => <span key={i} className="tag">{tag}</span>)}
                  </div>
                )}
                {problem.testCases?.length > 0 && (
                  <div style={{ marginTop: '1rem' }}>
                    <p style={{ color: 'var(--text-secondary)', fontWeight: '600', fontSize: '0.875rem', marginBottom: '0.5rem' }}>📋 Example Test Cases:</p>
                    {problem.testCases.slice(0, 2).map((tc, i) => (
                      <div key={i} style={{ marginBottom: '0.75rem' }}>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Case {i + 1}:</p>
                        <pre className="problem-desc" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '0.75rem', fontSize: '0.85rem', color: 'var(--accent-blue)' }}>
                          Input: {tc.input}{'\n'}Output: {tc.output}
                        </pre>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* ── AI Hint Panel ── */}
            <div className="problem-panel" style={{ flex: 1 }}>
              <div className="panel-header">
                <h2>🤖 AI Coding Assistant</h2>
                <select className="lang-select" value={aiHintType} onChange={e => setAiHintType(e.target.value)}>
                  <option value="hint">💡 Get Hint</option>
                  <option value="problem">📖 Explain Problem</option>
                  <option value="error">🐛 Debug Error</option>
                  <option value="general">💬 Ask Anything</option>
                </select>
              </div>
              <div className="panel-body">
                <div className="ai-input-row">
                  <input
                    placeholder="Ask the AI tutor... (optional, press Ask AI)"
                    value={aiMessage}
                    onChange={e => setAiMessage(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleAiHint()}
                  />
                  <button className="btn-ai" onClick={handleAiHint} disabled={aiLoading}>
                    {aiLoading ? <><span className="spinner" /> Thinking...</> : '✨ Ask AI'}
                  </button>
                </div>
                {aiResponse && (
                  <div className="ai-chat-box">
                    {aiResponse}
                  </div>
                )}
                {!aiResponse && !aiLoading && (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center', marginTop: '1rem', padding: '1rem' }}>
                    🧠 Your AI tutor is ready! Select a hint type and click "Ask AI" to get guidance.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* ── Right Panel: Monaco Editor + Submit ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="problem-panel" style={{ flex: 1 }}>
              <div className="panel-header">
                <h2>💻 Code Editor</h2>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <select className="lang-select" value={langId} onChange={e => setLangId(parseInt(e.target.value))}>
                    {LANGUAGES.map(l => <option key={l.id} value={l.id}>{l.label}</option>)}
                  </select>
                  <button className="btn-primary" onClick={handleSubmit} disabled={submitting}>
                    {submitting ? <><span className="spinner" /> Running...</> : '▶ Submit'}
                  </button>
                </div>
              </div>
              <div style={{ flex: 1, minHeight: '350px' }}>
                <Editor
                  height="100%"
                  language={monacoLang}
                  theme="vs-dark"
                  value={code}
                  onChange={val => setCode(val || '')}
                  options={{
                    fontSize: 14,
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    lineNumbers: 'on',
                    padding: { top: 12 },
                    fontFamily: "'Fira Code', 'Cascadia Code', monospace",
                    fontLigatures: true,
                  }}
                />
              </div>
            </div>

            {/* ── Results ── */}
            {result && (
              <div className={`result-box ${result.passed ? 'result-pass' : 'result-fail'}`}>
                <p style={{ fontWeight: '700', fontSize: '1rem', marginBottom: '0.5rem' }}>
                  {result.passed ? '🎉 All Test Cases Passed!' : '❌ Some Tests Failed'}
                </p>
                {result.details?.map((d, i) => (
                  <div key={i} style={{ marginTop: '0.5rem', fontSize: '0.85rem', padding: '0.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '6px' }}>
                    <span style={{ fontWeight: '600' }}>Case {i + 1}: {d.status}</span>
                    <br />
                    <span style={{ opacity: 0.8 }}>Expected: {d.expectedOutput} | Got: {d.actualOutput || 'N/A'}</span>
                  </div>
                ))}
                {result.message && <p style={{ marginTop: '0.5rem', opacity: 0.85 }}>{result.message}</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
