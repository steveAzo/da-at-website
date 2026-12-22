"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth";

export type ActionState = { error: string | null; success: string | null };

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function updateProfile(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser();
  const fullName = String(formData.get("full_name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();

  if (!fullName) return { error: "Full name is required.", success: null };

  const supabase = await createClient();

  const { error: authError } = await supabase.auth.updateUser({
    data: { full_name: fullName, phone, location },
  });
  if (authError) return { error: authError.message, success: null };

  const { error } = await supabase.from("profiles").upsert({
    id: user.id,
    email: user.email ?? "",
    full_name: fullName,
    phone,
    location,
    membership_status: "active",
    updated_at: new Date().toISOString(),
  });

  if (error) return { error: "Could not save your profile. Please try again.", success: null };

  revalidatePath("/portal");
  revalidatePath("/portal/profile");
  return { error: null, success: "Profile updated." };
}
