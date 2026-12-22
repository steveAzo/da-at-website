import type { Metadata } from "next";
import { ButtonLink, Container, PageHeader, SectionTitle , ImagePlaceholder} from "@/components/ui";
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
            <div>
              <ImagePlaceholder label="Mission image placeholder" aspect="4 / 5" />
              <div className="split-image-caption" style={{ position: "static", maxWidth: "100%" }}>Rooted in Faith, Open to Questions</div>
            </div>
            <div className="split-content">
              <SectionTitle subtitle="what we believe" title="Conviction and Curiosity Belong Together" />
              <p>
                Faith is not the end of thinking — it is the beginning of a deeper kind of learning. We create room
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
              <div className="cause-card" key={f.title}>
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
