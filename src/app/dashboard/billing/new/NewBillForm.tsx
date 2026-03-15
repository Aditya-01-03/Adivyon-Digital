"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabaseBrowserClient } from "@/lib/supabaseClient";
import type { Customer } from "@/lib/types/billing";

type LineItem = { description: string; quantity: number; unit_price: number };

const emptyLine: LineItem = {
  description: "",
  quantity: 1,
  unit_price: 0,
};

export function NewBillForm({ customers }: { customers: Customer[] }) {
  const router = useRouter();
  const [customerId, setCustomerId] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [issueDate, setIssueDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [dueDate, setDueDate] = useState("");
  const [notes, setNotes] = useState("");
  const [lines, setLines] = useState<LineItem[]>([{ ...emptyLine }]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function addLine() {
    setLines((prev) => [...prev, { ...emptyLine }]);
  }

  function updateLine(i: number, field: keyof LineItem, value: string | number) {
    setLines((prev) => {
      const next = [...prev];
      next[i] = { ...next[i], [field]: value };
      return next;
    });
  }

  function removeLine(i: number) {
    if (lines.length <= 1) return;
    setLines((prev) => prev.filter((_, idx) => idx !== i));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabaseBrowserClient) {
      setError("Not configured.");
      return;
    }
    const {
      data: { session },
    } = await supabaseBrowserClient.auth.getSession();
    if (!session) {
      setError("Please sign in again.");
      return;
    }
    if (!customerId || !invoiceNumber.trim()) {
      setError("Select a client and enter an invoice number.");
      return;
    }
    const validLines = lines.filter(
      (l) => l.description.trim() && l.quantity >= 0 && l.unit_price >= 0
    );
    if (validLines.length === 0) {
      setError("Add at least one line item with description and amount.");
      return;
    }

    setLoading(true);
    setError(null);

    const { data: invoice, error: invError } = await supabaseBrowserClient
      .from("invoices")
      .insert({
        user_id: session.user.id,
        customer_id: customerId,
        invoice_number: invoiceNumber.trim(),
        issue_date: issueDate,
        due_date: dueDate || null,
        status: "draft",
        notes: notes.trim() || null,
      })
      .select("id")
      .single();

    if (invError) {
      setError(invError.message);
      setLoading(false);
      return;
    }

    const items = validLines.map((l) => ({
      invoice_id: invoice.id,
      description: l.description.trim(),
      quantity: l.quantity,
      unit_price: l.unit_price,
    }));
    const { error: itemsError } = await supabaseBrowserClient
      .from("invoice_items")
      .insert(items);

    if (itemsError) {
      setError(itemsError.message);
      setLoading(false);
      return;
    }

    router.push(`/dashboard/billing/${invoice.id}`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-2xl bg-white/5 p-4">
        <p className="mb-3 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-white/45">
          Bill details
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-white/70">
              Client *
            </label>
            <select
              required
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-[#4F7CFF] focus:ring-1 focus:ring-[#4F7CFF]"
            >
              <option value="">Select client</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                  {c.email ? ` (${c.email})` : ""}
                </option>
              ))}
            </select>
            {customers.length === 0 && (
              <p className="text-[0.7rem] text-amber-300">
                No clients yet.{" "}
                <Link
                  href="/dashboard/settings"
                  className="text-[#4F7CFF] hover:underline"
                >
                  Add a client in Business settings
                </Link>
                .
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-white/70">
              Invoice number *
            </label>
            <input
              type="text"
              required
              value={invoiceNumber}
              onChange={(e) => setInvoiceNumber(e.target.value)}
              placeholder="e.g. INV-001"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#4F7CFF] focus:ring-1 focus:ring-[#4F7CFF]"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-white/70">
              Issue date
            </label>
            <input
              type="date"
              value={issueDate}
              onChange={(e) => setIssueDate(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-[#4F7CFF] focus:ring-1 focus:ring-[#4F7CFF]"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-white/70">
              Due date
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-[#4F7CFF] focus:ring-1 focus:ring-[#4F7CFF]"
            />
          </div>
        </div>
        <div className="mt-4 space-y-1.5">
          <label className="text-xs font-medium text-white/70">Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            placeholder="Optional notes on the bill"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#4F7CFF] focus:ring-1 focus:ring-[#4F7CFF]"
          />
        </div>
      </div>

      <div className="rounded-2xl bg-white/5 p-4">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-white/45">
            Line items
          </p>
          <button
            type="button"
            onClick={addLine}
            className="text-xs font-medium text-[#4F7CFF] hover:underline"
          >
            + Add line
          </button>
        </div>
        <div className="space-y-3">
          {lines.map((line, i) => (
            <div
              key={i}
              className="flex flex-wrap items-end gap-3 rounded-xl border border-white/5 bg-white/5 p-3"
            >
              <div className="min-w-[200px] flex-1 space-y-1">
                <label className="text-[0.7rem] text-white/50">
                  Description
                </label>
                <input
                  type="text"
                  value={line.description}
                  onChange={(e) =>
                    updateLine(i, "description", e.target.value)
                  }
                  placeholder="Service or item"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-2.5 py-2 text-sm text-white placeholder:text-white/40"
                />
              </div>
              <div className="w-20 space-y-1">
                <label className="text-[0.7rem] text-white/50">Qty</label>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={line.quantity}
                  onChange={(e) =>
                    updateLine(i, "quantity", Number(e.target.value) || 0)
                  }
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-2.5 py-2 text-sm text-white"
                />
              </div>
              <div className="w-28 space-y-1">
                <label className="text-[0.7rem] text-white/50">
                  Unit price (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.01}
                  value={line.unit_price || ""}
                  onChange={(e) =>
                    updateLine(i, "unit_price", Number(e.target.value) || 0)
                  }
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-2.5 py-2 text-sm text-white"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-white/50">
                  ₹{(line.quantity * line.unit_price).toFixed(0)}
                </span>
                <button
                  type="button"
                  onClick={() => removeLine(i)}
                  className="rounded-lg p-1.5 text-white/50 hover:bg-white/10 hover:text-white"
                  aria-label="Remove line"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {error && (
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={loading || customers.length === 0}
          className="rounded-full bg-[#4F7CFF] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#426ae0] disabled:opacity-50"
        >
          {loading ? "Creating…" : "Create bill"}
        </button>
        <Link
          href="/dashboard/billing"
          className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white/80 hover:bg-white/5"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
