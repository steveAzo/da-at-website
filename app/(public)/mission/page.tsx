import type { Metadata } from "next";
import { ButtonLink, Container, PageHeader, Photo, revealDelay, SectionTitle } from "@/components/ui";
import { focusAreas } from "@/lib/content";

export const metadata: Metadata = { title: "Our Mission" };

export default function MissionPage() {
  return (
    <>
      <PageHeader
        eyebrow="our mission"
        title="To Know God and Make Him Known."
        lead="We exist to help people grow in faith and understanding, and to equip them to lead lives of meaningful service."
      />
      <section className="section section-light">
        <Container>
          <div className="split">
            <div data-reveal>
              <Photo src="/images/thinking-man.jpg" alt="A member deep in thought" aspect="4 / 5" />
            </div>
            <div className="split-content" data-reveal style={revealDelay(1, 140)}>
              <SectionTitle subtitle="what we believe" title="Conviction and Curiosity Belong Together" />
              <p>
                Faith is not the end of thinking. It is the beginning of a deeper kind of learning. We create room
                for thoughtful questions, honest conversation and the kind of scholarship that serves others.
              </p>
              <p>
                Our mission is formed by four commitments: spirituality, academics, leadership and social development.
              </p>
              <ButtonLink href="/about">Learn who we are</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
      <section className="section section-sand">
        <Container>
          <SectionTitle center subtitle="our commitments" title="What We Pursue" />
          <div style={{ height: 44 }} />
          <div className="card-grid card-grid-4">
            {focusAreas.map((f, i) => (
              <div className="cause-card" key={f.title} data-reveal style={revealDelay(i, 100)}>
                <span className="card-cat">0{i + 1}</span>
                <h3 className="card-title" style={{ marginTop: 12 }}>{f.title}</h3>
                <p style={{ marginTop: 12, fontSize: 15 }}>{f.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
