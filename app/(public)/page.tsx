import Link from "next/link";
import { Arrow, ButtonLink, Photo, revealDelay } from "@/components/ui";
import { FaqSection, Hero, Testimonials, VideoCta } from "@/components/home-interactive";
import { focusAreas, offerings, posts, site } from "@/lib/content";

const steps = [
  {
    num: "01",
    title: "Join the community",
    body: "Sign up and become part of Da'at Elohim. It only takes a moment to get started.",
    image: "/images/community-friends.jpg",
    alt: "Members greeting one another warmly outdoors",
  },
  {
    num: "02",
    title: "Connect and learn",
    body: "Take part in weekly discussions, programmes and conversations that challenge and inspire you.",
    image: "/images/friends-laughing.jpg",
    alt: "Friends sharing a laugh at a community gathering",
  },
  {
    num: "03",
    title: "Grow with purpose",
    body: "Build your faith, knowledge and leadership through guided learning and real community.",
    image: "/images/leadership-notes.jpg",
    alt: "A notebook and coffee during a leadership study session",
  },
  {
    num: "04",
    title: "Serve and lead",
    body: "Put what you learn into action through service, leadership and impact in your community.",
    image: "/images/students-campus.jpg",
    alt: "Students celebrating a win together on campus",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* About */}
      <section className="section section-light">
        <div className="wrap m-about-grid">
          <div className="m-about-media" data-reveal>
            <h2 className="section-title">A community committed to growth that matters.</h2>
            <p className="lead" style={{ marginTop: 22 }}>
              {site.description} We bring religious, academic, social and developmental questions into the open, guided by thoughtful contributors and shared with the whole community.
            </p>
            <ButtonLink href="/about" style={{ marginTop: 10 }}>More about us</ButtonLink>

            <div className="m-about-info">
              <div className="m-about-info-item">
                <span className="m-about-info-label">Location</span>
                <span className="m-about-info-value">{site.location}</span>
              </div>
              <div className="m-about-info-item">
                <span className="m-about-info-label">Email</span>
                <a className="m-about-info-value" href={`mailto:${site.email}`}>{site.email}</a>
              </div>
              <div className="m-about-info-item">
                <span className="m-about-info-label">Phone</span>
                <a className="m-about-info-value" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
              </div>
            </div>
          </div>

          <div className="m-about-visual" data-reveal style={revealDelay(1, 140)}>
            <Photo src="/images/young-friends.jpg" alt="Young friends sharing a conversation" aspect="4 / 5" />
          </div>
        </div>
      </section>

      {/* Services / focus areas */}
      <section className="section section-sand">
        <div className="wrap">
          <div className="m-section-head m-section-head-row" data-reveal>
            <div>
              <h2 className="section-title">Programmes and spaces for every kind of growth.</h2>
            </div>
            <p className="lead" style={{ maxWidth: 420 }}>
              From weekly discussions to leadership training, there is a place for you here.
            </p>
          </div>

          <div className="m-services-grid">
            {offerings.map((o, i) => (
              <Link href={o.href} key={o.title} className="m-service-card" data-reveal style={revealDelay(i, 100)}>
                <span className="m-service-num">0{i + 1}.</span>
                <h3 className="m-service-title">{o.title}</h3>
                <p className="m-service-body">{o.body}</p>
                <span className="m-service-link">Learn more <Arrow /></span>
              </Link>
            ))}
            {focusAreas.slice(0, 3).map((f, i) => (
              <div key={f.title} className="m-service-card" data-reveal style={revealDelay(i + 3, 100)}>
                <span className="m-service-num">0{i + 4}.</span>
                <h3 className="m-service-title">{f.title}</h3>
                <p className="m-service-body">{f.body}</p>
                <span className="m-service-link">Core focus</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="m-cta-band">
        <div className="wrap m-cta-band-inner" data-reveal>
          <div>
            <h2 className="section-title" style={{ color: "#fff" }}>Ready to take the next step in your growth?</h2>
            <p className="lead" style={{ color: "rgba(255,255,255,.72)", marginTop: 18, maxWidth: 620 }}>
              Join a community that is serious about faith, learning, leadership and service.
            </p>
          </div>
          <div className="m-cta-actions">
            <Link href="/join" className="btn btn-gold">Join the community</Link>
            <Link href="/programmes" className="btn btn-outline-light">Explore programmes</Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section-light">
        <div className="wrap">
          <div className="m-section-head center" data-reveal>
            <h2 className="section-title">Your path to growth, made simple.</h2>
            <p className="lead" style={{ margin: "20px auto 0" }}>
              Becoming part of Da&apos;at Elohim is easy. Here&apos;s how to get started.
            </p>
          </div>

          <div className="m-steps-grid">
            {steps.map((step, i) => (
              <div className="m-step" key={step.num} data-reveal style={revealDelay(i, 110)}>
                <Photo src={step.image} alt={step.alt} aspect="4 / 3" className="m-step-media" />
                <div className="m-step-body">
                  <span className="m-step-num">({step.num})</span>
                  <h3 className="m-step-title">{step.title}</h3>
                  <p className="m-step-text">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <VideoCta />

      <Testimonials />

      {/* Journal / blog */}
      <section className="section section-sand">
        <div className="wrap">
          <div className="m-section-head m-section-head-row" data-reveal>
            <div>
              <h2 className="section-title">Reflections for a life of purpose.</h2>
            </div>
            <ButtonLink href="/journal" variant="simple">More posts <Arrow /></ButtonLink>
          </div>

          <div className="m-blog-grid">
            {posts.slice(0, 3).map((p, i) => (
              <Link href={`/journal/${p.slug}`} key={p.slug} className="m-blog-card" data-reveal style={revealDelay(i, 110)}>
                <Photo src={p.image} alt={p.title} aspect="4 / 3" className="m-blog-media" />
                <div className="m-blog-body">
                  <p className="m-blog-meta">{p.category} &middot; {p.date}</p>
                  <h3 className="m-blog-title">{p.title}</h3>
                  <p className="m-blog-excerpt">{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
