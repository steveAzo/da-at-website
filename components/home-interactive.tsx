"use client";

import Link from "next/link";
import { useState } from "react";
import { faqs, heroSlides, stats, testimonials } from "@/lib/content";
import { ImagePlaceholder } from "./ui";

export function Hero() {
  const [active, setActive] = useState(0);
  const slide = heroSlides[active];

  return (
    <section className="m-hero" aria-label="Introduction">
      <div className="wrap m-hero-grid">
        <div className="m-hero-copy">
          <p className="m-eyebrow">{slide.sub}</p>
          <h1 className="m-hero-title">
            Growing in <span>Faith</span>, Knowledge and Leadership.
          </h1>
          <p className="m-hero-text">
            Da&apos;at Elohim is a community for thoughtful conversation, spiritual growth and practical leadership &mdash; together, week after week.
          </p>
          <div className="m-hero-actions">
            <Link href="/join" className="btn">Join the community</Link>
            <Link href="/about" className="btn btn-outline">Learn more</Link>
          </div>

          <div className="m-hero-trust">
            <div className="m-avatar-row" aria-hidden="true">
              <span className="m-avatar">D</span>
              <span className="m-avatar">E</span>
              <span className="m-avatar">A</span>
              <span className="m-avatar">+</span>
            </div>
            <p>Trusted by a growing community across Ghana</p>
          </div>
        </div>

        <div className="m-hero-media">
          <ImagePlaceholder label="Hero image placeholder" aspect="4 / 5" className="m-hero-placeholder" />
          <div className="m-hero-float">
            <p className="m-hero-float-value">{stats[1].value}</p>
            <p className="m-hero-float-label">{stats[1].label}</p>
          </div>
        </div>
      </div>

      <div className="wrap m-hero-stats">
        {stats.map((s) => (
          <div className="m-stat" key={s.label}>
            <p className="m-stat-value">{s.value}</p>
            <p className="m-stat-label">{s.label}</p>
          </div>
        ))}
        <div className="m-hero-dots" aria-label="Hero slides">
          {heroSlides.map((item, i) => (
            <button
              key={item.title}
              type="button"
              className={`hero-dot ${i === active ? "active" : ""}`}
              aria-label={`Show slide ${i + 1}`}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function VideoCta() {
  return (
    <section className="m-media-band">
      <div className="wrap m-media-band-inner">
        <div className="m-media-band-copy">
          <p className="m-eyebrow">Our community</p>
          <h2 className="section-title">A place to belong, learn and grow.</h2>
          <p className="lead" style={{ marginTop: 18 }}>
            From weekly discussions to leadership cohorts, Da&apos;at Elohim brings people together around faith, knowledge and service.
          </p>
          <Link href="/about" className="btn" style={{ marginTop: 10 }}>Discover our story</Link>
        </div>
        <div className="m-media-band-media">
          <ImagePlaceholder label="Video / feature image placeholder" aspect="16 / 10" />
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
        <div className="m-section-head">
          <div>
            <p className="m-eyebrow">Testimonials</p>
            <h2 className="section-title">Real stories from our community.</h2>
          </div>
          <p className="lead" style={{ maxWidth: 420 }}>
            Hear how members are growing in faith, confidence and purpose through Da&apos;at Elohim.
          </p>
        </div>

        <div className="m-testimonial-grid">
          {testimonials.map((t) => (
            <article className="m-testimonial-card" key={t.name}>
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
        <div className="m-faq-aside">
          <p className="m-eyebrow">FAQs</p>
          <h2 className="section-title">Everything you need to know before you join.</h2>
          <p className="lead" style={{ marginTop: 20 }}>
            A few common questions about Da&apos;at Elohim, our programmes and how to get involved.
          </p>
          <div className="m-faq-contact">
            <ImagePlaceholder label="Contact image placeholder" aspect="4 / 3" />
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
              <div className={`m-faq-item ${isOpen ? "open" : ""}`} key={faq.q}>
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
