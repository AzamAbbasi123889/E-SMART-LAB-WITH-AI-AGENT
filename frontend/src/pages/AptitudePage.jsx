import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';

export default function AptitudePage() {
  const { user } = useAuth();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTopic, setActiveTopic] = useState('All');
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState({});
  const [score, setScore] = useState({ correct: 0, attempted: 0 });

  if (!user) return null;

  useEffect(() => {
    api.get('/aptitude')
      .then(res => setQuestions(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const topics = ['All', ...new Set(questions.map(q => q.topic).filter(Boolean))];

  const filtered = activeTopic === 'All' ? questions : questions.filter(q => q.topic === activeTopic);

  const selectAnswer = (qId, option) => {
    if (showResults[qId]) return; // Already answered
    setSelectedAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const checkAnswer = (qId) => {
    const q = questions.find(q => q.id === qId);
    if (!q) return;
    const isCorrect = selectedAnswers[qId] === q.answer;
    setShowResults(prev => ({ ...prev, [qId]: true }));
    setScore(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      attempted: prev.attempted + 1
    }));
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setShowResults({});
    setScore({ correct: 0, attempted: 0 });
  };

  return (
    <>
      <Navbar />
      <div className="page-container">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 className="page-title">🧠 Aptitude Practice</h1>
            <p className="page-subtitle">Sharpen your quantitative, logical & verbal skills for placements</p>
          </div>
          <button className="btn-secondary" onClick={resetQuiz} style={{ fontSize: '0.85rem' }}>🔄 Reset All</button>
        </div>

        {/* Topic Filter */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          {topics.map(topic => (
            <button key={topic}
              className={activeTopic === topic ? 'btn-primary' : 'btn-secondary'}
              style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
              onClick={() => setActiveTopic(topic)}>
              {topic}
            </button>
          ))}
        </div>

        {/* Score Card */}
        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="stat-card">
            <div className="stat-value">{filtered.length}</div>
            <div className="stat-label">Questions</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: 'var(--accent-green)' }}>{score.correct}</div>
            <div className="stat-label">Correct</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: score.attempted > 0 ? 'var(--accent-blue)' : 'var(--text-muted)' }}>
              {score.attempted > 0 ? Math.round((score.correct / score.attempted) * 100) + '%' : '—'}
            </div>
            <div className="stat-label">Accuracy</div>
          </div>
        </div>

        {loading && <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '3rem' }}>⏳ Loading questions...</p>}

        <div style={{ display: 'grid', gap: '1rem' }}>
          {filtered.map((q, idx) => {
            const answered = showResults[q.id];
            const selected = selectedAnswers[q.id];
            const isCorrect = selected === q.answer;

            return (
              <div key={q.id} className="glass-card" style={{ padding: '1.25rem 1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', flex: 1 }}>
                    <span className="problem-number">{idx + 1}</span>
                    <div>
                      <p style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--text-primary)', lineHeight: '1.5' }}>{q.question}</p>
                      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.35rem' }}>
                        {q.topic && <span className="tag">{q.topic}</span>}
                        {q.difficulty && (
                          <span className={`badge ${q.difficulty === 'easy' ? 'badge-easy' : q.difficulty === 'medium' ? 'badge-medium' : 'badge-hard'}`} style={{ fontSize: '0.65rem' }}>
                            {q.difficulty}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Options */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  {q.options?.map((opt, i) => {
                    const letter = String.fromCharCode(65 + i); // A, B, C, D
                    const isSelected = selected === letter;
                    const isCorrectOption = q.answer === letter;
                    let bg = 'rgba(255,255,255,0.04)';
                    let border = '1px solid var(--glass-border)';
                    let color = 'var(--text-secondary)';

                    if (answered) {
                      if (isCorrectOption) { bg = 'rgba(16, 185, 129, 0.15)'; border = '1px solid var(--accent-green)'; color = 'var(--accent-green)'; }
                      else if (isSelected && !isCorrectOption) { bg = 'rgba(239, 68, 68, 0.15)'; border = '1px solid var(--accent-red)'; color = 'var(--accent-red)'; }
                    } else if (isSelected) {
                      bg = 'rgba(99, 102, 241, 0.2)'; border = '1px solid var(--accent-blue)'; color = 'var(--accent-blue)';
                    }

                    return (
                      <button key={i} onClick={() => selectAnswer(q.id, letter)} style={{
                        padding: '0.65rem 1rem', background: bg, border, borderRadius: '8px',
                        color, cursor: answered ? 'default' : 'pointer', textAlign: 'left', transition: 'all 0.2s',
                        fontSize: '0.85rem', fontWeight: isSelected || (answered && isCorrectOption) ? '600' : '400',
                      }}>
                        <span style={{ fontWeight: '700', marginRight: '0.5rem' }}>{letter}.</span> {opt}
                      </button>
                    );
                  })}
                </div>

                {/* Check / Result */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {!answered ? (
                    <button className="btn-primary" style={{ padding: '0.4rem 1.25rem', fontSize: '0.8rem' }}
                      onClick={() => checkAnswer(q.id)} disabled={!selected}>
                      ✓ Check Answer
                    </button>
                  ) : (
                    <span style={{ fontSize: '0.85rem', fontWeight: '600', color: isCorrect ? 'var(--accent-green)' : 'var(--accent-red)' }}>
                      {isCorrect ? '✅ Correct!' : `❌ Wrong — Answer: ${q.answer}`}
                    </span>
                  )}
                </div>

                {/* Explanation */}
                {answered && q.explanation && (
                  <div style={{ marginTop: '0.75rem', padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                    <p style={{ fontSize: '0.8rem', color: 'var(--accent-blue)', fontWeight: '600', marginBottom: '0.25rem' }}>💡 Explanation:</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!loading && filtered.length === 0 && (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '3rem' }}>No aptitude questions found.</p>
        )}
      </div>
    </>
  );
}
