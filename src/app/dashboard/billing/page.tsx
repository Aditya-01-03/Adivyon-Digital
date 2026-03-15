import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabaseServer";
import type { Invoice, Customer } from "@/lib/types/billing";

async function getInvoices(): Promise<Invoice[]> {
  const supabase = createSupabaseServerClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) return [];

  const { data } = await supabase
    .from("invoices")
    .select(
      `
      id,
      invoice_number,
      issue_date,
      due_date,
      status,
      created_at,
      customer:customers(id, name, email)
    `
    )
    .eq("user_id", session.user.id)
    .order("created_at", { ascending: false });

  return (data ?? []) as unknown as Invoice[];
}

function formatDate(s: string) {
  return new Date(s).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    draft: "bg-white/10 text-white/80",
    sent: "bg-amber-500/20 text-amber-200",
    paid: "bg-emerald-500/20 text-emerald-200",
  };
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-[0.7rem] font-medium capitalize ${styles[status] ?? "bg-white/10"}`}
    >
      {status}
    </span>
  );
}

export default async function BillingPage() {
  const invoices = await getInvoices();

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-lg font-semibold tracking-tight">Billing</h1>
          <p className="mt-1 text-xs text-white/55">
            Create and manage bills for your clients. Each bill can include your
            logo and business name.
          </p>
        </div>
        <Link
          href="/dashboard/billing/new"
          className="inline-flex items-center justify-center rounded-full bg-[#4F7CFF] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#426ae0]"
        >
          Create bill
        </Link>
      </div>

      <div className="rounded-2xl bg-white/5 p-4">
        <p className="mb-3 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-white/45">
          Your invoices
        </p>
        {invoices.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-white/5 p-8 text-center text-sm text-white/60">
            <p>No invoices yet.</p>
            <p className="mt-1 text-xs">
              Create your first bill to start invoicing your clients.
            </p>
            <Link
              href="/dashboard/billing/new"
              className="mt-4 inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/15"
            >
              Create bill
            </Link>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-white/5 bg-[#020617]">
            <table className="min-w-full border-collapse text-[0.8rem]">
              <thead className="bg-white/5 text-white/60">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">
                    Invoice
                  </th>
                  <th className="px-4 py-3 text-left font-medium">Client</th>
                  <th className="px-4 py-3 text-left font-medium">Issue date</th>
                  <th className="px-4 py-3 text-left font-medium">Due date</th>
                  <th className="px-4 py-3 text-left font-medium">Status</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr
                    key={inv.id}
                    className="border-t border-white/5 text-white/80"
                  >
                    <td className="px-4 py-3 font-medium">
                      #{inv.invoice_number}
                    </td>
                    <td className="px-4 py-3">
                      {(inv.customer as Customer)?.name ?? "—"}
                    </td>
                    <td className="px-4 py-3">
                      {formatDate(inv.issue_date)}
                    </td>
                    <td className="px-4 py-3">
                      {inv.due_date ? formatDate(inv.due_date) : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={inv.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/dashboard/billing/${inv.id}`}
                        className="text-[#4F7CFF] hover:underline"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
