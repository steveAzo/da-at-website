import type { Metadata } from "next";
import { ButtonLink, Container, Eyebrow, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Programmes" };

const leadershipDetails = [
  { label: "Format", value: "Cohort-based" },
  { label: "Duration", value: "About one month" },
  { label: "Applications", value: "Opened for each new cohort" },
];

export default function ProgrammesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Programmes"
        title="Ways to learn, grow and lead."
        lead="From open weekly discussions to structured leadership training, there is a place for every member."
      />

      <section id="leadership" className="scroll-mt-20">
        <Container className="grid gap-16 py-24 md:grid-cols-[1fr_2fr]">
          <div>
            <Eyebrow>Flagship programme</Eyebrow>
          </div>
          <div>
            <h2 className="font-serif text-3xl tracking-tight md:text-4xl">Leadership Training Programme</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              An intensive, cohort-based programme that equips participants to lead with conviction and integrity.
              Each cohort learns together over about a month, building skills and relationships that last well beyond it.
            </p>
            <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line/70 bg-line/70 sm:grid-cols-3">
              {leadershipDetails.map((d) => (
                <div key={d.label} className="bg-paper p-6">
                  <dt className="text-xs uppercase tracking-[0.14em] text-muted">{d.label}</dt>
                  <dd className="mt-2 font-serif text-lg">{d.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 rounded-2xl bg-gold-soft/60 p-6">
              <p className="font-medium">Applications for the next cohort will open here.</p>
              <p className="mt-1 text-ink-soft">Register as a member to be notified when they do.</p>
              <ButtonLink href="/join" size="sm" className="mt-5">
                Register interest
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <section id="discussions" className="scroll-mt-20 border-t border-line/70">
        <Container className="grid gap-16 py-24 md:grid-cols-[1fr_2fr]">
          <div>
            <Eyebrow>Every week</Eyebrow>
          </div>
          <div>
            <h2 className="font-serif text-3xl tracking-tight md:text-4xl">Weekly discussions</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              The heart of Da&rsquo;at Elohim. Each week, members gather to discuss religious, academic, social and
              developmental questions, guided by thoughtful contributors and open to the whole community.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {["Faith", "Scholarship", "Society", "Personal development"].map((t) => (
                <li key={t} className="rounded-full border border-line px-4 py-1.5 text-sm text-ink-soft">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-t border-line/70 bg-sand/60">
        <Container className="grid gap-16 py-24 md:grid-cols-[1fr_2fr]">
          <div>
            <Eyebrow>Coming soon</Eyebrow>
          </div>
          <div>
            <h2 className="font-serif text-3xl tracking-tight md:text-4xl">A library of past sessions</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              We are building a home for recorded discussions, publications and training materials, so the knowledge
              shared in our community is preserved for every member.
            </p>
            <ButtonLink href="/sessions" variant="secondary" className="mt-8">
              See this year&rsquo;s sessions
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
