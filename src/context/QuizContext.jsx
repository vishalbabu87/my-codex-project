import { createContext, useContext, useMemo, useState } from 'react';
import { seedData } from '../data/seedData';
import { getSequentialSlice } from '../services/quizService';
import { loadState, normalizeItems, saveState } from '../services/storageService';

const QuizContext = createContext(null);

export function QuizProvider({ children }) {
  const boot = loadState();
  const [state, setState] = useState(() => ({
    ...boot,
    datasets: {
      ...boot.datasets,
      idioms: boot.datasets.idioms.length ? boot.datasets.idioms : seedData.idioms,
      vocabulary: boot.datasets.vocabulary.length ? boot.datasets.vocabulary : seedData.vocabulary,
      phrasalVerbs: boot.datasets.phrasalVerbs.length ? boot.datasets.phrasalVerbs : seedData.phrasalVerbs
    }
  }));

  const persist = (nextState) => {
    setState(nextState);
    saveState(nextState);
  };

  const addItemsToCategory = (category, items) => {
    const normalized = normalizeItems(items);
    const next = {
      ...state,
      datasets: {
        ...state.datasets,
        [category]: [...state.datasets[category], ...normalized]
      }
    };
    persist(next);
  };

  const buildQuizSession = ({ category, amount }) => {
    const dataset = state.datasets[category] ?? [];
    const progressStart = state.progress[category] ?? 0;
    const { questions, nextIndex } = getSequentialSlice(dataset, progressStart, amount);

    const next = {
      ...state,
      progress: {
        ...state.progress,
        [category]: nextIndex
      }
    };
    persist(next);
    return questions;
  };

  const recordAttempt = ({ item, isCorrect }) => {
    const current = state.stats.attempts[item.id] ?? {
      term: item.term,
      meaning: item.meaning,
      correct: 0,
      wrong: 0
    };

    const updated = {
      ...current,
      correct: current.correct + (isCorrect ? 1 : 0),
      wrong: current.wrong + (isCorrect ? 0 : 1)
    };

    const next = {
      ...state,
      stats: {
        attempts: {
          ...state.stats.attempts,
          [item.id]: updated
        },
        history: [
          ...state.stats.history,
          {
            date: new Date().toISOString(),
            termId: item.id,
            term: item.term,
            result: isCorrect ? 'correct' : 'wrong'
          }
        ]
      }
    };

    persist(next);
  };

  const value = useMemo(
    () => ({
      state,
      addItemsToCategory,
      buildQuizSession,
      recordAttempt
    }),
    [state]
  );

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) throw new Error('useQuiz must be used within QuizProvider');
  return context;
}
