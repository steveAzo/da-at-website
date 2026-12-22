import Link from "next/link";
import { requireProfile } from "@/lib/auth";
import { PortalNav } from "@/components/portal-nav";
import { signOut } from "./actions";

// requireProfile() reads the session at request time, so portal routes cannot be prerendered.
export const instant = false;

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const profile = await requireProfile();
  const firstName = profile.fullName?.split(/\s+/)[0] || "Member";

  return (
    <div className="portal-shell">
      <header className="portal-header">
        <div className="wrap portal-header-inner">
          <Link href="/" className="portal-brand" aria-label="Da'at Elohim home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/newlogo.png" alt="Da'at Elohim" />
          </Link>
          <div className="portal-header-right">
            <span className="portal-user">Signed in as <strong>{profile.email}</strong></span>
            <form action={signOut}>
              <button type="submit" className="btn btn-outline btn-sm">Sign out</button>
            </form>
          </div>
        </div>
      </header>

      <div className="portal-subhead">
        <div className="wrap portal-subhead-inner">
          <div>
            <p className="subtitle" style={{ marginBottom: 8 }}>Member portal</p>
            <h1 className="section-title-sm" style={{ margin: 0 }}>Welcome, {firstName}</h1>
          </div>
          <PortalNav />
        </div>
      </div>

      <main className="portal-main">
        <div className="wrap">{children}</div>
      </main>

      <footer className="portal-footer">
        <div className="wrap portal-footer-inner">
          <span>Da&apos;at Elohim &middot; Member Portal</span>
          <Link href="/">Back to website</Link>
        </div>
      </footer>
    </div>
  );
}
