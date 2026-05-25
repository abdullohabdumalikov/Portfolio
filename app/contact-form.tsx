"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const formEl = event.currentTarget;
    const data = new FormData(formEl);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");

    setFormData({ name, email, message });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        setStatus("success");
        formEl.reset();
      } else {
        setErrorMessage(resData.error || "Xabar yuborishda muammo yuz berdi.");
        setStatus("error");
      }
    } catch (error: any) {
      setErrorMessage(error.message || "Tizimga ulanishda xatolik yuz berdi.");
      setStatus("error");
    }
  }

  function handleMailtoFallback() {
    const subject = encodeURIComponent(`Portfolio contact from ${formData.name}`);
    const body = encodeURIComponent(
      `Full name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.open(
      `mailto:a376666680@gmail.com?subject=${subject}&body=${body}`,
      "_self"
    );
  }

  return (
    <div className="contact-form-container" style={{ position: "relative", minHeight: "380px" }}>
      <AnimatePresence mode="wait">
        {status === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -15 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="contact-status-card success-card"
          >
            <div className="success-icon-wrapper">
              <svg viewBox="0 0 52 52" className="checkmark">
                <circle cx="26" cy="26" r="25" fill="none" className="checkmark-circle" />
                <path fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" className="checkmark-check" />
              </svg>
            </div>
            <h3>YUBORILDI!</h3>
            <p>Xabaringiz Telegram orqali muvaffaqiyatli yuborildi. Tez orada javob beraman!</p>
            <button className="reset-button" onClick={() => setStatus("idle")}>
              YANA YUBORISH
            </button>
          </motion.div>
        )}

        {status === "error" && (
          <motion.div
            key="error"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -15 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="contact-status-card error-card"
          >
            <div className="error-icon-wrapper">
              <svg viewBox="0 0 52 52" className="error-cross">
                <circle cx="26" cy="26" r="25" fill="none" className="error-circle" />
                <path fill="none" d="M16 16l20 20M36 16L16 36" className="error-line" />
              </svg>
            </div>
            <h3>XATOLIK YUZ BERDI</h3>
            <p className="error-desc">{errorMessage}</p>
            <p className="fallback-note">Lekin xavotirlanmang! Quyidagi tugmani bosib, xabarni bevosita E-mail orqali jo'natishingiz mumkin:</p>
            <div className="error-actions">
              <button className="fallback-button" onClick={handleMailtoFallback}>
                EMAIL ORQALI JO'NATISH
              </button>
              <button className="retry-button" onClick={() => setStatus("idle")}>
                QAYTADAN URINISH
              </button>
            </div>
          </motion.div>
        )}

        {(status === "idle" || status === "sending") && (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <h3>CONTACT US</h3>
            <label>
              <span>Full name</span>
              <input
                name="name"
                type="text"
                placeholder="FULL NAME"
                required
                disabled={status === "sending"}
                defaultValue={formData.name}
              />
            </label>
            <label>
              <span>Email</span>
              <input
                name="email"
                type="email"
                placeholder="E-MAIL"
                required
                disabled={status === "sending"}
                defaultValue={formData.email}
              />
            </label>
            <label>
              <span>Message</span>
              <textarea
                name="message"
                placeholder="MESSAGE"
                required
                disabled={status === "sending"}
                defaultValue={formData.message}
              />
            </label>
            <button type="submit" disabled={status === "sending"}>
              {status === "sending" ? (
                <span className="spinner-loader">
                  <span className="dot"></span>
                  <span className="dot"></span>
                  <span className="dot"></span>
                </span>
              ) : (
                "CONTACT US"
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
