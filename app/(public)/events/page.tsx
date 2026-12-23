import type { Metadata } from "next";
import { ButtonLink, Container, PageHeader, revealDelay, SectionTitle } from "@/components/ui";
import { events } from "@/lib/content";

export const metadata: Metadata = { title: "Events" };

export default function EventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="calendar"
        title="Our Events."
        lead="Gatherings, discussions and service days. There is always a place for you in the life of the community."
      />
      <section className="section section-light">
        <Container>
          <SectionTitle subtitle="upcoming" title="What's Coming Up" />
          <div style={{ height: 44 }} />
          <div className="card-grid card-grid-2">
            {events.map((e, i) => (
              <article className="card" key={e.title} data-reveal style={revealDelay(i, 110)}>
                <div className="card-image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={e.image} alt={e.title} loading="lazy" />
                </div>
                <div className="card-body" style={{ display: "flex", gap: 22, alignItems: "flex-start" }}>
                  <div className="event-date" style={{ minWidth: 66, paddingRight: 18 }}>
                    <div className="day">{e.day}</div>
                    <div className="month">{e.month}</div>
                  </div>
                  <div>
                    <h3 className="card-title" style={{ fontSize: 21 }}>{e.title}</h3>
                    <p className="card-meta">{e.time} · {e.place}</p>
                    <p style={{ marginTop: 12, fontSize: 15 }}>{e.body}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="section section-dark" style={{ textAlign: "center" }}>
        <Container>
          <div data-reveal>
            <h2 className="section-title" style={{ color: "#fff" }}>Never miss a gathering.</h2>
            <p className="lead" style={{ margin: "20px auto 30px" }}>
              Join the community to hear first about new engagements and how to take part.
            </p>
            <ButtonLink href="/join" variant="gold">Join the community</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
