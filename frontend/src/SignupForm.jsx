import React, { useState } from "react";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [why, setWhy] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("submitting");
    setMessage("");
    try {
      const res = await axios.post(`${API}/signup`, {
        name: name.trim() || null,
        email: email.trim(),
        why: why.trim() || null,
      });
      setStatus("success");
      setMessage(
        `You're in${res.data?.name ? `, ${res.data.name}` : ""}. We just added one more monkey to the field.`
      );
      setName("");
      setEmail("");
      setWhy("");
    } catch (err) {
      setStatus("error");
      const detail =
        err?.response?.data?.detail?.[0]?.msg ||
        err?.response?.data?.detail ||
        "Something broke on our end. Try again in a moment.";
      setMessage(typeof detail === "string" ? detail : "Invalid input.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4"
      data-testid="signup-form"
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="eyebrow block mb-2">First Name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Imo"
            className="w-full bg-transparent border-2 border-current px-4 py-3 font-body text-lg outline-none focus:bg-[hsl(var(--primary))] focus:text-[hsl(var(--primary-foreground))] focus:border-[hsl(var(--primary))]"
            data-testid="signup-name-input"
          />
        </label>
        <label className="block">
          <span className="eyebrow block mb-2">Email *</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@thenewfield.org"
            className="w-full bg-transparent border-2 border-current px-4 py-3 font-body text-lg outline-none focus:bg-[hsl(var(--primary))] focus:text-[hsl(var(--primary-foreground))] focus:border-[hsl(var(--primary))]"
            data-testid="signup-email-input"
          />
        </label>
      </div>

      <label className="block">
        <span className="eyebrow block mb-2">Why are you joining? (optional)</span>
        <textarea
          value={why}
          onChange={(e) => setWhy(e.target.value)}
          rows={3}
          placeholder="I want to be the hundredth monkey because…"
          className="w-full bg-transparent border-2 border-current px-4 py-3 font-body text-lg outline-none resize-none focus:bg-[hsl(var(--primary))] focus:text-[hsl(var(--primary-foreground))] focus:border-[hsl(var(--primary))]"
          data-testid="signup-why-input"
        />
      </label>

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
