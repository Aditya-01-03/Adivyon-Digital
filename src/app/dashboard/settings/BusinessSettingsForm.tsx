"use client";

import { useState } from "react";
import { supabaseBrowserClient } from "@/lib/supabaseClient";

export function BusinessSettingsForm({
  initialBusinessName,
  initialBusinessLogoUrl,
  initialBusinessAddress,
}: {
  initialBusinessName: string;
  initialBusinessLogoUrl: string;
  initialBusinessAddress: string;
}) {
  const [businessName, setBusinessName] = useState(initialBusinessName);
  const [businessLogoUrl, setBusinessLogoUrl] = useState(
    initialBusinessLogoUrl
  );
  const [businessAddress, setBusinessAddress] = useState(
    initialBusinessAddress
  );
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabaseBrowserClient) return;
    const {
      data: { session },
    } = await supabaseBrowserClient.auth.getSession();
    if (!session) return;

    setLoading(true);
    setMessage(null);

    const { error } = await supabaseBrowserClient
      .from("profiles")
      .update({
        business_name: businessName.trim() || null,
        business_logo_url: businessLogoUrl.trim() || null,
        business_address: businessAddress.trim() || null,
      })
      .eq("id", session.user.id);

    setLoading(false);
    if (error) {
      setMessage({ type: "err", text: error.message });
      return;
    }
    setMessage({ type: "ok", text: "Saved. Your bills will show this name and logo." });
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white/5 p-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5 sm:col-span-2">
          <label className="text-xs font-medium text-white/70">
            Business name
          </label>
          <input
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Your company or business name"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#4F7CFF] focus:ring-1 focus:ring-[#4F7CFF]"
          />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <label className="text-xs font-medium text-white/70">
            Logo URL
          </label>
          <input
            type="url"
            value={businessLogoUrl}
            onChange={(e) => setBusinessLogoUrl(e.target.value)}
            placeholder="https://example.com/your-logo.png"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#4F7CFF] focus:ring-1 focus:ring-[#4F7CFF]"
          />
          <p className="text-[0.7rem] text-white/50">
            Enter a direct link to your logo image. It will appear on your
            bills.
          </p>
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <label className="text-xs font-medium text-white/70">
            Business address (optional)
          </label>
          <textarea
            value={businessAddress}
            onChange={(e) => setBusinessAddress(e.target.value)}
            rows={2}
            placeholder="Address shown on bills"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#4F7CFF] focus:ring-1 focus:ring-[#4F7CFF]"
          />
        </div>
      </div>
      {message && (
        <p
          className={`mt-4 text-sm ${message.type === "ok" ? "text-emerald-300" : "text-red-400"}`}
        >
          {message.text}
        </p>
      )}
      <button
        type="submit"
        disabled={loading}
        className="mt-4 rounded-full bg-[#4F7CFF] px-4 py-2 text-sm font-medium text-white hover:bg-[#426ae0] disabled:opacity-50"
      >
        {loading ? "Saving…" : "Save business details"}
      </button>
    </form>
  );
}
