import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { createSupabaseServerClient } from "@/lib/supabaseServer";
import { CreateClientForm } from "./CreateClientForm";

async function getAdminSession() {
  const supabase = createSupabaseServerClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) return { session: null, role: null };

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, full_name")
    .eq("id", session.user.id)
    .maybeSingle();

  const role = (profile?.role as "client" | "admin" | null) ?? "client";

  return { session, role, fullName: profile?.full_name ?? session.user.email };
}

export default async function AdminPage() {
  const { session, role, fullName } = await getAdminSession();

  if (!session) {
    redirect("/login");
  }

  if (role !== "admin") {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[#070709] text-white">
      <header className="border-b border-white/5 bg-[#070709]/80 backdrop-blur">
        <div className="container-page flex h-14 items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="flex items-center gap-3">
              <Image
                src="/adivyon-logo.png"
                alt="Adivyon Digital"
                width={100}
                height={34}
                className="h-8 w-auto object-contain"
              />
              <span className="text-[0.7rem] text-white/40">
                Agency Admin Console
              </span>
            </Link>
          </div>
          <div className="flex items-center gap-3 text-[0.75rem] text-white/70">
            <span className="hidden text-white/60 md:inline">
              {fullName ?? session.user.email}
            </span>
            <span className="rounded-full bg-fuchsia-500/15 px-3 py-1 text-[0.7rem] font-medium text-fuchsia-200">
              Admin
            </span>
          </div>
        </div>
      </header>

      <main className="container-page space-y-8 py-8 text-xs">
        <section className="space-y-3">
          <div>
            <h1 className="text-lg font-semibold tracking-tight">Admin Panel</h1>
            <p className="mt-1 text-xs text-white/60">
              Manage clients, dashboards, campaign data, and reporting from a
              single control surface.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-white/5 p-4">
              <p className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-white/45">
                Clients
              </p>
              <p className="mt-2 text-[0.85rem] text-white/70">
                Add new client accounts. They get portal access and set their
                own logo and business name under <strong>Business</strong>.
              </p>
              <CreateClientForm />
            </div>

            <div className="rounded-2xl bg-white/5 p-4">
              <p className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-white/45">
                Campaign Data
              </p>
              <p className="mt-2 text-[0.85rem] text-white/70">
                Upload campaign performance data to power dashboards and reports.
              </p>
              <div className="mt-4 space-y-2 rounded-xl border border-dashed border-white/15 bg-black/30 px-3 py-4 text-center text-[0.8rem] text-white/55">
                <p>Drag and drop CSV exports or connect your data pipeline.</p>
                <button
                  type="button"
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-white/10 px-4 py-1.5 text-[0.75rem] font-medium text-white hover:bg-white/15"
                >
                  Upload performance data
                </button>
              </div>
              <p className="mt-2 text-[0.7rem] text-white/45">
                Typical sources: ad platforms, CRM, and marketing automation
                tools.
              </p>
            </div>

            <div className="rounded-2xl bg-white/5 p-4">
              <p className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-white/45">
                Reporting & Updates
              </p>
              <p className="mt-2 text-[0.85rem] text-white/70">
                Publish reports, add project updates, and trigger client
                notifications.
              </p>
              <form className="mt-4 space-y-2">
                <input
                  type="text"
                  placeholder="Update title"
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-[0.8rem] outline-none ring-0 focus:border-[#4F7CFF] focus:ring-2 focus:ring-[#4F7CFF]/30"
                />
                <textarea
                  rows={3}
                  placeholder="Summary or key notes"
                  className="w-full resize-none rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-[0.8rem] outline-none ring-0 focus:border-[#4F7CFF] focus:ring-2 focus:ring-[#4F7CFF]/30"
                />
                <button
                  type="button"
                  className="mt-1 inline-flex w-full items-center justify-center rounded-full bg-white px-4 py-2 text-[0.8rem] font-medium text-[#070709]"
                >
                  Publish update & notify clients
                </button>
              </form>
              <p className="mt-2 text-[0.7rem] text-white/45">
                Route updates into the `project_updates` table and send email or
                in-app notifications via Supabase functions.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

