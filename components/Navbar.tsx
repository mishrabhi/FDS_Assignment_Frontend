"use client";
import Link from "next/link";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="shadow-sm bg-white/60 backdrop-blur sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold text-sky-600">
          MiniNotes
        </Link>

        <nav className="flex items-center gap-4">
          {user ? (
            <>
              <Link
                href="/notes"
                className="px-3 py-2 rounded-md hover:bg-slate-100"
              >
                Notes
              </Link>

              <button
                onClick={logout}
                className="px-3 py-2 bg-sky-600 text-white rounded-md"
                aria-label="Logout"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="px-3 py-2 rounded-md">
                Login
              </Link>

              <Link
                href="/signup"
                className="px-3 py-2 bg-sky-600 text-white rounded-md"
              >
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
