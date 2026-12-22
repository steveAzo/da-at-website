"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signUp, type AuthState } from "./actions";

export function SignupForm() {
  const [state, action, pending] = useActionState<AuthState, FormData>(signUp, { error: null });

  return (
    <form action={action} className="form-card" style={{ maxWidth: 640, margin: "0 auto" }}>
      <h2 className="section-title-sm" style={{ marginBottom: 8 }}>Create your account</h2>
      <p style={{ marginBottom: 28 }}>Join the Da&apos;at Elohim community and access your personal dashboard.</p>

      {state.error && <p className="form-error" role="alert">{state.error}</p>}

      <div className="form-row">
        <label className="form-label" htmlFor="full_name">Full name</label>
        <input className="form-input" id="full_name" name="full_name" type="text" autoComplete="name" required />
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="email">Email address</label>
        <input className="form-input" id="email" name="email" type="email" autoComplete="email" required />
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="phone">Phone number</label>
        <input className="form-input" id="phone" name="phone" type="tel" autoComplete="tel" placeholder="e.g. +233..." />
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="location">Location</label>
        <input className="form-input" id="location" name="location" type="text" placeholder="City, Country" />
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="password">Password</label>
        <input className="form-input" id="password" name="password" type="password" autoComplete="new-password" minLength={8} required />
        <p className="form-hint">At least 8 characters.</p>
      </div>

      <button type="submit" className="btn" disabled={pending} style={{ width: "100%" }}>
        {pending ? "Creating account..." : "Create account"}
      </button>

      <p style={{ marginTop: 22, fontSize: 15, textAlign: "center" }}>
        Already have an account?{" "}
        <Link href="/login" className="text-gold" style={{ fontWeight: 700 }}>Sign in</Link>
      </p>
    </form>
  );
}
