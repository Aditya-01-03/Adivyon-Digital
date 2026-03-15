"use client";

import { useState } from "react";
import { supabaseBrowserClient } from "@/lib/supabaseClient";
import type { Customer } from "@/lib/types/billing";

export function CustomersSection({ customers: initialCustomers }: { customers: Customer[] }) {
  const [customers, setCustomers] = useState(initialCustomers);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!supabaseBrowserClient) return;
    const {
      data: { session },
    } = await supabaseBrowserClient.auth.getSession();
    if (!session) return;
    if (!name.trim()) {
      setError("Name is required.");
      return;
    }

    setLoading(true);
    setError(null);
    const { data, error: err } = await supabaseBrowserClient
      .from("customers")
      .insert({
        user_id: session.user.id,
        name: name.trim(),
        email: email.trim() || null,
        address: address.trim() || null,
      })
      .select("id, name, email, address, created_at")
      .single();

    setLoading(false);
    if (err) {
      setError(err.message);
      return;
    }
    setCustomers((prev) => [...prev, data as Customer]);
    setName("");
    setEmail("");
    setAddress("");
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-base font-semibold tracking-tight">
          Your clients
        </h2>
        <p className="mt-1 text-xs text-white/55">
          Add clients you want to bill. Select them when creating a new bill.
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="rounded-2xl border border-white/10 bg-white/5 p-4"
      >
        <p className="mb-3 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-white/45">
          Add client
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Client name *"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40"
          />
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Address"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40"
          />
        </div>
        {error && (
          <p className="mt-2 text-xs text-red-400">{error}</p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="mt-3 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/15 disabled:opacity-50"
        >
          {loading ? "Adding…" : "Add client"}
        </button>
      </form>

      <div className="rounded-2xl bg-white/5 p-4">
        <p className="mb-3 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-white/45">
          Client list
        </p>
        {customers.length === 0 ? (
          <p className="text-sm text-white/50">
            No clients yet. Add one above to start creating bills.
          </p>
        ) : (
          <ul className="space-y-2">
            {customers.map((c) => (
              <li
                key={c.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/5 bg-white/5 px-3 py-2 text-sm"
              >
                <span className="font-medium">{c.name}</span>
                {c.email && (
                  <span className="text-white/60">{c.email}</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
