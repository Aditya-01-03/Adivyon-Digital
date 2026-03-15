import { createSupabaseServerClient } from "@/lib/supabaseServer";
import { NewBillForm } from "./NewBillForm";
import type { Customer } from "@/lib/types/billing";

async function getCustomers(): Promise<Customer[]> {
  const supabase = createSupabaseServerClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) return [];

  const { data } = await supabase
    .from("customers")
    .select("id, name, email, address")
    .eq("user_id", session.user.id)
    .order("name");

  return (data ?? []) as Customer[];
}

export default async function NewBillPage() {
  const customers = await getCustomers();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-lg font-semibold tracking-tight">
          Create new bill
        </h1>
        <p className="mt-1 text-xs text-white/55">
          Fill in client and line items. The bill will show your business name
          and logo from Business settings.
        </p>
      </div>

      <NewBillForm customers={customers} />
    </div>
  );
}
