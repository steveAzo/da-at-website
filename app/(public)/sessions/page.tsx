import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { newestFirst, SessionEntry, sessionDate } from "@/components/sessions";
import { Container, Eyebrow, PageHeader } from "@/components/ui";
import { sessions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sessions",
  description: "Webinars, seminars and videos hosted by Da’at Elohim.",
};

function byYear() {
  const groups = new Map<number, typeof sessions>();
  for (const s of newestFirst(sessions)) {
    const y = sessionDate(s.date).year;
    groups.set(y, [...(groups.get(y) ?? []), s]);
  }
  return [...groups.entries()];
}

export default function SessionsPage() {
  const years = byYear();
  const latestSlug = years[0]?.[1][0]?.slug;
  const thisYear = years[0]?.[0];
  const yearSessions = years[0]?.[1] ?? [];

  const guests = new Set(yearSessions.flatMap((s) => s.people.map((p) => p.name)));
  const partners = new Set(yearSessions.flatMap((s) => (s.partner ? [s.partner] : [])));

  const stats = [
    { value: yearSessions.length, label: "Sessions" },
    { value: yearSessions.filter((s) => s.format === "Webinar").length, label: "Webinars" },
    { value: guests.size, label: "Speakers, hosts & moderators" },
    { value: partners.size, label: "Partner organisations" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Sessions"
        title="A year of learning together."
        lead="Webinars, seminars and videos on faith, purpose, scholarship, money and wellbeing, most of them online and open to everyone."
      />

      <section className="border-b border-line/70 bg-sand/50">
        <Container>
          <dl className="grid grid-cols-2 gap-y-8 py-10 md:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label} className="enter flex flex-col" style={{ "--d": `${0.2 + i * 0.06}s` } as CSSProperties}>
                <dt className="order-2 mt-1 text-sm text-muted">{s.label}</dt>
                <dd className="font-serif text-4xl tracking-tight md:text-5xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {years.map(([year, list]) => (
        <section key={year}>
          <Container className="py-20 md:py-28">
            <div className="reveal mb-12 flex items-baseline gap-4 md:mb-16">
              <h2 className="font-serif text-5xl tracking-tight md:text-6xl">{year}</h2>
              <p className="text-muted">
                {list.length} {list.length === 1 ? "session" : "sessions"}
                {year === thisYear ? " so far" : ""}
              </p>
            </div>
            <ol>
              {list.map((s) => (
                <SessionEntry key={s.slug} session={s} latest={s.slug === latestSlug} />
              ))}
            </ol>
          </Container>
        </section>
      ))}

      <section className="px-4 pb-4 sm:px-6 sm:pb-6">
        <div className="reveal relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink text-paper">
          <div className="float-slow absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#3b5fa8]/40 blur-3xl" />
          <Container className="relative flex flex-col items-start gap-8 py-20 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <Eyebrow>Next up</Eyebrow>
              <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight md:text-5xl">Never miss a session.</h2>
              <p className="mt-4 leading-relaxed text-paper/70">
                Register as a member and we will let you know when the next session is announced.
              </p>
            </div>
            <Link
              href="/join"
              className="inline-flex h-12 shrink-0 items-center rounded-full bg-paper px-7 text-[15px] font-medium text-ink transition-colors hover:bg-gold-soft"
            >
              Register now
            </Link>
          </Container>
        </div>
      </section>
    </>
  );
}
