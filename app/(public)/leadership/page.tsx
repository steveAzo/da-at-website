import type { Metadata } from "next";
import { ButtonLink, Container, PageHeader, revealDelay, SectionTitle } from "@/components/ui";
import { leaders } from "@/lib/content";

export const metadata: Metadata = { title: "Leadership" };

export default function LeadershipPage() {
  return (
    <>
      <PageHeader
        eyebrow="leadership"
        title="The People Who Serve."
        lead="A small team coordinates the community, its programmes and its outreach across Ghana."
      />
      <section className="section section-light">
        <Container>
          <SectionTitle subtitle="our team" title="Leading by Serving" />
          <div style={{ height: 44 }} />
          <div className="people-grid">
            {leaders.map((l, i) => (
              <div key={l.name} style={{ textAlign: "center", ...revealDelay(i, 90) }} data-reveal>
                <div className="person-avatar">
                  {l.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={l.image} alt={l.name} loading="lazy" />
                  ) : (
                    l.initials
                  )}
                </div>
                <h3 className="card-title" style={{ fontSize: 20 }}>{l.name}</h3>
                <p className="card-cat" style={{ marginTop: 8 }}>{l.role}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <section className="section section-dark" style={{ textAlign: "center" }}>
        <Container>
          <div data-reveal>
            <h2 className="section-title" style={{ color: "#fff" }}>Leadership is learned by doing.</h2>
            <p className="lead" style={{ margin: "20px auto 30px" }}>
              Our training programme prepares members to lead with integrity in their families, workplaces and communities.
            </p>
            <ButtonLink href="/programmes#leadership" variant="outline-light">Explore the programme</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
