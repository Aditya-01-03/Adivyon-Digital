import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { createSupabaseServerClient } from "@/lib/supabaseServer";
import { DashboardNav } from "@/components/DashboardNav";
import { LogoutButton } from "@/components/LogoutButton";

async function getSessionAndProfile() {
  const supabase = createSupabaseServerClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) return { session: null, role: null, fullName: null };

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, full_name")
    .eq("id", session.user.id)
    .maybeSingle();

  return {
    session,
    role: (profile?.role as "client" | "admin" | null) ?? "client",
    fullName: profile?.full_name ?? session.user.email,
  };
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { session, role, fullName } = await getSessionAndProfile();

  if (!session) {
    redirect("/login");
  }

  if (role === "admin") {
    redirect("/admin");
  }

  return (
    <div className="min-h-screen bg-[#070709] text-white">
      <header className="sticky top-0 z-10 border-b border-white/5 bg-[#070709]/80 backdrop-blur">
        <div className="container-page flex h-14 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="flex items-center gap-3">
              <Image
                src="/adivyon-logo.png"
                alt="Adivyon Digital"
                width={100}
                height={34}
                className="h-8 w-auto object-contain"
              />
              <span className="text-[0.7rem] text-white/40">
                Client Portal
              </span>
            </Link>
            <DashboardNav />
          </div>
          <div className="flex items-center gap-3 text-[0.75rem] text-white/70">
            <span className="hidden text-white/60 md:inline">
              {fullName ?? session.user.email}
            </span>
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[0.7rem] font-medium text-emerald-300">
              Client
            </span>
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="container-page py-8">{children}</main>
    </div>
  );
}
