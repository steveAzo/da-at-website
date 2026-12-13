import Link from "next/link";
import { nav, site } from "@/lib/content";

// Evaluated when the page is built and cached; each deploy refreshes it.
async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-lg">{site.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{site.description}</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </Link>
          ))}
          <Link href="/join" className="hover:text-ink">
            Join
          </Link>
          <Link href="/privacy" className="hover:text-ink">
            Privacy
          </Link>
        </nav>
      </div>
      <div className="mx-auto max-w-6xl px-6 pb-10 text-xs text-muted">
        © <CurrentYear /> {site.name}. {site.location}.
      </div>
    </footer>
  );
}
