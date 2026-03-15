import { createSupabaseServerClient } from "@/lib/supabaseServer";
import { BusinessSettingsForm } from "./BusinessSettingsForm";
import { CustomersSection } from "./CustomersSection";
import type { Customer, ProfileWithBusiness } from "@/lib/types/billing";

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

export default async function SettingsPage() {
  const [profile, customers] = await Promise.all([
    getProfile(),
    getCustomers(),
  ]);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-lg font-semibold tracking-tight">
          Business details
        </h1>
        <p className="mt-1 text-xs text-white/55">
          This name and logo appear on the bills you generate for your clients.
        </p>
      </div>

      <BusinessSettingsForm
        initialBusinessName={profile?.business_name ?? ""}
        initialBusinessLogoUrl={profile?.business_logo_url ?? ""}
        initialBusinessAddress={profile?.business_address ?? ""}
      />

      <CustomersSection customers={customers} />
    </div>
  );
}
