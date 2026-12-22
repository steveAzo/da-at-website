import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "dark" | "gold" | "outline" | "outline-light" | "simple";

const variants: Record<Variant, string> = {
  primary: "btn",
  dark: "btn btn-dark",
  gold: "btn btn-gold",
  outline: "btn btn-outline",
  "outline-light": "btn btn-outline-light",
  simple: "btn btn-simple",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${variants[variant]} ${extra}`.trim();
}

export function ButtonLink({
  variant = "primary",
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link className={buttonClass(variant, className)} {...props}>
      {children}
    </Link>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`wrap ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false, dark = false }: { children: ReactNode; light?: boolean; dark?: boolean }) {
  return (
    <span className={`subtitle ${light ? "subtitle-light" : ""} ${dark ? "subtitle-dark" : ""}`}>
      {children}
    </span>
  );
}

export function SectionTitle({
  subtitle,
  title,
  center = false,
  light = false,
  size = "default",
}: {
  subtitle?: string;
  title: ReactNode;
  center?: boolean;
  light?: boolean;
  size?: "default" | "sm" | "lg";
}) {
  return (
    <div className={center ? "title-center" : ""}>
      {subtitle && <Eyebrow light={light}>{subtitle}</Eyebrow>}
      <h2 className={`section-title ${size === "sm" ? "section-title-sm" : ""} ${size === "lg" ? "section-title-lg" : ""}`}>
        {title}
      </h2>
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <section className="page-header">
      <Container>
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </Container>
    </section>
  );
}

export function Arrow() {
  return <span className="arrow" aria-hidden="true">→</span>;
}

export function Socials({ light = false }: { light?: boolean }) {
  const links = [
    { label: "f", href: "https://facebook.com", name: "Facebook" },
    { label: "in", href: "https://instagram.com", name: "Instagram" },
    { label: "X", href: "https://x.com", name: "X" },
    { label: "▶", href: "https://youtube.com", name: "YouTube" },
  ];
  return (
    <div className="footer-socials">
      {links.map((s) => (
        <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}>
          {s.label}
        </a>
      ))}
    </div>
  );
}

export function ImagePlaceholder({
  label = "Image placeholder",
  className = "",
  aspect = "4 / 3",
}: {
  label?: string;
  className?: string;
  aspect?: string;
}) {
  return (
    <div className={`img-placeholder ${className}`.trim()} style={{ aspectRatio: aspect }} role="img" aria-label={label}>
      <div className="img-placeholder-inner">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="8.5" cy="9" r="1.3" />
          <path d="M21 16l-5.2-5.2a1 1 0 00-1.42 0L5 20" />
        </svg>
        <span>{label}</span>
      </div>
    </div>
  );
}
