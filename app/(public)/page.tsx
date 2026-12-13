import Link from "next/link";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { focusAreas, offerings, site, stats } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section>
        <Container className="pb-20 pt-24 md:pb-28 md:pt-36">
          <Eyebrow>A community in {site.location}</Eyebrow>
          <h1 className="mt-6 max-w-4xl font-serif text-5xl leading-[1.05] tracking-tight md:text-7xl">
            {site.tagline}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft md:text-xl">
            {site.description}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/join">Join the community</ButtonLink>
            <ButtonLink href="/programmes" variant="secondary">
              Explore programmes
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="border-y border-line/70 bg-sand/60">
        <Container className="grid grid-cols-1 divide-y divide-line/70 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((s) => (
            <div key={s.label} className="py-8 sm:px-8 sm:first:pl-0">
              <p className="font-serif text-4xl tracking-tight">{s.value}</p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* What we do */}
      <section>
        <Container className="py-24 md:py-32">
          <div className="max-w-2xl">
            <Eyebrow>What we do</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight md:text-4xl">
              Conversation, training and community, week after week.
            </h2>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line/70 bg-line/70 md:grid-cols-3">
            {offerings.map((o) => (
              <Link key={o.title} href={o.href} className="group bg-paper p-8 transition-colors hover:bg-sand/50">
                <h3 className="font-serif text-xl">{o.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{o.body}</p>
                <p className="mt-6 text-sm text-gold transition-transform group-hover:translate-x-1">Learn more →</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Focus areas */}
      <section className="border-t border-line/70">
        <Container className="grid gap-16 py-24 md:grid-cols-[1fr_2fr] md:py-32">
          <div>
            <Eyebrow>Our focus</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight md:text-4xl">
              Four areas of growth.
            </h2>
          </div>
          <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {focusAreas.map((f, i) => (
              <div key={f.title} className="border-t border-line pt-6">
                <p className="text-xs text-muted">0{i + 1}</p>
                <h3 className="mt-2 font-serif text-xl">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{f.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Call to action */}
      <section className="bg-ink text-paper">
        <Container className="flex flex-col items-start gap-8 py-20 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl leading-tight tracking-tight md:text-4xl">Be part of what comes next.</h2>
            <p className="mt-4 leading-relaxed text-paper/70">
              Register as a member to hear first about programmes, engagements and opportunities.
            </p>
          </div>
          <Link
            href="/join"
            className="inline-flex h-11 items-center rounded-full bg-paper px-6 text-[15px] font-medium text-ink transition-colors hover:bg-gold-soft"
          >
            Register now
          </Link>
        </Container>
      </section>
    </>
  );
}
