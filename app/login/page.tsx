import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

// Reads searchParams at request time, so it cannot be prerendered with Cache Components.
export const instant = false;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; message?: string; error?: string }>;
}) {
  const sp = await searchParams;
  const next = sp.next && sp.next.startsWith("/") ? sp.next : "/portal";
  const message = sp.message || sp.error;

  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-header">
          <div className="wrap">
            <span className="subtitle">Member Portal</span>
            <h1>Sign in</h1>
            <p className="lead">Access your personal Da&apos;at Elohim dashboard.</p>
          </div>
        </section>
        <section className="section section-light">
          <div className="wrap">
            <LoginForm next={next} message={message} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
