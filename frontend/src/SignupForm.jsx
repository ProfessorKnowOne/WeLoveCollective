import React, { useState } from "react";
import Field from "./components/signup/Field";
import { submitSignup, extractErrorMessage } from "./components/signup/api";

export default function SignupForm() {
  const [form, setForm] = useState({ name: "", email: "", why: "" });
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [message, setMessage] = useState("");

  const setField = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email.trim()) return;
    setStatus("submitting");
    setMessage("");
    try {
      const data = await submitSignup(form);
      setStatus("success");
      setMessage(
        `You're in${data?.name ? `, ${data.name}` : ""}. We just added one more monkey to the field.`
      );
      setForm({ name: "", email: "", why: "" });
    } catch (err) {
      setStatus("error");
      setMessage(extractErrorMessage(err));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4" data-testid="signup-form">
      <div className="grid sm:grid-cols-2 gap-4">
        <Field
          label="First Name"
          type="text"
          value={form.name}
          onChange={setField("name")}
          placeholder="Imo"
          testId="signup-name-input"
        />
        <Field
          label="Email *"
          type="email"
          required
          value={form.email}
          onChange={setField("email")}
          placeholder="you@thenewfield.org"
          testId="signup-email-input"
        />
      </div>

      <Field
        label="Why are you joining? (optional)"
        multiline
        rows={3}
        value={form.why}
        onChange={setField("why")}
        placeholder="I want to be the hundredth monkey because…"
        testId="signup-why-input"
      />

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-brutal"
          data-testid="signup-submit-button"
        >
          {status === "submitting" ? "Sending…" : "Add Me To The Field"}
        </button>
        <p className="text-sm opacity-70 font-body italic">
          No spam. No surveillance. Pass it on.
        </p>
      </div>

      {message && (
        <div
          className={
            "mt-2 border-2 px-4 py-3 font-display uppercase tracking-widest text-sm " +
            (status === "success"
              ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]"
              : "border-[hsl(var(--destructive))] text-[hsl(var(--destructive))]")
          }
          data-testid="signup-feedback"
          role="status"
        >
          {message}
        </div>
      )}
    </form>
  );
}
