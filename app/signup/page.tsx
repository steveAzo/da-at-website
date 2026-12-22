import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SignupForm } from "./signup-form";

export const metadata: Metadata = { title: "Create account" };

export default function SignupPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-header">
          <div className="wrap">
            <span className="subtitle">Member Portal</span>
            <h1>Create your account</h1>
            <p className="lead">Become a registered member of Da&apos;at Elohim.</p>
          </div>
        </section>
        <section className="section section-light">
          <div className="wrap">
            <SignupForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
