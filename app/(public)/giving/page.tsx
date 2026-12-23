import type { Metadata } from "next";
import { DonationForm } from "@/components/donation-form";
import { Container, PageHeader, revealDelay, SectionTitle } from "@/components/ui";
import { causes } from "@/lib/content";

export const metadata: Metadata = { title: "Giving" };

export default function GivingPage() {
  return (
    <>
      <PageHeader
        eyebrow="donation"
        title="Give to the Work."
        lead="Every contribution keeps our discussions open, our training accessible and our service possible."
      />
      <section className="section section-light">
        <Container>
          <SectionTitle subtitle="donation causes" title="Where Your Gift Goes" />
          <div style={{ height: 44 }} />
          <div className="card-grid">
            {causes.map((c, i) => (
              <article className="cause-card" key={c.title} data-reveal style={revealDelay(i, 110)}>
                <div className="card-image" style={{ marginBottom: 22 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.image} alt={c.title} loading="lazy" />
                </div>
                <h3 className="card-title" style={{ fontSize: 21 }}>{c.title}</h3>
                <p style={{ fontSize: 15, marginTop: 12 }}>{c.body}</p>
                <div className="progress-track">
                  <div className="progress-bar" style={{ width: c.raised }} />
                </div>
                <p className="card-meta">{c.raised} of {c.goal}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="section section-sand">
        <Container>
          <div className="split" style={{ alignItems: "start" }}>
            <div data-reveal>
              <SectionTitle subtitle="give now" title="Support the Community" />
              <p style={{ marginTop: 24 }}>
                Give towards a cause that matters to you. If you would rather speak with someone first, reach us
                through the contact page. We are happy to help.
              </p>
            </div>
            <div className="form-card">
              <DonationForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
