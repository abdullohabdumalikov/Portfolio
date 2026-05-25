"use client";

import { useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(
      `Full name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    );

    setSent(true);
    window.open(
      `mailto:a376666680@gmail.com?subject=${subject}&body=${body}`,
      "_self",
    );
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <h3>CONTACT US</h3>
      <label>
        <span>Full name</span>
        <input name="name" type="text" placeholder="FULL NAME" required />
      </label>
      <label>
        <span>Email</span>
        <input name="email" type="email" placeholder="E-MAIL" required />
      </label>
      <label>
        <span>Message</span>
        <textarea name="message" placeholder="MESSAGE" required />
      </label>
      <button type="submit">CONTACT US</button>
      {sent ? <p>Email draft opened.</p> : null}
    </form>
  );
}
