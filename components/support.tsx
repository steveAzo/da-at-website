import Link from "next/link";
import type { ReactNode } from "react";
import { supportWays } from "@/lib/content";

const icons: Record<string, ReactNode> = {
  Volunteer: <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9Z" />,
  "Partner with us": (
    <>
      <path d="M8 12h8" />
      <rect x="2.5" y="8" width="8" height="8" rx="4" />
      <rect x="13.5" y="8" width="8" height="8" rx="4" />
    </>
  ),
  Give: (
    <>
      <rect x="3" y="9" width="18" height="12" rx="2" />
      <path d="M12 9v12M3 13h18M12 9S9.5 3.5 7 5.5 12 9 12 9Zm0 0s2.5-5.5 5-3.5S12 9 12 9Z" />
    </>
  ),
  "Spread the word": <path d="M4 12h3l7-5v10l-7-5M17 9a4 4 0 0 1 0 6M19.5 6.5a7.5 7.5 0 0 1 0 11" />,
};

export function SupportGrid() {
  return (
    <div className="grid gap-px overflow-hidden rounded-3xl border border-line/70 bg-line/70 sm:grid-cols-2 lg:grid-cols-4">
      {supportWays.map((w) => (
        <Link key={w.title} href={w.href} className="reveal group flex flex-col bg-paper p-8 transition-colors hover:bg-sand/60">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-soft text-gold transition-transform duration-300 group-hover:-translate-y-1">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {icons[w.title]}
            </svg>
          </span>
          <h3 className="mt-6 font-serif text-2xl">{w.title}</h3>
          <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{w.body}</p>
          <p className="mt-8 text-sm font-medium text-gold transition-transform group-hover:translate-x-1">{w.action} →</p>
        </Link>
      ))}
    </div>
  );
}
