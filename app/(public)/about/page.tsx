import type { Metadata } from "next";
import { ButtonLink, Container, Eyebrow, PageHeader } from "@/components/ui";
import { focusAreas, story } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A conversation that became a community."
        lead="Da'at Elohim brings people together to grow in faith, knowledge and leadership, and to serve the communities they belong to."
      />

      <section>
        <Container className="grid gap-16 py-24 md:grid-cols-[1fr_2fr]">
          <div>
            <Eyebrow>Our story</Eyebrow>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-ink-soft">
            {story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line/70">
        <Container className="grid gap-16 py-24 md:grid-cols-[1fr_2fr]">
          <div>
            <Eyebrow>Our name</Eyebrow>
          </div>
          <div>
            {/* CONFIRM: wording on the meaning of the name */}
            <p className="font-serif text-3xl italic leading-snug tracking-tight md:text-4xl">
              &ldquo;Da&rsquo;at Elohim&rdquo; is Hebrew for the knowledge of God.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              It names what we pursue together: understanding that shapes how we think, how we live and how we lead.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-t border-line/70 bg-sand/60">
        <Container className="py-24">
          <Eyebrow>What we focus on</Eyebrow>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map((f) => (
              <div key={f.title}>
                <h3 className="font-serif text-xl">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{f.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="flex flex-col items-start justify-between gap-6 py-20 md:flex-row md:items-center">
          <h2 className="font-serif text-3xl tracking-tight">Want to get involved?</h2>
          <div className="flex gap-3">
            <ButtonLink href="/join">Join the community</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Get in touch
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
