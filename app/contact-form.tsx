"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { AlertCircle, Check } from "lucide-react";
import { contactSchema, type ContactPayload } from "./contact-schema";
import { useSite } from "./lib/site-settings";
import { EASE } from "./lib/motion";

type Status = "idle" | "sending" | "success" | "error";

const emptyForm: ContactPayload = { name: "", email: "", phone: "", message: "" };

export function ContactForm() {
  const { t } = useSite();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [lastSent, setLastSent] = useState<ContactPayload>(emptyForm);
  const { register, handleSubmit, reset } = useForm<ContactPayload>({
    defaultValues: emptyForm,
  });

  const sending = status === "sending";

  async function onSubmit(values: ContactPayload) {
    const parsed = contactSchema.safeParse(values);

    if (!parsed.success) {
      setError(t.contact.form.invalid);
      setStatus("error");
      return;
    }

    setLastSent(parsed.data);
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        setStatus("success");
        reset(emptyForm);
        return;
      }

      console.error("Contact form error:", data);
      setError(t.contact.form.errorMessage);
      setStatus("error");
    } catch (requestError) {
      console.error("Contact form error:", requestError);
      setError(t.contact.form.networkError);
      setStatus("error");
    }
  }

  function sendByEmail() {
    const subject = encodeURIComponent(
      `Portfolio contact from ${lastSent.name || "website"}`
    );
    const body = encodeURIComponent(
      `Name: ${lastSent.name}\nEmail: ${lastSent.email}\nPhone: ${
        lastSent.phone || "-"
      }\n\nMessage:\n${lastSent.message}`
    );

    window.location.href = `mailto:a376666680@gmail.com?subject=${subject}&body=${body}`;
  }

  let content: React.ReactNode;

  if (status === "success") {
    content = (
      <div className="form-status" role="status">
        <span className="status-icon">
          <Check size={18} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h3>{t.contact.form.successTitle}</h3>
        <p>{t.contact.form.successMessage}</p>
        <button
          className="btn btn-ghost btn-block"
          type="button"
          onClick={() => setStatus("idle")}
        >
          {t.contact.form.again}
        </button>
      </div>
    );
  } else if (status === "error") {
    content = (
      <div className="form-status" role="alert">
        <span className="status-icon status-icon-error">
          <AlertCircle size={18} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h3>{t.contact.form.errorTitle}</h3>
        <p>{error}</p>
        <div className="status-actions">
          <button className="btn btn-sm" type="button" onClick={() => setStatus("idle")}>
            {t.contact.form.retry}
          </button>
          <button className="btn btn-sm btn-ghost" type="button" onClick={sendByEmail}>
            {t.contact.form.fallbackButton}
          </button>
        </div>
      </div>
    );
  } else {
    content = (
      <>
        <h3 className="form-title">{t.contact.form.title}</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="field">
            <label htmlFor="contact-name">{t.contact.form.name}</label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              required
              minLength={2}
              placeholder={t.contact.form.namePlaceholder}
              disabled={sending}
              {...register("name")}
            />
          </div>

          <div className="field">
            <label htmlFor="contact-email">{t.contact.form.email}</label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              required
              placeholder={t.contact.form.emailPlaceholder}
              disabled={sending}
              {...register("email")}
            />
          </div>

          <div className="field">
            <label htmlFor="contact-phone">
              {t.contact.form.phone}
              <span className="field-note">{t.contact.form.optional}</span>
            </label>
            <input
              id="contact-phone"
              type="tel"
              autoComplete="tel"
              placeholder={t.contact.form.phonePlaceholder}
              disabled={sending}
              {...register("phone")}
            />
          </div>

          <div className="field">
            <label htmlFor="contact-message">{t.contact.form.message}</label>
            <textarea
              id="contact-message"
              rows={4}
              required
              minLength={10}
              maxLength={1200}
              placeholder={t.contact.form.messagePlaceholder}
              disabled={sending}
              {...register("message")}
            />
          </div>

          <motion.button
            className="btn btn-block"
            type="submit"
            disabled={sending}
            aria-busy={sending}
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.15, ease: EASE }}
          >
            {sending ? t.contact.form.sending : t.contact.form.submit}
          </motion.button>
        </form>
      </>
    );
  }

  return (
    <div className="form-card">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={status}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: EASE }}
        >
          {content}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
