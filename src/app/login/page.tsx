"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { supabaseBrowserClient } from "@/lib/supabaseClient";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabaseBrowserClient) {
      setError("Supabase is not configured. Please contact support.");
      return;
    }
    setLoading(true);
    setError(null);

    const { error: authError } = await supabaseBrowserClient.auth.signInWithPassword(
      {
        email,
        password,
      },
    );

    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    // On success, redirect to client dashboard by default.
    router.push("/dashboard");
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#f5f6fb] text-[#0F0F10]">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 py-16">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center">
            <Image
              src="/adivyon-logo.png"
              alt="Adivyon Digital"
              width={140}
              height={48}
              className="h-12 w-auto object-contain"
              priority
            />
          </Link>
        </div>

        <div className="rounded-3xl border border-black/5 bg-white/80 p-8 shadow-[0_24px_80px_rgba(15,15,16,0.12)]">
          <h1 className="text-xl font-semibold tracking-tight">
            Client Portal Login
          </h1>
          <p className="mt-2 text-sm text-black/60">
            Access your marketing performance dashboards, reports, and project
            updates.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-black/70" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm outline-none ring-0 transition focus:border-[#4F7CFF] focus:ring-2 focus:ring-[#4F7CFF]/20"
                placeholder="you@company.com"
              />
            </div>

            <div className="space-y-1.5">
              <label
                className="text-xs font-medium text-black/70"
                htmlFor="password"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm outline-none ring-0 transition focus:border-[#4F7CFF] focus:ring-2 focus:ring-[#4F7CFF]/20"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <p className="text-xs text-red-600" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[#4F7CFF] px-4 py-2.5 text-sm font-medium text-white shadow-sm shadow-blue-500/20 transition hover:bg-[#426ae0] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-4 text-[0.75rem] text-black/50">
            Having trouble accessing your account? Contact your Adivyon Digital
            account manager.
          </p>
        </div>

        <p className="mt-6 text-center text-[0.75rem] text-black/50">
          Adivyon Digital — Intelligent Systems for Digital Growth
        </p>
      </div>
    </div>
  );
}

