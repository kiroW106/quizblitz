"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Chess, Square } from "chess.js";
import { page, btn } from "../style";

const ICON = { p: "♟", n: "♞", b: "♝", r: "♜", q: "♛", k: "♚" };
const VALUE: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9 };

export default function ChessGame() {
  const game = useRef(new Chess());
  const [fen, setFen] = useState(game.current.fen());
  const [from, setFrom] = useState<Square | null>(null);
  const [computer, setComputer] = useState(true);
  const g = game.current;
  const targets: string[] = from ? g.moves({ square: from, verbose: true }).map((m) => m.to) : [];

  // Easy computer: takes the most valuable piece it can, otherwise moves at random.
  useEffect(() => {
    if (!computer || g.turn() !== "b" || g.isGameOver()) return;
    const t = setTimeout(() => {
      const moves = g.moves({ verbose: true }).sort(() => Math.random() - 0.5);
      moves.sort((a, b) => (VALUE[b.captured ?? ""] ?? 0) - (VALUE[a.captured ?? ""] ?? 0));
      g.move(moves[0]);
      setFen(g.fen());
    }, 500);
    return () => clearTimeout(t);
  }, [fen, computer, g]);

  function tap(sq: Square) {
    if (computer && g.turn() === "b") return;
    if (from && targets.includes(sq)) {
      g.move({ from, to: sq, promotion: "q" });
      setFrom(null);
      setFen(g.fen());
    } else setFrom(g.get(sq)?.color === g.turn() ? sq : null);
  }

  const status = g.isCheckmate() ? `Checkmate! ${g.turn() === "w" ? "Black" : "White"} wins` : g.isDraw() ? "Draw" : `${g.turn() === "w" ? "White" : "Black"} to move${g.isCheck() ? " (check)" : ""}`;

  return (
    <main className={page}>
      <h1 className="my-3 text-xl font-black">{status}</h1>
      <div className="mx-auto grid max-w-md grid-cols-8">
        {g.board().flatMap((row, r) => row.map((p, f) => {
          const sq = ("abcdefgh"[f] + (8 - r)) as Square;
          return (
            <button key={sq} aria-label={sq} onClick={() => tap(sq)}
              className={`aspect-square text-3xl sm:text-4xl ${from === sq ? "bg-yellow-400" : targets.includes(sq) ? "bg-green-500" : (r + f) % 2 ? "bg-violet-700" : "bg-violet-300"} ${p?.color === "w" ? "text-white drop-shadow-[0_1px_1px_black]" : "text-black"}`}>
              {p ? ICON[p.type] : ""}
            </button>
          );
        }))}
      </div>
      <div className="mt-4 flex justify-center gap-3">
        <button className={btn} onClick={() => { g.reset(); setFrom(null); setFen(g.fen()); }}>New game</button>
        <button className={btn} onClick={() => setComputer(!computer)}>{computer ? "vs Computer" : "2 Players"}</button>
      </div>
      <Link href="/games" className="mt-4 block underline">All games</Link>
    </main>
  );
}
