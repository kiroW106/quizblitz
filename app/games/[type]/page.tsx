"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { page, btn } from "../style";

// [question, correct answer, three wrong answers]
type Q = [string, string, string, string, string];
const BANK: Record<string, Q[]> = {
  maths: [
    ["Roots of x² − 5x + 6 = 0", "2 and 3", "1 and 6", "−2 and −3", "2 and −3"],
    ["sin 30° + cos 60°", "1", "0", "√3", "1/2"],
    ["10th term of 2, 5, 8, …", "29", "32", "26", "30"],
    ["HCF of 96 and 404", "4", "8", "12", "2"],
    ["Distance from (0,0) to (6,8)", "10", "14", "12", "48"],
    ["Discriminant of 2x² − 4x + 3", "−8", "8", "40", "−20"],
    ["Probability of a prime on one die", "1/2", "1/3", "2/3", "1/6"],
  ],
  grammar: [
    ["Neither of the boys ___ ready.", "is", "are", "were", "be"],
    ["If I ___ you, I would apologise.", "were", "am", "will be", "have been"],
    ["She has lived here ___ 2019.", "since", "for", "from", "by"],
    ["Passive: 'They built the bridge.'", "The bridge was built by them.", "The bridge is built by them.", "The bridge has built them.", "They were built by the bridge."],
    ["He said, 'I am tired.' → He said that he ___ tired.", "was", "is", "am", "will be"],
    ["The team ___ won all its matches.", "has", "have", "are", "were"],
  ],
  chemistry: [
    ["Gas released when zinc meets dilute HCl", "Hydrogen", "Oxygen", "Chlorine", "Carbon dioxide"],
    ["pH of a neutral solution at 25 °C", "7", "0", "14", "1"],
    ["Formula of baking soda", "NaHCO₃", "Na₂CO₃", "NaOH", "NaCl"],
    ["2Mg + O₂ → 2MgO is a ___ reaction", "combination", "decomposition", "displacement", "double displacement"],
    ["Functional group −COOH", "Carboxylic acid", "Alcohol", "Aldehyde", "Ketone"],
    ["Metal that is liquid at room temperature", "Mercury", "Sodium", "Gallium", "Lead"],
  ],
};

const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);

export default function Game({ params }: { params: { type: string } }) {
  const [deck, setDeck] = useState<{ q: string; a: string; options: string[] }[]>([]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState("");
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(0);

  useEffect(() => {
    setDeck(shuffle(BANK[params.type] ?? []).map(([q, a, ...w]) => ({ q, a, options: shuffle([a, ...w]) })));
  }, [params.type]);

  useEffect(() => {
    if (picked) return;
    const t = setInterval(() => setTime((v) => v + 1), 1000);
    return () => clearInterval(t);
  }, [picked, i]);

  function pick(o: string) {
    setPicked(o);
    if (o === deck[i].a) setScore((s) => s + (time <= 15 ? 300 : time <= 30 ? 200 : 100));
    setTimeout(() => { setPicked(""); setTime(0); setI((v) => v + 1); }, 1800);
  }

  const q = deck[i];
  return (
    <main className={page}>
      <div className="mx-auto grid max-w-md gap-3">
        <div className="font-bold">⭐ {score} {q && `· ⏱ ${time}s · ${i + 1}/${deck.length}`}</div>
        {q ? (
          <>
            <h1 className="my-4 text-2xl font-black">{q.q}</h1>
            {q.options.map((o) => (
              <button key={o} disabled={!!picked} onClick={() => pick(o)}
                className={`${btn} ${picked && o === q.a ? "!bg-green-600" : picked === o ? "!bg-red-600" : ""}`}>{o}</button>
            ))}
          </>
        ) : <h1 className="my-6 text-2xl font-black">{deck.length ? `Finished! You scored ${score}.` : "Loading…"}</h1>}
        <Link href="/games" className="mt-4 underline">All games</Link>
      </div>
    </main>
  );
}
