import { useState } from 'react';
import QuizEngine from './components/QuizEngine';

const categories = [
  { id: 'idioms', label: 'Idioms' },
  { id: 'vocabulary', label: 'Vocabulary' },
  { id: 'phrasalVerbs', label: 'Phrasal Verbs' },
  { id: 'custom', label: 'Custom' }
];

export default function App() {
  const [category, setCategory] = useState('idioms');

  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-4 py-10 md:py-16">
      <header className="mb-8 text-center">
        <p className="mb-3 inline-flex rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
          VocabForge
        </p>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Sharpen your language edge</h1>
        <p className="mt-3 text-slate-300">Modern sequential quizzes with elegant feedback loops.</p>
      </header>

      <section className="mb-6 flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategory(cat.id)}
            className={category === cat.id ? 'btn-primary' : 'btn-secondary'}
          >
            {cat.label}
          </button>
        ))}
      </section>

      <QuizEngine category={category} amount={10} />
    </main>
  );
}
