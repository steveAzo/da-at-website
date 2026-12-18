import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="section section-dark" style={{ minHeight: "80vh", display: "flex", alignItems: "center" }}>
      <div className="wrap" style={{ textAlign: "center" }}>
        <span className="subtitle subtitle-light">404</span>
        <h1 style={{ color: "#fff", fontSize: "clamp(48px, 8vw, 110px)", margin: "10px 0 20px" }}>
          Page not found
        </h1>
        <p className="lead" style={{ margin: "0 auto 32px" }}>
          This page has moved or never existed. Let&apos;s get you back to the conversation.
        </p>
        <ButtonLink href="/" variant="gold">
          Back to home
        </ButtonLink>
      </div>
    </section>
  );
}
