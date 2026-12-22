"use client";

import { useActionState } from "react";
import { updateProfile, type ActionState } from "../actions";
import type { Profile } from "@/lib/auth";

export function ProfileForm({ profile }: { profile: Profile }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(updateProfile, {
    error: null,
    success: null,
  });

  return (
    <form action={action} className="portal-form">
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      {state.success && <p className="form-notice">{state.success}</p>}

      <div className="portal-form-grid">
        <div className="form-row">
          <label className="form-label" htmlFor="full_name">Full name</label>
          <input className="form-input" id="full_name" name="full_name" type="text" defaultValue={profile.fullName} required />
        </div>
        <div className="form-row">
          <label className="form-label" htmlFor="email_display">Email address</label>
          <input className="form-input" id="email_display" type="email" value={profile.email} disabled />
          <p className="form-hint">Email is managed through your sign-in account.</p>
        </div>
        <div className="form-row">
          <label className="form-label" htmlFor="phone">Phone number</label>
          <input className="form-input" id="phone" name="phone" type="tel" defaultValue={profile.phone} />
        </div>
        <div className="form-row">
          <label className="form-label" htmlFor="location">Location</label>
          <input className="form-input" id="location" name="location" type="text" defaultValue={profile.location} placeholder="City, Country" />
        </div>
      </div>

      <button type="submit" className="btn" disabled={pending}>
        {pending ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}
