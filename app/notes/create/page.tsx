"use client";
import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../../../context/AuthContext";
import api from "../../../lib/api";

export default function CreateNotePage() {
  const { user, loading } = useContext(AuthContext);
  const [form, setForm] = useState({ title: "", description: "" });
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!loading && !user) window.location.href = "/login";
  }, [loading, user]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/notes/create", form);
      window.location.href = "/notes";
    } catch (err: any) {
      setError(err?.response?.data?.error || "Failed to create note");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl mb-4">Create Note</h2>
      <form onSubmit={submit} className="space-y-3">
        <input
          name="title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Title"
          className="w-full p-2 border rounded"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Description"
          className="w-full p-2 border rounded h-32"
        />
        {error && <div className="text-red-500">{error}</div>}
        <button className="px-4 py-2 bg-sky-600 text-white rounded">
          Save
        </button>
      </form>
    </div>
  );
}
