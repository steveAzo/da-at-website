"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { heroSlides, testimonials, worship } from "@/lib/content";

export function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setActive((a) => (a + 1) % heroSlides.length), 6500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="hero" aria-label="Introduction">
      {heroSlides.map((slide, i) => (
        <div
          key={slide.image}
          className={`hero-slide ${i === active ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      ))}
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-sub">{heroSlides[active].sub}</p>
        <h1 className="hero-title">{heroSlides[active].title}</h1>
        <p className="hero-text">
          A community in Ghana growing through conversation, training and service — together, week after week.
        </p>
        <div className="hero-buttons">
          <Link href="/about" className="btn btn-outline-light">
            Read More
          </Link>
          <Link href="/join" className="btn btn-gold">
            Join the community
          </Link>
        </div>
      </div>
      <div className="hero-dots">
        {heroSlides.map((slide, i) => (
          <button
            key={slide.image}
            type="button"
            className={`hero-dot ${i === active ? "active" : ""}`}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </section>
  );
}

export function VideoCta() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <section className="video-cta section-light" style={{ padding: 0 }}>
        <button type="button" className="play-btn" onClick={() => setOpen(true)} aria-label="Play video">
          PLAY
        </button>
      </section>
      <div
        className={`video-modal ${open ? "open" : ""}`}
        role="dialog"
        aria-label="Video"
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      >
        {open && (
          <iframe
            src="https://www.youtube.com/embed/ckbsVvGl5x4?autoplay=1"
            title="Our community in motion"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
    </>
  );
}

export function AudioSection() {
  return (
    <section className="section-sm" style={{ background: "var(--night)" }}>
      <div className="wrap">
        <div className="audio-wrap">
          <div className="audio-cover" style={{ backgroundImage: `url(${worship.cover})` }} />
          <div className="audio-info">
            <p className="audio-label">{worship.label}</p>
            <h3 className="audio-title">{worship.title}</h3>
            <p className="audio-desc">{worship.description}</p>
            <audio className="audio-player" controls preload="none" src={worship.audio} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const [active, setActive] = useState(0);
  const item = testimonials[active];

  useEffect(() => {
    const id = window.setInterval(() => setActive((a) => (a + 1) % testimonials.length), 8000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="section-dark testimonials-layout">
      <div className="testimonials-image" role="img" aria-label="Community members" />
      <div className="testimonials-content">
        <span className="subtitle subtitle-light">Testimonials</span>
        <h2 className="section-title">Members About Us</h2>
        <p className="testimonial-quote">“{item.quote}”</p>
        <div className="testimonial-author">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.avatar} alt={item.name} />
          <div>
            <h4>{item.name}</h4>
            <span>{item.role}</span>
          </div>
        </div>
        <div className="testimonial-dots">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              className={`testimonial-dot ${i === active ? "active" : ""}`}
              aria-label={`Testimonial ${i + 1}`}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
