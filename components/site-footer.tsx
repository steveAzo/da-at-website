import Link from "next/link";
import { site } from "@/lib/content";

async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

const navigateLinks = [
  { label: "About", href: "/about" },
  { label: "Programmes", href: "/programmes" },
  { label: "Journal", href: "/journal" },
  { label: "Events", href: "/events" },
  { label: "Giving", href: "/giving" },
  { label: "Contact", href: "/contact" },
];

const exploreLinks = [
  { label: "Join the community", href: "/join" },
  { label: "Member portal", href: "/portal" },
  { label: "FAQs", href: "/faqs" },
  { label: "Leadership", href: "/leadership" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-main">
        <div className="footer-brand-block">
          <Link className="footer-brand" href="/" aria-label={`${site.name} home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/newlogo.png" alt={site.name} />
          </Link>
          <h2 className="footer-brand-name">{site.name}</h2>
          <p className="footer-tagline">{site.tagline}</p>
        </div>

        <nav className="footer-nav" aria-label="Footer menu">
          <div className="footer-link-group">
            <h3 className="footer-heading">Navigate</h3>
            <div className="footer-links">
              {navigateLinks.map((link) => (
                <Link key={link.label} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="footer-link-group">
            <h3 className="footer-heading">Explore</h3>
            <div className="footer-links">
              {exploreLinks.map((link) => (
                <Link key={link.label} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <div className="footer-connect">
          <h3 className="footer-heading">Join the community</h3>
          <p>Be part of a growing community learning, leading and serving together in Ghana and beyond.</p>
          <Link className="btn footer-cta" href="/join">
            Become a member
          </Link>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <p className="copyright">&copy; <CurrentYear /> {site.name}. All rights reserved.</p>
        <a className="footer-powered" href="https://tattahtech.com" target="_blank" rel="noreferrer" aria-label="Powered by Tattah Technologies">
          <span>Powered by</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/tattah-tech-logo.png" alt="Tattah Technologies" />
        </a>
        <Link className="footer-privacy" href="/privacy">Privacy notice</Link>
        <a className="footer-back-to-top" href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
