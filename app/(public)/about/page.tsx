import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, ButtonLink, Container, PageHeader, Photo, revealDelay, SectionTitle } from "@/components/ui";
import { focusAreas, stats, story } from "@/lib/content";

export const metadata: Metadata = { title: "Who We Are" };

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="who we are"
        title="A Conversation That Became a Community."
        lead="Da'at Elohim brings people together to grow in faith, knowledge and leadership, and to serve the communities they belong to."
      />

      <section className="section section-light">
        <Container>
          <div className="split">
            <div data-reveal>
              <Photo src="/images/students-campus.jpg" alt="Students celebrating together on campus" aspect="4 / 5" />
            </div>
            <div className="split-content" data-reveal style={revealDelay(1, 140)}>
              <SectionTitle subtitle="our story" title="How It All Began" />
              {story.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <ButtonLink href="/join">Become a member</ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <section className="section section-sand" id="focus">
        <Container>
          <SectionTitle center subtitle="what we focus on" title="Four Areas of Growth" />
          <div style={{ height: 50 }} />
          <div className="card-grid card-grid-4">
            {focusAreas.map((f, i) => (
              <div key={f.title} data-reveal style={{ borderTop: "1px solid var(--line)", paddingTop: 24, ...revealDelay(i, 100) }}>
                <span className="card-cat">0{i + 1}</span>
                <h3 className="card-title" style={{ fontSize: 22, marginTop: 10 }}>{f.title}</h3>
                <p style={{ marginTop: 12, fontSize: 15 }}>{f.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-light">
        <Container>
          <div className="stat-grid">
            {stats.map((s, i) => (
              <div className="stat-item" key={s.label} data-reveal style={revealDelay(i, 110)}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-dark" style={{ textAlign: "center" }}>
        <Container>
          <div data-reveal>
            <SectionTitle subtitle="our name" title={<>&ldquo;Da&apos;at Elohim&rdquo; &mdash; the knowledge of God.</>} light center />
            <p className="lead" style={{ margin: "24px auto 32px" }}>
              It names what we pursue together: understanding that shapes how we think, how we live and how we lead.
            </p>
            <Link href="/programmes" className="btn btn-simple" style={{ color: "#fff" }}>
              Explore our programmes <Arrow />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
