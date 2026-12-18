import Link from "next/link";
import { Arrow, ButtonLink, Container, SectionTitle } from "@/components/ui";
import { AudioSection, Hero, Testimonials, VideoCta } from "@/components/home-interactive";
import { events, offerings, posts, site } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      {/* 1 — Hero slider */}
      <Hero />

      {/* 2 — Short white spacer, as on the reference */}
      <div style={{ height: 50, background: "#fff" }} />

      {/* 3 — Faith & learning split */}
      <section className="section-light bible-bg">
        <Container>
          <div className="split">
            <div className="split-image" style={{ backgroundImage: "url('/images/faith.jpg')" }}>
              <div className="split-image-caption">Praying and Learning His Holy Word</div>
            </div>
            <div className="split-content">
              <SectionTitle subtitle="our community" title="Faith and Learning Are Inseparable" />
              <p className="lead">
                {site.description}
              </p>
              <p>
                Our weekly conversations bring religious, academic, social and developmental questions into the open,
                guided by thoughtful contributors and shared with the whole community.
              </p>
              <ButtonLink href="/about">About Us</ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* 4 — White spacer */}
      <div style={{ height: 50, background: "#fff" }} />

      {/* 5 — What we do / services */}
      <section className="section section-sand" style={{ backgroundImage: "url('/images/stroke-2.png')", backgroundPosition: "center", backgroundSize: "cover" }}>
        <Container>
          <SectionTitle
            center
            subtitle="about us"
            title="Every Generation Discovers Its Place in the Mission"
          />
          <div style={{ height: 42 }} />
          <div className="card-grid">
            {offerings.map((o) => (
              <Link href={o.href} key={o.title} className="card">
                <div className="card-image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={o.image} alt={o.title} />
                  <div className="mask" />
                </div>
                <div className="card-body">
                  <h3 className="card-title">{o.title}</h3>
                  <p style={{ marginTop: 12, fontSize: 15 }}>{o.body}</p>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ height: 50 }} />
          <div style={{ textAlign: "center" }}>
            <ButtonLink href="/programmes" variant="simple">
              more services <Arrow />
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* 6 — Video */}
      <VideoCta />

      {/* 7 — Events */}
      <section className="section section-light">
        <Container>
          <div className="events-head">
            <div>
              <SectionTitle subtitle="calendar" title="Our Gatherings" />
            </div>
            <p style={{ maxWidth: 420 }}>
              From weekly discussions to leadership cohorts and service days, there is always a way to take part.
              Everyone is welcome.
            </p>
            <div style={{ justifySelf: "end" }}>
              <ButtonLink href="/events" variant="simple">
                View More <Arrow />
              </ButtonLink>
            </div>
          </div>
          <div style={{ height: 60 }} />
          <div className="events-layout">
            <div className="church-figure" role="img" aria-label="Community illustration" />
            <div>
              {events.slice(0, 3).map((e) => (
                <div className="event-row" key={e.title}>
                  <div className="event-date">
                    <div className="day">{e.day}</div>
                    <div className="month">{e.month}</div>
                  </div>
                  <div className="event-info">
                    <h4>{e.title}</h4>
                    <p>{e.time} · {e.place}</p>
                  </div>
                  <Link href="/events" className="btn btn-simple" aria-label={`View ${e.title}`}>
                    <Arrow />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 8 — Worship / audio */}
      <AudioSection />

      {/* 9 — Testimonials */}
      <Testimonials />

      {/* 10 — Join call to action */}
      <section className="section section-dark" style={{ textAlign: "center" }}>
        <Container>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <h2 className="section-title section-title-lg" style={{ color: "#fff" }}>
              Find Out How, Where and When We Gather. We Hope to See You Soon!
            </h2>
            <div style={{ height: 36 }} />
            <ButtonLink href="/join" variant="outline-light" className="btn-lg">
              Join group
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* 11 — Journal */}
      <section className="section section-sand" style={{ backgroundImage: "url('/images/bird.png')", backgroundRepeat: "no-repeat", backgroundPosition: "left 8% center", backgroundSize: "10% auto" }}>
        <Container>
          <SectionTitle center subtitle="from our journal" title="Life in the Community" />
          <div style={{ height: 42 }} />
          <div className="card-grid card-grid-4">
            {posts.slice(0, 4).map((p) => (
              <Link href={`/journal/${p.slug}`} key={p.slug} className="card">
                <div className="card-image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.title} />
                  <div className="mask" />
                </div>
                <div className="card-body">
                  <span className="card-cat">{p.category}</span>
                  <h3 className="card-title">{p.title}</h3>
                  <div className="card-meta">
                    <span>{p.date}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ height: 50, textAlign: "center" }}>
            <ButtonLink href="/journal" variant="simple">
              view all articles <Arrow />
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
