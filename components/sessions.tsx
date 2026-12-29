import Image from "next/image";
import Link from "next/link";
import { FlyerButton } from "@/components/flyer-button";
import type { Session } from "@/lib/content";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Parses YYYY-MM-DD without touching the clock or time zones. */
export function sessionDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const month = MONTHS[m - 1];
  return { year: y, day: d, month, short: month.slice(0, 3), long: `${d} ${month} ${y}` };
}

export function newestFirst(list: Session[]) {
  return [...list].sort((a, b) => b.date.localeCompare(a.date));
}

const formatStyles: Record<Session["format"], string> = {
  Webinar: "bg-[#e6ecf7] text-[#2b4a8a]",
  Seminar: "bg-gold-soft text-[#7a5a22]",
  Video: "bg-[#efe6f3] text-[#6b3f7f]",
};

function FormatBadge({ format }: { format: Session["format"] }) {
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${formatStyles[format]}`}>{format}</span>
  );
}

function NoFlyer({ session }: { session: Session }) {
  return (
    <div className="relative flex aspect-[4/5] w-full flex-col justify-end overflow-hidden rounded-2xl bg-ink p-5 text-paper">
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#3b5fa8]/50 blur-2xl" />
      <svg viewBox="0 0 24 24" className="relative mb-auto h-9 w-9 text-gold-light" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" stroke="none" />
      </svg>
      <p className="relative font-serif text-xl leading-tight">{session.title}</p>
    </div>
  );
}

function People({ people }: { people: Session["people"] }) {
  if (people.length === 0) return null;
  return (
    <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
      {people.map((p) => (
        <li key={p.name + p.role} className="leading-snug">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold">{p.role}</p>
          <p className="mt-0.5 font-medium text-ink">{p.name}</p>
          {p.note && <p className="text-sm text-muted">{p.note}</p>}
        </li>
      ))}
    </ul>
  );
}

/** One entry on the sessions timeline. */
export function SessionEntry({ session, latest = false }: { session: Session; latest?: boolean }) {
  const d = sessionDate(session.date);
  return (
    <li id={session.slug} className="reveal relative grid scroll-mt-24 md:grid-cols-[8.5rem_1fr]">
      <div className="hidden pr-10 pt-7 text-right md:block">
        <p className="font-serif text-5xl leading-none tracking-tight">{d.day}</p>
        <p className="mt-2 text-sm text-muted">{d.month}</p>
      </div>

      <div className="relative border-l border-line pb-10 pl-7 md:pl-10">
        <span
          className={`absolute -left-[7px] top-9 h-3.5 w-3.5 rounded-full border-2 ${latest ? "border-gold bg-gold" : "border-gold bg-paper"}`}
        />
        <article className="grid gap-6 rounded-3xl border border-line/70 bg-paper p-5 shadow-[0_1px_0_rgba(20,33,61,0.03)] transition-shadow hover:shadow-[0_24px_60px_-30px_rgba(20,33,61,0.35)] sm:grid-cols-[11rem_1fr] sm:p-6 lg:grid-cols-[13rem_1fr] lg:gap-8">
          <div className="max-w-[13rem]">
            {session.flyer ? (
              <FlyerButton src={session.flyer} title={session.title} sizes="(min-width: 1024px) 208px, (min-width: 640px) 176px, 208px" />
            ) : (
              <NoFlyer session={session} />
            )}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <FormatBadge format={session.format} />
              {latest && <span className="rounded-full bg-ink px-2.5 py-0.5 text-xs font-medium text-paper">Latest</span>}
              <span>{d.long}</span>
              {session.time && <span aria-hidden>·</span>}
              {session.time && <span>{session.time}</span>}
            </div>

            <h3 className="mt-4 font-serif text-2xl leading-tight tracking-tight md:text-3xl">{session.title}</h3>
            {session.subtitle && <p className="mt-1.5 text-lg text-ink-soft">{session.subtitle}</p>}

            <p className="mt-3 flex items-center gap-1.5 text-sm text-muted">
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              {session.venue}
            </p>

            {session.partner && (
              <p className="mt-4 rounded-xl bg-sand/70 px-4 py-2.5 text-sm text-ink-soft">
                In partnership with <span className="font-medium text-ink">{session.partner}</span>
              </p>
            )}

            <People people={session.people} />

            {session.topics && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {session.topics.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-ink-soft">
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </article>
      </div>
    </li>
  );
}

/** Compact flyer cards that link into the sessions page. */
export function SessionStrip({ sessions }: { sessions: Session[] }) {
  return (
    <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
      {sessions.map((s) => {
        const d = sessionDate(s.date);
        return (
          <li key={s.slug} className="reveal w-60 shrink-0 snap-start lg:w-auto">
            <Link href={`/sessions#${s.slug}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand ring-1 ring-line/70">
                {s.flyer ? (
                  <Image
                    src={s.flyer}
                    alt={`Flyer for ${s.title}`}
                    fill
                    sizes="(min-width: 1024px) 300px, 240px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <NoFlyer session={s} />
                )}
              </div>
              <p className="mt-4 text-sm text-muted">
                {d.day} {d.month} · {s.format}
              </p>
              <p className="mt-1 font-serif text-xl leading-snug transition-colors group-hover:text-gold">{s.title}</p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
