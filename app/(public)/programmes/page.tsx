import type { Metadata } from "next";
import { ButtonLink, Container, PageHeader, SectionTitle , ImagePlaceholder} from "@/components/ui";

export const metadata: Metadata = { title: "Programmes" };

const details = [
  { label: "Format", value: "Cohort-based" },
  { label: "Duration", value: "About one month" },
  { label: "Applications", value: "Open for each new cohort" },
];

const tags = ["Faith", "Scholarship", "Society", "Personal development"];

export default function ProgrammesPage() {
  return (
    <>
      <PageHeader
        eyebrow="programmes"
        title="Ways to Learn, Grow and Lead."
        lead="From open weekly discussions to structured leadership training, there is a place for every member."
      />

      <section className="section section-light" id="leadership" style={{ scrollMarginTop: 90 }}>
        <Container>
          <div className="split">
            <div>
              <ImagePlaceholder label="Programme image placeholder" aspect="4 / 5" />
              <div className="split-image-caption" style={{ position: "static", maxWidth: "100%" }}>Leadership Training Programme</div>
            </div>
            <div className="split-content">
              <SectionTitle subtitle="flagship programme" title="Leadership Training Programme" />
              <p>
                An intensive, cohort-based programme that equips participants to lead with conviction and integrity.
                Each cohort learns together over about a month, building skills and relationships that last well beyond it.
              </p>
              <div className="stat-grid" style={{ margin: "34px 0" }}>
                {details.map((d) => (
                  <div className="stat-item" key={d.label}>
                    <div className="stat-label">{d.label}</div>
                    <div className="card-title" style={{ fontSize: 18, marginTop: 10 }}>{d.value}</div>
                  </div>
                ))}
              </div>
              <ButtonLink href="/join" variant="simple">
                Register interest →
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <section className="section section-sand" id="discussions" style={{ scrollMarginTop: 90 }}>
        <Container>
          <div className="split">
            <div className="split-content">
              <SectionTitle subtitle="every week" title="Weekly Discussions" />
              <p className="lead">
                The heart of Da'at Elohim. Each week, members gather to discuss religious, academic, social and
                developmental questions, guided by thoughtful contributors and open to the whole community.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 26 }}>
                {tags.map((t) => (
                  <span key={t} className="tag-option">{t}</span>
                ))}
              </div>
            </div>
            <div>
              <ImagePlaceholder label="Programme image placeholder" aspect="4 / 5" />
              <div className="split-image-caption" style={{ position: "static", maxWidth: "100%" }}>A Conversation Worth Having</div>
            </div>
          </div>
        </Container>
      </section>

      <section className="section section-light" id="library" style={{ scrollMarginTop: 90 }}>
        <Container>
          <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
            <SectionTitle center subtitle="coming soon" title="A Library of Past Sessions" />
            <p style={{ marginTop: 24 }}>
              We are building a home for recorded discussions, publications and training materials, so the knowledge
              shared in our community is preserved for every member — and available to anyone who wants to learn.
            </p>
            <div style={{ marginTop: 30 }}>
              <ButtonLink href="/join">Register as a member</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
