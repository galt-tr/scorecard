'use client';

import { useState } from 'react';

const PLAYERS = ['Dylan', 'Connor', 'Kevin'];
const HOLES = Array.from({ length: 18 }, (_, i) => i + 1);

// Default pars (can be customized per course later)
const DEFAULT_PARS: Record<number, number> = {
  1: 4, 2: 4, 3: 3, 4: 5, 5: 4, 6: 4, 7: 3, 8: 4, 9: 5,
  10: 4, 11: 4, 12: 3, 13: 5, 14: 4, 15: 4, 16: 3, 17: 4, 18: 5,
};

type Scores = Record<string, Record<number, number | null>>;

export default function Home() {
  const [scores, setScores] = useState<Scores>(() => {
    const initial: Scores = {};
    PLAYERS.forEach(player => {
      initial[player] = {};
      HOLES.forEach(hole => {
        initial[player][hole] = null;
      });
    });
    return initial;
  });

  const [currentHole, setCurrentHole] = useState(1);

  const updateScore = (player: string, hole: number, score: number | null) => {
    setScores(prev => ({
      ...prev,
      [player]: {
        ...prev[player],
        [hole]: score,
      },
    }));
  };

  const getTotal = (player: string, start: number, end: number) => {
    let total = 0;
    for (let i = start; i <= end; i++) {
      if (scores[player][i] !== null) {
        total += scores[player][i]!;
      }
    }
    return total || '-';
  };

  const getPar = (start: number, end: number) => {
    let total = 0;
    for (let i = start; i <= end; i++) {
      total += DEFAULT_PARS[i];
    }
    return total;
  };

  const getScoreColor = (score: number | null, par: number) => {
    if (score === null) return '';
    const diff = score - par;
    if (diff <= -2) return 'bg-yellow-400 text-black'; // Eagle or better
    if (diff === -1) return 'bg-red-500 text-white'; // Birdie
    if (diff === 0) return 'bg-green-600 text-white'; // Par
    if (diff === 1) return 'bg-blue-900 text-white'; // Bogey
    if (diff === 2) return 'bg-blue-950 text-white'; // Double
    return 'bg-black text-white'; // Triple+
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white p-4">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-green-500">🏌️ Selfish Sons Golf</h1>
        <p className="text-gray-400">Hole {currentHole} of 18</p>
      </header>

      {/* Quick Score Entry */}
      <section className="mb-8 p-4 bg-gray-800 rounded-lg">
        <h2 className="text-lg font-semibold mb-4">Hole {currentHole} (Par {DEFAULT_PARS[currentHole]})</h2>
        <div className="space-y-4">
          {PLAYERS.map(player => (
            <div key={player} className="flex items-center justify-between">
              <span className="font-medium w-20">{player}</span>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(score => (
                  <button
                    key={score}
                    onClick={() => updateScore(player, currentHole, score)}
                    className={`w-10 h-10 rounded-full font-bold transition-all ${
                      scores[player][currentHole] === score
                        ? getScoreColor(score, DEFAULT_PARS[currentHole])
                        : 'bg-gray-700 hover:bg-gray-600'
                    }`}
                  >
                    {score}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-6">
          <button
            onClick={() => setCurrentHole(h => Math.max(1, h - 1))}
            disabled={currentHole === 1}
            className="px-4 py-2 bg-gray-700 rounded disabled:opacity-50"
          >
            ← Prev
          </button>
          <button
            onClick={() => setCurrentHole(h => Math.min(18, h + 1))}
            disabled={currentHole === 18}
            className="px-4 py-2 bg-green-600 rounded disabled:opacity-50"
          >
            Next →
          </button>
        </div>
      </section>

      {/* Scorecard */}
      <section className="overflow-x-auto">
        <h2 className="text-lg font-semibold mb-2">Scorecard</h2>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-800">
              <th className="p-2 text-left">Hole</th>
              {HOLES.slice(0, 9).map(h => (
                <th key={h} className="p-2 w-8">{h}</th>
              ))}
              <th className="p-2 bg-gray-700">OUT</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-gray-800/50">
              <td className="p-2 font-medium">Par</td>
              {HOLES.slice(0, 9).map(h => (
                <td key={h} className="p-2 text-center">{DEFAULT_PARS[h]}</td>
              ))}
              <td className="p-2 text-center bg-gray-700 font-bold">{getPar(1, 9)}</td>
            </tr>
            {PLAYERS.map(player => (
              <tr key={player} className="border-t border-gray-700">
                <td className="p-2 font-medium">{player}</td>
                {HOLES.slice(0, 9).map(h => (
                  <td
                    key={h}
                    className={`p-2 text-center cursor-pointer ${getScoreColor(scores[player][h], DEFAULT_PARS[h])}`}
                    onClick={() => setCurrentHole(h)}
                  >
                    {scores[player][h] ?? '-'}
                  </td>
                ))}
                <td className="p-2 text-center bg-gray-700 font-bold">{getTotal(player, 1, 9)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <table className="w-full text-sm border-collapse mt-2">
          <thead>
            <tr className="bg-gray-800">
              <th className="p-2 text-left">Hole</th>
              {HOLES.slice(9, 18).map(h => (
                <th key={h} className="p-2 w-8">{h}</th>
              ))}
              <th className="p-2 bg-gray-700">IN</th>
              <th className="p-2 bg-green-800">TOT</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-gray-800/50">
              <td className="p-2 font-medium">Par</td>
              {HOLES.slice(9, 18).map(h => (
                <td key={h} className="p-2 text-center">{DEFAULT_PARS[h]}</td>
              ))}
              <td className="p-2 text-center bg-gray-700 font-bold">{getPar(10, 18)}</td>
              <td className="p-2 text-center bg-green-800 font-bold">{getPar(1, 18)}</td>
            </tr>
            {PLAYERS.map(player => (
              <tr key={player} className="border-t border-gray-700">
                <td className="p-2 font-medium">{player}</td>
                {HOLES.slice(9, 18).map(h => (
                  <td
                    key={h}
                    className={`p-2 text-center cursor-pointer ${getScoreColor(scores[player][h], DEFAULT_PARS[h])}`}
                    onClick={() => setCurrentHole(h)}
                  >
                    {scores[player][h] ?? '-'}
                  </td>
                ))}
                <td className="p-2 text-center bg-gray-700 font-bold">{getTotal(player, 10, 18)}</td>
                <td className="p-2 text-center bg-green-800 font-bold">
                  {typeof getTotal(player, 1, 9) === 'number' && typeof getTotal(player, 10, 18) === 'number'
                    ? (getTotal(player, 1, 9) as number) + (getTotal(player, 10, 18) as number)
                    : getTotal(player, 1, 18)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
