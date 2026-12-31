"use client";
import { useState, type FormEvent } from "react";
import { Arrow } from "./ui";
import { services } from "@/lib/studio";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      setStatus("success");
    } catch { setStatus("error"); }
  }
  return <form id="inquiry-form" tabIndex={-1} className="contact-form flex flex-col" onSubmit={submit}>
    <div className="form-pair">
      <label>Your name<input name="name" autoComplete="name" placeholder="Alex Morgan" required maxLength={120} /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" placeholder="alex@company.com" required maxLength={254} /></label>
    </div>
    <label>What can we help with?
      <select name="service" defaultValue="" required>
        <option value="" disabled>Select a service</option>
        {services.map((service) => <option key={service.name}>{service.name}</option>)}
        <option>Something else</option>
      </select>
    </label>
    <label>Project details<textarea name="message" placeholder="Tell us about your project..." rows={4} required maxLength={5000} /></label>
    <button className="submit-button" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send inquiry"} <Arrow /></button>
    <div className="form-status" role="status" aria-live="polite">
      {status === "success" && "Thank you. Your inquiry has been received."}
      {status === "error" && "Your inquiry could not be sent. Please try again."}
    </div>
  </form>;
}
