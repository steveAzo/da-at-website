"use client";

import { useState, type FormEvent } from "react";

const amounts = ["GH₵ 20", "GH₵ 50", "GH₵ 100", "Other"];

export function DonationForm() {
  const [amount, setAmount] = useState(amounts[1]);
  const [done, setDone] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setDone(true);
  }

  if (done) {
    return (
      <div style={{ textAlign: "center", padding: "30px 0" }}>
        <h3 style={{ fontSize: 26 }}>Thank you.</h3>
        <p style={{ marginTop: 14 }}>
          We have recorded your interest in giving {amount}. A member of the team will be in touch with the details.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <label className="form-label">Choose an amount</label>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 26 }}>
        {amounts.map((a) => (
          <button
            type="button"
            key={a}
            className={`tag-option ${amount === a ? "tag-active" : ""}`}
            onClick={() => setAmount(a)}
          >
            {a}
          </button>
        ))}
      </div>
      <div className="form-row">
        <label className="form-label" htmlFor="donor-name">Your name</label>
        <input className="form-input" id="donor-name" name="name" required placeholder="Full name" />
      </div>
      <div className="form-row">
        <label className="form-label" htmlFor="donor-email">Email address</label>
        <input className="form-input" id="donor-email" name="email" type="email" required placeholder="you@example.com" />
      </div>
      <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Continue to give</button>
    </form>
  );
}
