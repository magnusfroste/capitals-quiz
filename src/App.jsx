import { useCallback, useEffect, useMemo, useState } from 'react';
import { buildRound, ROUND_SIZE } from './quiz';
import './App.css';

const KEYS = ['1', '2', '3', '4'];

export default function App() {
  const [screen, setScreen] = useState('intro'); // intro | quiz | result
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [answers, setAnswers] = useState([]); // { id, correct }
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  const start = useCallback(() => {
    setQuestions(buildRound());
    setIndex(0);
    setPicked(null);
    setAnswers([]);
    setStreak(0);
    setBestStreak(0);
    setScreen('quiz');
  }, []);

  const q = questions[index];
  const score = answers.filter((a) => a.correct).length;

  const choose = useCallback(
    (option) => {
      if (picked || !q) return;
      const correct = option === q.answer;
      setPicked(option);
      setAnswers((prev) => [...prev, { id: q.id, correct }]);
      const nextStreak = correct ? streak + 1 : 0;
      setStreak(nextStreak);
      if (correct) setBestStreak((b) => Math.max(b, nextStreak));
    },
    [picked, q, streak]
  );

  const next = useCallback(() => {
    if (!picked) return;
    if (index + 1 >= questions.length) setScreen('result');
    else {
      setIndex((i) => i + 1);
      setPicked(null);
    }
  }, [picked, index, questions.length]);

  useEffect(() => {
    const onKey = (e) => {
      if (screen !== 'quiz') {
        if (e.key === 'Enter') {
          e.preventDefault();
          start();
        }
        return;
      }
      const n = Number(e.key);
      if (n >= 1 && n <= 4 && q && q.options[n - 1]) choose(q.options[n - 1]);
      if ((e.key === 'Enter' || e.key === ' ') && picked) {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen, q, picked, choose, next, start]);

  if (screen === 'intro') return <Intro onStart={start} />;
  if (screen === 'result')
    return (
      <Result
        score={score}
        total={questions.length}
        bestStreak={bestStreak}
        questions={questions}
        answers={answers}
        onRestart={start}
      />
    );

  const progress = (index / questions.length) * 100;

  return (
    <main className="card">
      <header className="topbar">
        <div className="scoreline">
          <span className="pill">Question {index + 1} / {questions.length}</span>
          <span className="pill">Score {score}</span>
          {streak > 1 && <span className="pill flame">🔥 {streak} in a row</span>}
        </div>
        <div className="bar" aria-hidden="true">
          <div className="barfill" style={{ width: `${progress}%` }} />
        </div>
      </header>

      <section className="prompt" key={q.id}>
        <div className="flag" aria-hidden="true">{q.item.flag}</div>
        {q.mode === 'capital' ? (
          <h1>
            What is the capital of <span className="hl">{q.item.country}</span>?
          </h1>
        ) : (
          <h1>
            <span className="hl">{q.item.capital}</span> is the capital of which country?
          </h1>
        )}
      </section>

      <div className="options">
        {q.options.map((opt, i) => {
          const isAnswer = opt === q.answer;
          const isPicked = opt === picked;
          let cls = 'option';
          if (picked) {
            if (isAnswer) cls += ' right';
            else if (isPicked) cls += ' wrong';
            else cls += ' faded';
          }
          return (
            <button key={opt} className={cls} onClick={() => choose(opt)} disabled={!!picked}>
              <span className="key" aria-hidden="true">{KEYS[i]}</span>
              <span className="label">{opt}</span>
              {picked && isAnswer && <span className="mark" aria-hidden="true">✓</span>}
              {picked && isPicked && !isAnswer && <span className="mark" aria-hidden="true">✕</span>}
            </button>
          );
        })}
      </div>

      <footer className="foot">
        <span className="hint" role="status">
          {picked
            ? picked === q.answer
              ? 'Correct! 🎉'
              : `Not quite — it’s ${q.answer}.`
            : 'Click an answer, or press 1–4.'}
        </span>
        <button className="primary" onClick={next} disabled={!picked}>
          {index + 1 === questions.length ? 'See results' : 'Next'} →
        </button>
      </footer>
    </main>
  );
}

function Intro({ onStart }) {
  return (
    <main className="card intro">
      <div className="globe" aria-hidden="true">🌍</div>
      <p className="kicker">European geography</p>
      <h1>
        Capitals of <span className="hl">Europe</span>
      </h1>
      <p className="lede">
        {ROUND_SIZE} questions, four options each. Name the capital — or the country.
        How well do you know the continent?
      </p>
      <ul className="facts">
        <li><strong>{ROUND_SIZE}</strong> questions</li>
        <li><strong>40</strong> capitals in the pool</li>
        <li><strong>1–4</strong> keys to answer</li>
      </ul>
      <button className="primary big" onClick={onStart}>
        Start quiz
      </button>
    </main>
  );
}

function Result({ score, total, bestStreak, questions, answers, onRestart }) {
  const pct = Math.round((score / total) * 100);
  const grade = useMemo(() => {
    if (pct === 100) return { title: 'Perfect atlas!', note: 'Not a single border mistook.' };
    if (pct >= 80) return { title: 'Seasoned traveller', note: 'You know your way around Europe.' };
    if (pct >= 50) return { title: 'Solid start', note: 'A few capitals are still hiding from you.' };
    return { title: 'Time for a map', note: 'Plenty left to discover — try again.' };
  }, [pct]);

  const correctById = useMemo(
    () => Object.fromEntries(answers.map((a) => [a.id, a.correct])),
    [answers]
  );

  return (
    <main className="card result">
      <p className="kicker">Round complete</p>
      <div className="scorebig">
        <span className="num">{score}</span>
        <span className="den">/ {total}</span>
      </div>
      <div className="ring" aria-hidden="true">
        <div className="ringfill" style={{ width: `${pct}%` }} />
      </div>
      <h1>{grade.title}</h1>
      <p className="lede">{grade.note}</p>
      <p className="meta">
        Best streak: {bestStreak} {bestStreak === 1 ? 'correct answer' : 'in a row'}
      </p>

      <ol className="review">
        {questions.map((q) => {
          const ok = correctById[q.id];
          return (
            <li key={q.id} className={ok ? 'ok' : 'no'}>
              <span className="badge" aria-hidden="true">{ok ? '✓' : '✕'}</span>
              <span>
                {q.item.flag}{' '}
                {q.mode === 'capital'
                  ? `${q.item.country} → ${q.item.capital}`
                  : `${q.item.capital} → ${q.item.country}`}
              </span>
            </li>
          );
        })}
      </ol>

      <button className="primary big" onClick={onRestart}>
        Play again
      </button>
    </main>
  );
}