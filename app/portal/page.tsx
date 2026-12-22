import type { Metadata } from "next";
import Link from "next/link";
import { requireProfile } from "@/lib/auth";

export const metadata: Metadata = { title: "My dashboard" };

function StatusBadge({ status }: { status: string }) {
  const label = status || "active";
  return <span className="status-badge">{label}</span>;
}

export default async function PortalDashboardPage() {
  const profile = await requireProfile();
  const joined = profile.createdAt
    ? new Date(profile.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
    : "-";

  return (
    <div className="portal-grid">
      <section className="portal-card portal-card-wide">
        <div className="portal-card-head">
          <div>
            <p className="portal-kicker">Your dashboard</p>
            <h2 className="portal-card-title">Member overview</h2>
          </div>
          <StatusBadge status={profile.membershipStatus} />
        </div>
        <p className="portal-muted" style={{ marginTop: 8, maxWidth: 720 }}>
          This is your personal Da&apos;at Elohim space. From here you can view your membership details, keep your profile up to date, and access programmes and community resources.
        </p>

        <div className="portal-stats">
          <div className="portal-stat">
            <span className="portal-stat-label">Membership</span>
            <span className="portal-stat-value">{profile.membershipStatus || "Active"}</span>
          </div>
          <div className="portal-stat">
            <span className="portal-stat-label">Member since</span>
            <span className="portal-stat-value">{joined}</span>
          </div>
          <div className="portal-stat">
            <span className="portal-stat-label">Location</span>
            <span className="portal-stat-value">{profile.location || "Not set"}</span>
          </div>
        </div>
      </section>

      <section className="portal-card">
        <div className="portal-card-head">
          <div>
            <p className="portal-kicker">Profile</p>
            <h3 className="portal-card-title" style={{ fontSize: 22 }}>Your details</h3>
          </div>
          <Link href="/portal/profile" className="btn-simple">Edit <span className="arrow">→</span></Link>
        </div>
        <dl className="portal-dl">
          <div><dt>Full name</dt><dd>{profile.fullName || "-"}</dd></div>
          <div><dt>Email</dt><dd>{profile.email || "-"}</dd></div>
          <div><dt>Phone</dt><dd>{profile.phone || "-"}</dd></div>
          <div><dt>Location</dt><dd>{profile.location || "-"}</dd></div>
        </dl>
      </section>

      <section className="portal-card">
        <div className="portal-card-head">
          <div>
            <p className="portal-kicker">Community</p>
            <h3 className="portal-card-title" style={{ fontSize: 22 }}>Quick access</h3>
          </div>
        </div>
        <div className="portal-links">
          <Link href="/programmes" className="portal-link-card">
            <span className="portal-link-title">Programmes</span>
            <span className="portal-link-desc">Explore leadership training and initiatives.</span>
          </Link>
          <Link href="/events" className="portal-link-card">
            <span className="portal-link-title">Events</span>
            <span className="portal-link-desc">See upcoming community engagements.</span>
          </Link>
          <Link href="/journal" className="portal-link-card">
            <span className="portal-link-title">Journal</span>
            <span className="portal-link-desc">Read teachings, articles and resources.</span>
          </Link>
          <Link href="/contact" className="portal-link-card">
            <span className="portal-link-title">Contact</span>
            <span className="portal-link-desc">Reach the Da&apos;at Elohim team.</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
