"use client";
import Link from "next/link";
import { useState } from "react";
import { page, btn } from "../style";

type M = [string, Record<string, number>];
const LEVELS: { left: M[]; right: M[] }[] = [
  { left: [["H₂", { H: 2 }], ["O₂", { O: 2 }]], right: [["H₂O", { H: 2, O: 1 }]] },
  { left: [["N₂", { N: 2 }], ["H₂", { H: 2 }]], right: [["NH₃", { N: 1, H: 3 }]] },
  { left: [["CH₄", { C: 1, H: 4 }], ["O₂", { O: 2 }]], right: [["CO₂", { C: 1, O: 2 }], ["H₂O", { H: 2, O: 1 }]] },
  { left: [["Fe", { Fe: 1 }], ["H₂O", { H: 2, O: 1 }]], right: [["Fe₃O₄", { Fe: 3, O: 4 }], ["H₂", { H: 2 }]] },
];

export default function Balance() {
  const [level, setLevel] = useState(0);
  const [c, setC] = useState([1, 1, 1, 1]);
  const { left, right } = LEVELS[level];
  const all = [...left, ...right];
  const count = (side: M[], from: number, el: string) => side.reduce((n, [, atoms], k) => n + (atoms[el] ?? 0) * c[from + k], 0);
  const elements = Array.from(new Set(left.flatMap(([, a]) => Object.keys(a))));
  const solved = elements.every((e) => count(left, 0, e) === count(right, left.length, e));
  const change = (k: number, d: number) => setC(c.map((v, j) => (j === k ? Math.max(1, v + d) : v)));

  return (
    <main className={page}>
      <h1 className="my-4 text-2xl font-black">Equation Lab · {level + 1}/{LEVELS.length}</h1>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {all.map(([name], k) => (
          <div key={name} className="flex items-center gap-3">
            {k > 0 && <span className="text-2xl">{k === left.length ? "→" : "+"}</span>}
            <div className="grid gap-2">
              <button className={btn} onClick={() => change(k, 1)}>+</button>
              <div className="text-2xl font-black">{c[k]} {name}</div>
              <button className={btn} onClick={() => change(k, -1)}>−</button>
            </div>
          </div>
        ))}
      </div>
      <div className="my-5">{elements.map((e) => <div key={e}>{e}: {count(left, 0, e)} | {count(right, left.length, e)}</div>)}</div>
      {solved && (level + 1 < LEVELS.length
        ? <button className={btn} onClick={() => { setLevel(level + 1); setC([1, 1, 1, 1]); }}>✅ Balanced! Next</button>
        : <p className="text-xl font-black">🏆 All balanced!</p>)}
      <Link href="/games" className="mt-6 block underline">All games</Link>
    </main>
  );
}
