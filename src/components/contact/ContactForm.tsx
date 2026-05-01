"use client";

import { useState } from "react";

const initial = { name: "", email: "", company: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
      setForm(initial);
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again.");
    }
  }

  return (
    <form className="contact-content-form w-form" onSubmit={onSubmit}>
      <div className="w-row">
        <div className="w-col w-col-6" style={{ paddingRight: 8 }}>
          <label htmlFor="cf-name" className="w-form-label text-regular">
            Name
          </label>
          <input
            id="cf-name"
            className="w-input"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Jane Smith"
            autoComplete="name"
          />
        </div>
        <div className="w-col w-col-6" style={{ paddingLeft: 8 }}>
          <label htmlFor="cf-email" className="w-form-label text-regular">
            Email
          </label>
          <input
            id="cf-email"
            className="w-input"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="jane@company.com"
            autoComplete="email"
          />
        </div>
      </div>
      <label htmlFor="cf-company" className="w-form-label text-regular">
        Company
      </label>
      <input
        id="cf-company"
        className="w-input"
        type="text"
        value={form.company}
        onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
        placeholder="Acme Inc."
        autoComplete="organization"
      />
      <label htmlFor="cf-message" className="w-form-label text-regular">
        Message
      </label>
      <textarea
        id="cf-message"
        className="w-input"
        required
        rows={6}
        value={form.message}
        onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
        placeholder="Tell us about timelines, stack, and goals…"
      />

      {status === "error" && (
        <p className="text-extra-small" style={{ color: "#ffb4b4", marginTop: 8 }}>
          {errorMessage}
        </p>
      )}
      {status === "success" && (
        <p className="text-extra-small" style={{ marginTop: 8 }}>
          Thanks—we received your message and will reply soon.
        </p>
      )}

      <div className="contact-submit-btn" style={{ position: "relative", marginTop: 16 }}>
        <button type="submit" className="button w-inline-block" disabled={status === "loading"}>
          <div className="button-text-wrap">
            <div className="button-text-switch">
              <div className="button-text first-text">
                {status === "loading" ? "Sending…" : "Send message"}
              </div>
              <div className="button-text second-text">
                {status === "loading" ? "Sending…" : "Send message"}
              </div>
            </div>
          </div>
          <div className="button-bg" />
        </button>
      </div>
    </form>
  );
}
