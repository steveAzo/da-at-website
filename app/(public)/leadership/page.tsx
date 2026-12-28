import type { Metadata } from "next";
import { LinkedInLink, Portrait } from "@/components/portrait";
import { ButtonLink, Container, Eyebrow, PageHeader } from "@/components/ui";
import { executives, lead } from "@/lib/content";

export const metadata: Metadata = { title: "Leadership" };

export default function LeadershipPage() {
  return (
    <>
      <PageHeader
        eyebrow="Leadership"
        title="The people behind Da’at Elohim."
        lead="A team of students and young professionals united by a commitment to faith, learning and service."
      />

      {/* Lead */}
      <section>
        <Container className="grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[5fr_6fr] lg:gap-20">
          <div className="reveal relative">
            <div className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-[2rem] border border-gold/40 lg:block" />
            <Portrait
              name={lead.name}
              photo={lead.photo}
              sizes="(min-width: 1024px) 480px, 100vw"
              priority
              className="aspect-[4/5] rounded-[2rem]"
            />
          </div>
          <div className="reveal">
            <Eyebrow>{lead.role}</Eyebrow>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight md:text-5xl">{lead.name}</h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-soft">
              {lead.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {lead.highlights.map((h) => (
                <li key={h} className="rounded-full border border-line bg-white/60 px-4 py-1.5 text-sm text-ink-soft">
                  {h}
                </li>
              ))}
            </ul>
            {lead.linkedin && (
              <a
                href={lead.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-ink underline-offset-4 hover:underline"
              >
                Connect on LinkedIn <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </Container>
      </section>

      {/* Executives */}
      <section className="border-t border-line/70 bg-sand/50">
        <Container className="py-20 md:py-28">
          <div className="reveal max-w-2xl">
            <Eyebrow>Executive team</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight md:text-4xl">
              Serving the community together.
            </h2>
          </div>
          <ul className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {executives.map((p) => (
              <li key={p.name} className="reveal group">
                <Portrait
                  name={p.name}
                  photo={p.photo}
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="aspect-square rounded-2xl [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105"
                />
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-xl">{p.name}</h3>
                    <p className="mt-1 text-sm text-muted">{p.role}</p>
                  </div>
                  {p.linkedin && <LinkedInLink href={p.linkedin} name={p.name} className="shrink-0" />}
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section>
        <Container className="flex flex-col items-start justify-between gap-6 py-20 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-3xl tracking-tight">Want to serve with us?</h2>
            <p className="mt-2 text-ink-soft">We welcome volunteers who share our vision.</p>
          </div>
          <ButtonLink href="/contact">Get in touch</ButtonLink>
        </Container>
      </section>
    </>
  );
}
