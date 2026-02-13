const STORAGE_KEY = 'vocabforge.v1';

const defaultState = {
  datasets: {
    idioms: [],
    vocabulary: [],
    phrasalVerbs: [],
    custom: []
  },
  progress: {
    idioms: 0,
    vocabulary: 0,
    phrasalVerbs: 0,
    custom: 0
  },
  stats: {
    attempts: {},
    history: []
  }
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return {
      ...defaultState,
      ...parsed,
      datasets: { ...defaultState.datasets, ...parsed.datasets },
      progress: { ...defaultState.progress, ...parsed.progress },
      stats: { ...defaultState.stats, ...parsed.stats }
    };
  } catch {
    return defaultState;
  }
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function normalizeItems(items) {
  return items
    .filter((item) => item.term?.trim() && item.meaning?.trim())
    .map((item) => ({
      id: item.id ?? crypto.randomUUID(),
      term: item.term.trim(),
      meaning: item.meaning.trim(),
      createdAt: item.createdAt ?? new Date().toISOString()
    }));
}

export function getDefaultState() {
  return defaultState;
}
