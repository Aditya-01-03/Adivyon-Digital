import type { Invoice, InvoiceItem, Customer } from "@/lib/types/billing";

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

interface BillViewProps {
  invoice: Invoice & { customer: Customer; items: InvoiceItem[] };
  businessName: string;
  businessLogoUrl: string | null;
  businessAddress: string | null;
}

export function BillView({
  invoice,
  businessName,
  businessLogoUrl,
  businessAddress,
}: BillViewProps) {
  const customer = invoice.customer as Customer;
  const items = invoice.items ?? [];
  const total = items.reduce((sum, i) => sum + Number(i.amount), 0);

  return (
    <div
      className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white print:rounded-none print:border-0 print:bg-white print:p-8 print:text-[#0F0F10]"
      id="bill"
    >
      {/* Header: logo + business name */}
      <header className="mb-8 flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6 print:border-black/15">
        <div className="flex items-center gap-4">
          {businessLogoUrl ? (
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white print:h-16 print:w-16">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={businessLogoUrl}
                alt=""
                className="h-full w-full object-contain p-1"
              />
            </div>
          ) : (
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white text-lg font-bold text-[#070709] print:h-16 print:w-16">
              {businessName.slice(0, 2).toUpperCase()}
            </div>
          )}
          <div>
            <h2 className="text-xl font-semibold tracking-tight print:text-2xl">
              {businessName}
            </h2>
            {businessAddress && (
              <p className="mt-1 text-xs text-white/70 print:text-sm print:text-black/70">
                {businessAddress}
              </p>
            )}
          </div>
        </div>
        <div className="text-right">
          <p className="text-[0.7rem] font-medium uppercase tracking-wider text-white/50 print:text-black/50">
            Invoice
          </p>
          <p className="mt-1 text-lg font-semibold print:text-black">
            #{invoice.invoice_number}
          </p>
        </div>
      </header>

      {/* Bill to */}
      <div className="mb-8 grid gap-6 sm:grid-cols-2">
        <div>
          <p className="text-[0.7rem] font-medium uppercase tracking-wider text-white/50 print:text-black/50">
            Bill to
          </p>
          <p className="mt-2 font-medium">{customer?.name ?? "—"}</p>
          {customer?.email && (
            <p className="text-sm text-white/70 print:text-black/70">
              {customer.email}
            </p>
          )}
          {customer?.address && (
            <p className="mt-1 text-sm text-white/70 whitespace-pre-line print:text-black/70">
              {customer.address}
            </p>
          )}
        </div>
        <div className="text-right sm:text-left">
          <p className="text-[0.7rem] font-medium uppercase tracking-wider text-white/50 print:text-black/50">
            Dates
          </p>
          <p className="mt-2 text-sm">
            Issue: {formatDate(invoice.issue_date)}
          </p>
          {invoice.due_date && (
            <p className="text-sm">Due: {formatDate(invoice.due_date)}</p>
          )}
        </div>
      </div>

      {/* Line items */}
      <div className="overflow-hidden rounded-xl border border-white/10 print:rounded-none print:border-black/15">
        <table className="min-w-full border-collapse text-sm">
          <thead className="bg-white/5 print:bg-black/5">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-white/70 print:text-black/70">
                Description
              </th>
              <th className="px-4 py-3 text-right font-medium text-white/70 print:text-black/70">
                Qty
              </th>
              <th className="px-4 py-3 text-right font-medium text-white/70 print:text-black/70">
                Unit price
              </th>
              <th className="px-4 py-3 text-right font-medium text-white/70 print:text-black/70">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr
                key={item.id}
                className="border-t border-white/10 print:border-black/10"
              >
                <td className="px-4 py-3">{item.description}</td>
                <td className="px-4 py-3 text-right">{item.quantity}</td>
                <td className="px-4 py-3 text-right">
                  {formatCurrency(Number(item.unit_price))}
                </td>
                <td className="px-4 py-3 text-right">
                  {formatCurrency(Number(item.amount))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex justify-end">
        <div className="rounded-xl bg-white/10 px-6 py-3 print:bg-black/5">
          <span className="text-[0.7rem] font-medium uppercase tracking-wider text-white/50 print:text-black/50">
            Total
          </span>
          <p className="text-xl font-semibold print:text-black">
            {formatCurrency(total)}
          </p>
        </div>
      </div>

      {invoice.notes && (
        <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 print:border-black/10 print:bg-black/5">
          <p className="text-[0.7rem] font-medium uppercase tracking-wider text-white/50 print:text-black/50">
            Notes
          </p>
          <p className="mt-2 text-sm text-white/80 whitespace-pre-line print:text-black/80">
            {invoice.notes}
          </p>
        </div>
      )}

      <p className="mt-8 text-center text-[0.7rem] text-white/40 print:text-black/40">
        Thank you for your business.
      </p>
    </div>
  );
}
