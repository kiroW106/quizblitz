import Link from "next/link";
import { page, btn } from "./style";

const GAMES = [["maths", "➗ Maths Sprint"], ["grammar", "📚 Grammar Detective"], ["chemistry", "⚗️ Chemistry Match"], ["balance", "⚖️ Equation Lab"], ["chess", "♞ Chess"]];

export default function Games() {
  return (
    <main className={page}>
      <h1 className="my-6 text-3xl font-black">EduPlay 360 Games</h1>
      <div className="mx-auto grid max-w-md gap-3">
        {GAMES.map(([id, name]) => <Link key={id} href={`/games/${id}`} className={btn}>{name}</Link>)}
        <Link href="/" className="mt-4 underline">Home</Link>
      </div>
    </main>
  );
}
