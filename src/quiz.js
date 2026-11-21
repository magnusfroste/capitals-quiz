import { CAPITALS } from './capitals';

export const ROUND_SIZE = 10;

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// mode: 'capital' = "What is the capital of X?" / 'country' = "X is the capital of?"
export function buildRound(size = ROUND_SIZE) {
  const pool = shuffle(CAPITALS).slice(0, size);
  return pool.map((item, i) => {
    const mode = Math.random() < 0.5 ? 'capital' : 'country';
    const field = mode === 'capital' ? 'capital' : 'country';
    const wrong = shuffle(CAPITALS.filter((c) => c.capital !== item.capital && c.country !== item.country))
      .slice(0, 3)
      .map((c) => c[field]);
    return {
      id: `${item.capital}-${i}`,
      mode,
      item,
      options: shuffle([item[field], ...new Set(wrong)]),
      answer: item[field],
    };
  });
}