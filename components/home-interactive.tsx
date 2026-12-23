"use client";

import Link from "next/link";
import { useState } from "react";
import { faqs, testimonials } from "@/lib/content";
import { Photo, revealDelay } from "./ui";

export function Hero() {
  return (
    <section className="m-hero" aria-label="Introduction">
      <div className="m-hero-bg" aria-hidden="true">
        <div className="m-hero-glow m-hero-glow-a" />
        <div className="m-hero-glow m-hero-glow-b" />
        <svg className="m-hero-art" viewBox="0 0 1440 620" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <radialGradient id="heroSun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#e5b059" stopOpacity=".5" />
              <stop offset="55%" stopColor="#e5b059" stopOpacity=".16" />
              <stop offset="100%" stopColor="#e5b059" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="heroArc" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e5b059" stopOpacity=".55" />
              <stop offset="100%" stopColor="#0e3053" stopOpacity=".1" />
            </linearGradient>
            <linearGradient id="heroFade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fff" stopOpacity=".9" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <pattern id="heroDots" width="26" height="26" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="#0e3053" fillOpacity=".14" />
            </pattern>
            <mask id="heroDotsMask">
              <rect x="0" y="0" width="900" height="620" fill="url(#heroFade)" />
            </mask>
          </defs>

          <rect x="0" y="0" width="900" height="620" fill="url(#heroDots)" mask="url(#heroDotsMask)" />

          <circle className="m-hero-sun" cx="1180" cy="150" r="250" fill="url(#heroSun)" />

          <g className="m-hero-rays" stroke="#e5b059" strokeOpacity=".32" strokeWidth="1.6" strokeLinecap="round">
            {Array.from({ length: 18 }, (_, i) => (
              <line key={i} x1="300" y1="0" x2="900" y2="0" transform={`translate(1180 150) rotate(${i * 20})`} />
            ))}
          </g>

          <g className="m-hero-rings" stroke="url(#heroArc)" strokeWidth="1.5">
            {[90, 142, 194, 246, 298, 350, 402].map((r) => (
              <circle key={r} cx="1180" cy="150" r={r} />
            ))}
          </g>

          <g stroke="#0e3053" strokeOpacity=".08" strokeWidth="1.5" strokeLinecap="round">
            <path d="M0 520 C 240 470, 480 560, 720 515 S 1200 465, 1440 520" />
            <path d="M0 560 C 260 510, 500 600, 760 552 S 1220 505, 1440 560" />
            <path d="M0 600 C 280 552, 520 640, 800 590 S 1240 545, 1440 600" />
          </g>
        </svg>
        <span className="m-hero-spark m-hero-spark-1" />
        <span className="m-hero-spark m-hero-spark-2" />
        <span className="m-hero-spark m-hero-spark-3" />
        <span className="m-hero-spark m-hero-spark-4" />
      </div>

      <div className="wrap">
        <div className="m-hero-copy">
          <h1 className="m-hero-title">
            Growing in <span>Faith</span>, Knowledge and Leadership.
          </h1>
          <p className="m-hero-text">
            Da&apos;at Elohim is a community for thoughtful conversation, spiritual growth and practical leadership.
          </p>
          <div className="m-hero-actions">
            <Link href="/join" className="btn">Join the community</Link>
            <Link href="/about" className="btn btn-outline">Learn more</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function VideoCta() {
  return (
    <section className="m-media-band">
      <div className="wrap m-media-band-inner">
        <div className="m-media-band-copy" data-reveal>
          <h2 className="section-title">A place to belong, learn and grow.</h2>
          <p className="lead" style={{ marginTop: 18 }}>
            From weekly discussions to leadership cohorts, Da&apos;at Elohim brings people together around faith, knowledge and service.
          </p>
          <Link href="/about" className="btn" style={{ marginTop: 10 }}>Discover our story</Link>
        </div>
        <div className="m-media-band-media" data-reveal style={revealDelay(1, 140)}>
          <Photo src="/images/study-cafe.jpg" alt="A member studying with a laptop in a cafe" aspect="16 / 10" />
        </div>
      </div>
    </section>
  );
}

export function AudioSection() {
  return null;
}

export function Testimonials() {
  return (
    <section className="section section-light">
      <div className="wrap">
        <div className="m-section-head" data-reveal>
          <div>
            <h2 className="section-title">Real stories from our community.</h2>
          </div>
          <p className="lead" style={{ maxWidth: 420 }}>
            Hear how members are growing in faith, confidence and purpose through Da&apos;at Elohim.
          </p>
        </div>

        <div className="m-testimonial-grid">
          {testimonials.map((t, i) => (
            <article className="m-testimonial-card" key={t.name} data-reveal style={revealDelay(i, 110)}>
              <p className="m-testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="m-testimonial-author">
                <div className="m-avatar m-avatar-lg" aria-hidden="true">
                  {t.name.split(/\s+/).map((p) => p[0]).slice(0, 2).join("")}
                </div>
                <div>
                  <h4 className="m-testimonial-name">{t.name}</h4>
                  <p className="m-testimonial-role">{t.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [open, setOpen] = useState<number>(0);
  return (
    <section className="section section-sand">
      <div className="wrap m-faq-grid">
        <div className="m-faq-aside" data-reveal>
          <h2 className="section-title">Everything you need to know before you join.</h2>
          <p className="lead" style={{ marginTop: 20 }}>
            A few common questions about Da&apos;at Elohim, our programmes and how to get involved.
          </p>
          <div className="m-faq-contact">
            <div className="m-faq-figure" aria-hidden="true">
              <svg className="m-faq-art" viewBox="0 0 480 360" fill="none">
                <defs>
                  <radialGradient id="faqGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#e5b059" stopOpacity=".55" />
                    <stop offset="100%" stopColor="#e5b059" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="faqArc" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#e5b059" stopOpacity=".85" />
                    <stop offset="100%" stopColor="#0e3053" stopOpacity=".18" />
                  </linearGradient>
                </defs>
                <circle cx="240" cy="180" r="160" fill="url(#faqGlow)" />
                {[70, 100, 130, 160].map((r) => (
                  <circle key={r} cx="240" cy="180" r={r} stroke="url(#faqArc)" strokeWidth="1.5" />
                ))}
                <g stroke="#0e3053" strokeOpacity=".1" strokeWidth="1.4" strokeLinecap="round">
                  <path d="M0 300 C 80 275, 160 320, 240 298 S 400 275, 480 300" />
                  <path d="M0 328 C 90 304, 170 348, 250 326 S 410 305, 480 328" />
                </g>
                <text x="240" y="232" textAnchor="middle" fontSize="168" fontWeight="700" fill="#0e3053" fontFamily="var(--font-kumbh), sans-serif">?</text>
                <path d="M372 96l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" fill="#e5b059" />
                <path d="M120 242l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill="#e5b059" opacity=".85" />
              </svg>
            </div>
            <div className="m-faq-contact-card">
              <h3>Still have questions?</h3>
              <p>Reach out and we&apos;ll be happy to help.</p>
              <Link href="/contact" className="btn btn-sm">Contact us</Link>
            </div>
          </div>
        </div>

        <div className="m-faq-list">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div className={`m-faq-item ${isOpen ? "open" : ""}`} key={faq.q} data-reveal style={revealDelay(i, 60)}>
                <button
                  type="button"
                  className="m-faq-q"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span>{faq.q}</span>
                  <span className="m-faq-icon" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && <p className="m-faq-a">{faq.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
