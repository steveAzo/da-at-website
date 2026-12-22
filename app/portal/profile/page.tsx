import type { Metadata } from "next";
import { requireProfile } from "@/lib/auth";
import { ProfileForm } from "./profile-form";

export const metadata: Metadata = { title: "My profile" };

export default async function ProfilePage() {
  const profile = await requireProfile();
  return (
    <div className="portal-grid">
      <section className="portal-card portal-card-wide">
        <div className="portal-card-head">
          <div>
            <p className="portal-kicker">My profile</p>
            <h2 className="portal-card-title">Personal details</h2>
          </div>
        </div>
        <p className="portal-muted" style={{ marginTop: 8, marginBottom: 28, maxWidth: 720 }}>
          Keep your information up to date so the Da&apos;at Elohim team can reach you about programmes and community activities.
        </p>
        <ProfileForm profile={profile} />
      </section>
    </div>
  );
}
