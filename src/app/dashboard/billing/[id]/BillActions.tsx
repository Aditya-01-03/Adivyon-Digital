"use client";

import Link from "next/link";

export function BillActions() {
  return (
    <div className="flex items-center gap-3 print:hidden">
      <button
        type="button"
        onClick={() => window.print()}
        className="rounded-full bg-[#4F7CFF] px-4 py-2 text-sm font-medium text-white hover:bg-[#426ae0]"
      >
        Print / Save PDF
      </button>
      <Link
        href="/dashboard/billing"
        className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white/80 hover:bg-white/5"
      >
        Back to Billing
      </Link>
    </div>
  );
}
