"use client";

import { useState } from "react";
import { createClientAccount } from "./actions";

export function CreateClientForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    const res = await createClientAccount(fullName, email, password);
    setLoading(false);
    if (res.ok) {
      setResult({ ok: true, text: res.message });
      setFullName("");
      setEmail("");
      setPassword("");
    } else {
      setResult({ ok: false, text: res.error });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-2">
      <input
        type="text"
        required
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        placeholder="Client name"
        className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-[0.8rem] outline-none ring-0 focus:border-[#4F7CFF] focus:ring-2 focus:ring-[#4F7CFF]/30"
      />
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Client email (login)"
        className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-[0.8rem] outline-none ring-0 focus:border-[#4F7CFF] focus:ring-2 focus:ring-[#4F7CFF]/30"
      />
      <input
        type="password"
        required
        minLength={6}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password (min 6 characters)"
        className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-[0.8rem] outline-none ring-0 focus:border-[#4F7CFF] focus:ring-2 focus:ring-[#4F7CFF]/30"
      />
      <button
        type="submit"
        disabled={loading}
        className="mt-1 inline-flex w-full items-center justify-center rounded-full bg-white px-4 py-2 text-[0.8rem] font-medium text-[#070709] disabled:opacity-60"
      >
        {loading ? "Creating…" : "Create client account"}
      </button>
      {result && (
        <p
          className={`mt-2 text-[0.75rem] ${result.ok ? "text-emerald-300" : "text-red-400"}`}
        >
          {result.text}
        </p>
      )}
      <p className="mt-2 text-[0.7rem] text-white/45">
        Client can log in at <strong>/login</strong>. They set their own logo
        and business name under <strong>Business</strong> in the portal.
      </p>
    </form>
  );
}
