import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabaseServer";
import type { Invoice, InvoiceItem, Customer, ProfileWithBusiness } from "@/lib/types/billing";
import { BillView } from "./BillView";
import { BillActions } from "./BillActions";

async function getInvoice(id: string) {
  const supabase = createSupabaseServerClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) return null;

  const { data: invoice } = await supabase
    .from("invoices")
    .select(
      `
      id,
      invoice_number,
      issue_date,
      due_date,
      status,
      notes,
      customer:customers(id, name, email, address)
    `
    )
    .eq("id", id)
    .eq("user_id", session.user.id)
    .single();

  if (!invoice) return null;

  const { data: items } = await supabase
    .from("invoice_items")
    .select("id, description, quantity, unit_price, amount")
    .eq("invoice_id", id)
    .order("id");

  return {
    ...invoice,
    items: items ?? [],
  } as Invoice & { customer: Customer; items: InvoiceItem[] };
}

async function getProfile(): Promise<ProfileWithBusiness | null> {
  const supabase = createSupabaseServerClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) return null;

  const { data } = await supabase
    .from("profiles")
    .select("business_name, business_logo_url, business_address")
    .eq("id", session.user.id)
    .maybeSingle();

  return data as ProfileWithBusiness | null;
}

export default async function ViewBillPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [invoice, profile] = await Promise.all([
    getInvoice(id),
    getProfile(),
  ]);

  if (!invoice) notFound();

  const businessName =
    profile?.business_name?.trim() || "Your Business Name";
  const businessLogoUrl = profile?.business_logo_url?.trim() || null;
  const businessAddress = profile?.business_address?.trim() || null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-lg font-semibold tracking-tight">
          Invoice #{invoice.invoice_number}
        </h1>
        <BillActions />
      </div>

      <BillView
        invoice={invoice}
        businessName={businessName}
        businessLogoUrl={businessLogoUrl}
        businessAddress={businessAddress}
      />
    </div>
  );
}
