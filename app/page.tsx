import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center pt-20">
      <h1 className="text-4xl font-bold text-slate-800">MiniNotes</h1>
      <p className="mt-4 text-slate-600">
        A clean, fast notes app built with Next.js + Tailwind + TypeScript.
      </p>

      <div className="mt-8 flex justify-center gap-4">
        <Link href="/signup">
          <button className="px-6 py-3 bg-sky-600 text-white rounded-md">
            Get started
          </button>
        </Link>
        <Link href="/login">
          <button className="px-6 py-3 border rounded-md">Login</button>
        </Link>
      </div>
    </div>
  );
}
