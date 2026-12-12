"use client";

import type { FormEvent } from "react";
import { company } from "@/lib/content";

// No backend: opens the visitor's email app with the message filled in.
export default function ContactForm() {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\nReply to: ${data.get("email")}`);
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>Name<input name="name" required autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <label>What do you need?<textarea name="message" rows={5} required /></label>
      <button className="btn" type="submit">Open email to send</button>
    </form>
  );
}
