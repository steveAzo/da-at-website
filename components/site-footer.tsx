import Link from "next/link";
import { site } from "@/lib/content";
import { Socials } from "./ui";

// Evaluated at build time and cached; each deploy refreshes the year.
async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-main">
        <div className="footer-grid">
          <div>
            <h2>Welcome to Our Community!</h2>
            <p style={{ maxWidth: 360 }}>
              A place to grow in faith, knowledge and leadership — and to serve the communities we belong to.
            </p>
          </div>
          <div>
            <h6>Address</h6>
            <p>
              {site.address.map((line) => (
                <span key={line} style={{ display: "block" }}>
                  {line}
                </span>
              ))}
            </p>
            <Socials />
          </div>
          <div>
            <h6>Say Hello</h6>
            <p>
              <a href={`mailto:${site.email}`} style={{ borderBottom: "1px solid rgba(255,255,255,.3)" }}>
                {site.email}
              </a>
            </p>
            <p style={{ marginTop: 18 }}>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            </p>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="footer-divider" />
      </div>

      <div className="wrap footer-bottom">
        <nav aria-label="Footer navigation">
          <Link href="/journal">Journal</Link>
          <Link href="/giving">Giving</Link>
          <Link href="/contact">Contacts</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
        <div>
          {site.name} © <CurrentYear />. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
