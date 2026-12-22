"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signIn, type AuthState } from "./actions";

export function LoginForm({ next, message }: { next: string; message?: string }) {
  const [state, action, pending] = useActionState<AuthState, FormData>(signIn, { error: null });

  return (
    <form action={action} className="form-card" style={{ maxWidth: 560, margin: "0 auto" }}>
      <h2 className="section-title-sm" style={{ marginBottom: 8 }}>Welcome back</h2>
      <p style={{ marginBottom: 28 }}>Sign in to access your Da&apos;at Elohim dashboard.</p>

      {message && <p className="form-notice">{message}</p>}
      {state.error && <p className="form-error" role="alert">{state.error}</p>}

      <input type="hidden" name="next" value={next} />

      <div className="form-row">
        <label className="form-label" htmlFor="email">Email address</label>
        <input className="form-input" id="email" name="email" type="email" autoComplete="email" required />
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="password">Password</label>
        <input className="form-input" id="password" name="password" type="password" autoComplete="current-password" required />
      </div>

      <button type="submit" className="btn" disabled={pending} style={{ width: "100%" }}>
        {pending ? "Signing in..." : "Sign in"}
      </button>

      <p style={{ marginTop: 22, fontSize: 15, textAlign: "center" }}>
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-gold" style={{ fontWeight: 700 }}>Create one</Link>
      </p>
    </form>
  );
}
