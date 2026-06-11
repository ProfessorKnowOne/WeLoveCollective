import React from "react";
import Field from "./components/signup/Field";
import { useSignup } from "./components/signup/useSignup";

export default function SignupForm() {
  const { form, status, message, setField, handleSubmit } = useSignup();

  return (
    <form onSubmit={handleSubmit} className="grid gap-4" data-testid="signup-form">
      <div className="grid sm:grid-cols-2 gap-4">
        <Field
          label="First Name"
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
