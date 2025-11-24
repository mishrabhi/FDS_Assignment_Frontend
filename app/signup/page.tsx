"use client";
import { useState, useContext } from "react";
import api from "../../lib/api";
import { AuthContext } from "../../context/AuthContext";

export default function SignupPage() {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState<string>("");

  const handle = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/auth/signup", form);
      const res = await api.post("/auth/login", {
        email: form.email,
        password: form.password,
      });
      login(res.data.token, res.data.user);
    } catch (err: any) {
      setError(err?.response?.data?.error || "Signup failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-4">Create account</h2>
      <form onSubmit={submit} className="space-y-3">
        <input
          name="name"
          value={form.name}
          onChange={handle}
          placeholder="Name"
          className="w-full p-2 border rounded"
        />
        <input
          name="email"
          value={form.email}
          onChange={handle}
          placeholder="Email"
          className="w-full p-2 border rounded"
        />
        <input
          name="password"
          value={form.password}
          onChange={handle}
          type="password"
          placeholder="Password"
          className="w-full p-2 border rounded"
        />
        {error && <div className="text-red-500">{error}</div>}
        <button className="w-full py-2 bg-sky-600 text-white rounded">
          Sign up
        </button>
      </form>
    </div>
  );
}
