"use client";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import api from "../../lib/api";
import Link from "next/link";
import NoteCard from "../../components/NoteCard";

type Note = {
  _id: string;
  title: string;
  description?: string;
  createdAt: string;
};

export default function NotesPage() {
  const { user, loading } = useContext(AuthContext);
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      window.location.href = "/login";
      return;
    }
    fetchNotes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, user]);

  async function fetchNotes() {
    try {
      const res = await api.get("/notes");
      setNotes(res.data.notes || []);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Your Notes</h1>
        <Link href="/notes/create">
          <button className="px-4 py-2 bg-sky-600 text-white rounded">
            New note
          </button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {notes.map((n) => (
          <NoteCard key={n._id} note={n} />
        ))}
      </div>
    </div>
  );
}
