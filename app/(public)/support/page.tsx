import type { Metadata } from "next";
import Link from "next/link";
import { SupportGrid } from "@/components/support";
import { Container, Eyebrow, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Support" };

const fund = [
  { title: "Leadership training", body: "Materials, facilitators and sessions for each new cohort." },
  { title: "Gatherings", body: "Venues, logistics and hospitality for engagements and events." },
  { title: "Resources", body: "Recording, preserving and sharing what our community learns." },
];

export default function SupportPage() {
  return (
    <>
      <PageHeader
        eyebrow="Support"
        title="Help us grow the next generation of leaders."
        lead="Da’at Elohim is built by volunteers and sustained by people who believe in its mission. There are many ways to stand with us."
      />

      <section>
        <Container className="py-20 md:py-28">
          <SupportGrid />
        </Container>
      </section>

      <section className="border-t border-line/70 bg-sand/50">
        <Container className="grid gap-16 py-20 md:grid-cols-[1fr_2fr] md:py-28">
          <div className="reveal">
            <Eyebrow>Where support goes</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight md:text-4xl">
              What your support makes possible.
            </h2>
          </div>
          <div className="grid gap-10 sm:grid-cols-3">
            {fund.map((f) => (
              <div key={f.title} className="reveal border-t border-line pt-6">
                <h3 className="font-serif text-xl">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{f.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="px-4 pb-4 pt-16 sm:px-6 sm:pb-6 md:pt-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink text-paper">
          <div className="float-slow absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#3b5fa8]/40 blur-3xl" />
          <Container className="relative flex flex-col items-start gap-8 py-16 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="font-serif text-3xl leading-tight tracking-tight md:text-4xl">Online giving is coming soon.</h2>
              <p className="mt-4 leading-relaxed text-paper/70">
                Until then, get in touch and we will share how you can give or partner with us.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-12 shrink-0 items-center rounded-full bg-paper px-7 text-[15px] font-medium text-ink transition-colors hover:bg-gold-soft"
            >
              Get in touch
            </Link>
          </Container>
        </div>
      </section>
    </>
  );
}
