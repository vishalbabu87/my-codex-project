import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, CircleX, Trophy } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import { generateOptions } from '../services/quizService';

export default function QuizEngine({ category = 'idioms', amount = 10 }) {
  const { state, buildQuizSession, recordAttempt } = useQuiz();
  const [session, setSession] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [locked, setLocked] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const nextSession = buildQuizSession({ category, amount });
    setSession(nextSession);
    setIndex(0);
    setSelected(null);
    setLocked(false);
    setScore(0);
  }, [category, amount]);

  const current = session[index];

  const options = useMemo(() => {
    if (!current) return [];
    return generateOptions(state.datasets[category], current, 4);
  }, [current, state.datasets, category]);

  const progressPercent = session.length ? ((index + 1) / session.length) * 100 : 0;

  const handleSelect = (option) => {
    if (!current || locked) return;
    setSelected(option);
    setLocked(true);

    const isCorrect = option === current.meaning;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    recordAttempt({ item: current, isCorrect });

    window.setTimeout(() => {
      setSelected(null);
      setLocked(false);
      setIndex((prev) => prev + 1);
    }, 1000);
  };

  if (!session.length) {
    return (
      <div className="glass-card p-8 text-center">
        <h2 className="text-xl font-semibold">No data available in this category yet.</h2>
        <p className="mt-2 text-slate-300">Add term-meaning pairs to start forging your vocabulary.</p>
      </div>
    );
  }

  if (index >= session.length) {
    return (
      <div className="glass-card p-8 text-center">
        <Trophy className="mx-auto mb-3 text-cyan-300" size={40} />
        <h2 className="text-2xl font-bold">Round Completed</h2>
        <p className="mt-2 text-slate-300">
          Score: <span className="font-semibold text-white">{score}</span> / {session.length}
        </p>
      </div>
    );
  }

  return (
    <section className="glass-card p-6 md:p-8 transition-all duration-500">
      <div className="mb-5 flex items-center justify-between text-sm text-slate-300">
        <p className="capitalize">Category: {category}</p>
        <p>
          {index + 1} / {session.length}
        </p>
      </div>

      <div className="mb-6 h-2 overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <h3 className="text-2xl font-semibold leading-tight">{current.term}</h3>
      <p className="mt-2 text-sm text-slate-400">Choose the best meaning.</p>

      <div className="mt-6 grid gap-3">
        {options.map((option) => {
          const isCorrect = option === current.meaning;
          const isSelected = selected === option;
          const showCorrect = locked && isCorrect;
          const showWrong = locked && isSelected && !isCorrect;

          return (
            <button
              key={option}
              type="button"
              disabled={locked}
              onClick={() => handleSelect(option)}
              className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${
                showCorrect
                  ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100'
                  : showWrong
                    ? 'border-red-400 bg-red-500/20 text-red-100'
                    : 'border-white/10 bg-white/5 hover:bg-white/10'
              }`}
            >
              <span>{option}</span>
              {showCorrect && <CheckCircle2 size={18} />}
              {showWrong && <CircleX size={18} />}
            </button>
          );
        })}
      </div>

      <div className="mt-6 text-sm text-slate-300">
        Live Score: <span className="font-semibold text-white">{score}</span>
      </div>
    </section>
  );
}
