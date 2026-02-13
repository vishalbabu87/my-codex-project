export function getSequentialSlice(dataset, startIndex, questionCount) {
  if (!dataset.length) return { questions: [], nextIndex: 0 };

  const questions = [];
  let pointer = startIndex % dataset.length;

  for (let i = 0; i < questionCount; i += 1) {
    questions.push(dataset[pointer]);
    pointer = (pointer + 1) % dataset.length;
  }

  return { questions, nextIndex: pointer };
}

export function generateOptions(dataset, correctItem, optionCount = 4) {
  const pool = dataset.filter((item) => item.id !== correctItem.id);
  const shuffledPool = [...pool].sort(() => Math.random() - 0.5);
  const distractors = shuffledPool.slice(0, optionCount - 1).map((item) => item.meaning);

  const options = [...distractors, correctItem.meaning];
  return options.sort(() => Math.random() - 0.5);
}

export function calculateAccuracy(attempts) {
  const values = Object.values(attempts);
  const totals = values.reduce(
    (acc, item) => {
      acc.correct += item.correct;
      acc.wrong += item.wrong;
      return acc;
    },
    { correct: 0, wrong: 0 }
  );
  const all = totals.correct + totals.wrong;
  return all ? Math.round((totals.correct / all) * 100) : 0;
}
