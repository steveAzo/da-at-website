import Image from "next/image";
import Link from "next/link";
import { Portrait } from "@/components/portrait";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { ImpactGrid } from "@/components/impact";
import { newestFirst, SessionStrip } from "@/components/sessions";
import { SupportGrid } from "@/components/support";
import { executives, focusAreas, impactStories, lead, offerings, sessions, site, stats } from "@/lib/content";

function ProgrammeCard({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/programmes#leadership"
      className={`group block rounded-3xl border border-paper/15 bg-ink/70 p-7 backdrop-blur-md transition-colors hover:bg-ink/85 ${className}`}
    >
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold-light">Flagship programme</p>
      <p className="mt-3 font-serif text-2xl">Leadership Training Programme</p>
      <p className="mt-2 text-paper/70">
        A cohort-based programme, about one month long. Applications for the next cohort open soon.
      </p>
      <p className="mt-5 text-sm font-medium text-gold-light transition-transform group-hover:translate-x-1">
        Register your interest →
      </p>
    </Link>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div className="float-slow absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[#3b5fa8]/35 blur-3xl" />
      <div className="float-slow absolute -bottom-64 left-1/3 h-[30rem] w-[30rem] rounded-full bg-[#c9a25a]/15 blur-3xl [animation-delay:-7s]" />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fbfaf7 1px, transparent 1px), linear-gradient(to bottom, #fbfaf7 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse at 30% 40%, black 20%, transparent 70%)",
        }}
      />

      <Container className="relative">
        <div className="grid items-center gap-12 pb-16 pt-20 md:pt-28 lg:grid-cols-[7fr_5fr] lg:gap-16 lg:pb-20">
          <div>
            <p className="enter text-xs font-medium uppercase tracking-[0.18em] text-gold-light">
              A community in {site.location}
            </p>
            <h1 className="enter mt-6 max-w-3xl font-serif [--d:0.08s] text-5xl leading-[1.04] tracking-tight md:text-7xl">
              {site.tagline}
            </h1>
            <p className="enter mt-8 max-w-xl text-lg leading-relaxed text-paper/75 [--d:0.16s] md:text-xl">{site.description}</p>
            <div className="enter mt-10 flex flex-wrap gap-3 [--d:0.24s]">
              <Link
                href="/join"
                className="inline-flex h-12 items-center rounded-full bg-paper px-7 text-[15px] font-medium text-ink transition-colors hover:bg-gold-soft"
              >
                Join the community
              </Link>
              <Link
                href="/programmes"
                className="inline-flex h-12 items-center rounded-full border border-paper/30 px-7 text-[15px] font-medium text-paper transition-colors hover:border-paper/70"
              >
                Explore programmes
              </Link>
            </div>
          </div>

          {site.heroImage ? (
            <div className="enter relative [--d:0.2s] lg:pl-10">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] ring-1 ring-paper/15 sm:aspect-[4/5] lg:aspect-[2/3]">
                <Image
                  src={site.heroImage}
                  alt="A person reading scripture during a gathering"
                  fill
                  priority
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className="zoom-out object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-ink/60 via-transparent to-transparent" />
              </div>
              <ProgrammeCard className="enter mt-6 [--d:0.5s] lg:absolute lg:-bottom-10 lg:-left-4 lg:mt-0 lg:w-80" />
            </div>
          ) : (
            <ProgrammeCard className="enter [--d:0.3s] lg:ml-auto lg:max-w-sm" />
          )}
        </div>

        <dl className="enter grid grid-cols-3 border-t border-paper/15 py-8 [--d:0.6s] lg:mt-6">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col pr-4">
              <dt className="order-2 mt-1 text-xs text-paper/60 sm:text-sm">{s.label}</dt>
              <dd className="font-serif text-3xl tracking-tight sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

function LeadershipPreview() {
  return (
    <section className="border-t border-line/70 bg-sand/50">
      <Container className="grid items-center gap-12 py-24 md:py-32 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div className="reveal relative mx-auto w-full max-w-md">
          <Portrait
            name={lead.name}
            photo={lead.photo}
            sizes="(min-width: 1024px) 420px, 100vw"
            className="aspect-[4/5] rounded-[2rem]"
          />
          <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-line/70 bg-paper/95 px-6 py-4 shadow-[0_20px_50px_-20px_rgba(20,33,61,0.35)] backdrop-blur">
            <p className="font-serif text-xl">{lead.name}</p>
            <p className="text-sm text-muted">{lead.role}, Da’at Elohim</p>
          </div>
        </div>

        <div className="reveal">
          <Eyebrow>Our leadership</Eyebrow>
          <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight md:text-5xl">
            Led by young people, for the next generation.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{lead.bio[0]}</p>

          <div className="mt-10 flex items-center gap-5">
            <div className="flex -space-x-3">
              {executives.slice(0, 6).map((p) => (
                <Portrait
                  key={p.name}
                  name={p.name}
                  photo={p.photo}
                  sizes="48px"
                  className="h-12 w-12 rounded-full ring-4 ring-sand [&_span]:text-sm"
                />
              ))}
              {executives.length > 6 && (
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-xs font-medium text-paper ring-4 ring-sand">
                  +{executives.length - 6}
                </span>
              )}
            </div>
            <p className="text-sm text-ink-soft">
              With {executives.length} executives serving alongside him.
            </p>
          </div>

          <ButtonLink href="/leadership" variant="secondary" className="mt-10">
            Meet the team
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* What we do */}
      <section>
        <Container className="py-24 md:py-32">
          <div className="reveal max-w-2xl">
            <Eyebrow>What we do</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight md:text-5xl">
              Conversation, training and community, week after week.
            </h2>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line/70 bg-line/70 md:grid-cols-3">
            {offerings.map((o, i) => (
              <Link key={o.title} href={o.href} className="reveal group bg-paper p-8 transition-colors hover:bg-sand/50 md:p-10">
                <p className="text-xs text-muted">0{i + 1}</p>
                <h3 className="mt-4 font-serif text-2xl">{o.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{o.body}</p>
                <p className="mt-8 text-sm text-gold transition-transform group-hover:translate-x-1">Learn more →</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Recent sessions */}
      <section className="border-t border-line/70">
        <Container className="py-24 md:py-32">
          <div className="reveal flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Sessions</Eyebrow>
              <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight md:text-5xl">
                {sessions.length} sessions this year, and counting.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                From the art of reading to financial literacy, here is what we have been learning together.
              </p>
            </div>
            <ButtonLink href="/sessions" variant="secondary">
              See all sessions
            </ButtonLink>
          </div>
          <div className="mt-14">
            <SessionStrip sessions={newestFirst(sessions).filter((s) => s.flyer).slice(0, 4)} />
          </div>
        </Container>
      </section>

      <LeadershipPreview />

      {/* Focus areas */}
      <section className="border-t border-line/70">
        <Container className="grid gap-16 py-24 md:grid-cols-[1fr_2fr] md:py-32">
          <div className="reveal">
            <Eyebrow>Our focus</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight md:text-5xl">Four areas of growth.</h2>
          </div>
          <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {focusAreas.map((f, i) => (
              <div key={f.title} className="reveal border-t border-line pt-6">
                <p className="text-xs text-muted">0{i + 1}</p>
                <h3 className="mt-2 font-serif text-2xl">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{f.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Impact */}
      <section className="border-t border-line/70 bg-sand/50">
        <Container className="py-24 md:py-32">
          <div className="reveal flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Impact</Eyebrow>
              <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight md:text-5xl">Stories of growth.</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                Stories and messages from the people our community has shaped.
              </p>
            </div>
            {impactStories.length > 0 && (
              <ButtonLink href="/impact" variant="secondary">
                All stories
              </ButtonLink>
            )}
          </div>
          <div className="mt-14">
            <ImpactGrid stories={impactStories} limit={3} />
          </div>
        </Container>
      </section>

      {/* Support */}
      <section>
        <Container className="py-24 md:py-32">
          <div className="reveal max-w-2xl">
            <Eyebrow>Support our mission</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight md:text-5xl">Stand with us.</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              Da’at Elohim is built by volunteers. Your time, partnership and gifts help it reach further.
            </p>
          </div>
          <div className="mt-14">
            <SupportGrid />
          </div>
        </Container>
      </section>

      {/* Call to action */}
      <section className="px-4 pb-4 sm:px-6 sm:pb-6">
        <div className="reveal relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink text-paper">
          <div className="float-slow absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#3b5fa8]/40 blur-3xl" />
          <Container className="relative flex flex-col items-start gap-8 py-20 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="font-serif text-3xl leading-tight tracking-tight md:text-5xl">Be part of what comes next.</h2>
              <p className="mt-4 leading-relaxed text-paper/70">
                Register as a member to hear first about programmes, engagements and opportunities.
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
