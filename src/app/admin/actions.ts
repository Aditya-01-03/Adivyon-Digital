"use server";

import { createSupabaseServerClient } from "@/lib/supabaseServer";
import { createSupabaseAdminClient } from "@/lib/supabaseAdmin";

export type CreateClientResult = { ok: true; message: string } | { ok: false; error: string };

export async function createClientAccount(
  fullName: string,
  email: string,
  password: string
): Promise<CreateClientResult> {
  const fullNameTrim = fullName.trim();
  const emailTrim = email.trim().toLowerCase();
  const passwordTrim = password.trim();

  if (!fullNameTrim || !emailTrim || !passwordTrim) {
    return { ok: false, error: "Name, email, and password are required." };
  }
  if (passwordTrim.length < 6) {
    return { ok: false, error: "Password must be at least 6 characters." };
  }

  const supabase = createSupabaseServerClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) {
    return { ok: false, error: "You must be logged in." };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", session.user.id)
    .maybeSingle();

  const role = (profile?.role as string) ?? "client";
  if (role !== "admin") {
    return { ok: false, error: "Only admins can create client accounts." };
  }

  try {
    const admin = createSupabaseAdminClient();
    const { data: user, error: authError } = await admin.auth.admin.createUser({
      email: emailTrim,
      password: passwordTrim,
      email_confirm: true,
    });

    if (authError) {
      return { ok: false, error: authError.message };
    }
    if (!user.user) {
      return { ok: false, error: "User was not created." };
    }

    const { error: profileError } = await admin
      .from("profiles")
      .upsert(
        {
          id: user.user.id,
          full_name: fullNameTrim,
          role: "client",
        },
        { onConflict: "id" }
      );

    if (profileError) {
      return { ok: false, error: `Account created but profile failed: ${profileError.message}` };
    }

    return {
      ok: true,
      message: `Client account created. They can log in at /login with ${emailTrim}. Share the password securely.`,
    };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    return { ok: false, error: msg };
  }
}
