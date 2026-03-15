"use client";

import { useRouter } from "next/navigation";
import { supabaseBrowserClient } from "@/lib/supabaseClient";

export function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    if (supabaseBrowserClient) {
      await supabaseBrowserClient.auth.signOut();
    }
    router.push("/");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="rounded-lg px-3 py-2 text-[0.8rem] font-medium text-white/70 transition hover:bg-white/5 hover:text-white"
    >
      Log out
    </button>
  );
}
