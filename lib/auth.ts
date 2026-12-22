import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type Profile = {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  location: string;
  membershipStatus: string;
  createdAt: string;
};

export const getUser = cache(async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
});

export const getProfile = cache(async (): Promise<Profile | null> => {
  const user = await getUser();
  if (!user) return null;

  const supabase = await createClient();
  const { data } = await supabase
    .from("profiles")
    .select("id, email, full_name, phone, location, membership_status, created_at")
    .eq("id", user.id)
    .maybeSingle();

  if (data) {
    return {
      id: data.id,
      email: data.email ?? user.email ?? "",
      fullName: data.full_name ?? "",
      phone: data.phone ?? "",
      location: data.location ?? "",
      membershipStatus: data.membership_status ?? "active",
      createdAt: data.created_at ?? user.created_at,
    };
  }

  // Fallback when a profile row has not been created yet.
  const meta = user.user_metadata ?? {};
  return {
    id: user.id,
    email: user.email ?? "",
    fullName: (meta.full_name as string) ?? "",
    phone: (meta.phone as string) ?? "",
    location: (meta.location as string) ?? "",
    membershipStatus: "active",
    createdAt: user.created_at,
  };
});

export async function requireUser() {
  const user = await getUser();
  if (!user) redirect("/login");
  return user;
}

export async function requireProfile() {
  const profile = await getProfile();
  if (!profile) redirect("/login");
  return profile;
}
