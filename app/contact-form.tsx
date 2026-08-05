"use client";

import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { contactSchema, type ContactPayload } from "./contact-schema";
import { spring, ease } from "./lib/animaster";
import { useSite } from "./lib/site-settings";

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Tizimga ulanishda xatolik yuz berdi.";
}

export function ContactForm() {
  const { t } = useSite();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState<ContactPayload>({ name: "", email: "", message: "" });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactPayload>({
    defaultValues: formData,
  });

  async function onSubmit(values: ContactPayload) {
    const parsed = contactSchema.safeParse(values);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || "Formani tekshirib qayta urinib ko'ring.";
      setErrorMessage(firstError);
      toast.error(firstError);
      setStatus("error");
      return;
    }

    setStatus("sending");
    setFormData(parsed.data);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        setStatus("success");
        toast.success("Xabar muvaffaqiyatli yuborildi.");
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.7 },
          colors: ["#72dbe8", "#efadff", "#ffffff"],
        });
        reset({ name: "", email: "", message: "" });
      } else {
        setErrorMessage(resData.error || "Xabar yuborishda muammo yuz berdi.");
        toast.error(resData.error || "Xabar yuborishda muammo yuz berdi.");
        setStatus("error");
      }
    } catch (error: unknown) {
      const message = getErrorMessage(error);
      setErrorMessage(message);
      toast.error(message);
      setStatus("error");
    }
  }

  function handleMailtoFallback() {
    const subject = encodeURIComponent(`Portfolio contact from ${formData.name}`);
    const body = encodeURIComponent(
      `Full name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.open(`mailto:a376666680@gmail.com?subject=${subject}&body=${body}`, "_self");
  }

  return (
    <div className="contact-form-container" style={{ position: "relative", minHeight: "380px" }}>
      <AnimatePresence mode="wait">
        {status === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9, y: 20, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.95, y: -15 }}
            transition={{ duration: 0.5, ease: ease.smooth }}
            className="contact-status-card success-card"
          >
            <motion.div
              className="success-icon-wrapper"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ ...spring.bouncy, delay: 0.2 }}
            >
              <svg viewBox="0 0 52 52" className="checkmark">
                <circle cx="26" cy="26" r="25" fill="none" className="checkmark-circle" />
                <path fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" className="checkmark-check" />
              </svg>
            </motion.div>
            <h3>{t.contact.form.successTitle}</h3>
            <p>{t.contact.form.successMessage}</p>
            <motion.button
              className="reset-button"
              onClick={() => setStatus("idle")}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={spring.snappy}
            >
              {t.contact.form.successButton}
            </motion.button>
          </motion.div>
        )}

        {status === "error" && (
          <motion.div
            key="error"
            initial={{ opacity: 0, scale: 0.9, y: 20, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.95, y: -15 }}
            transition={{ duration: 0.5, ease: ease.smooth }}
            className="contact-status-card error-card"
          >
            <motion.div
              className="error-icon-wrapper"
              initial={{ scale: 0, rotate: 180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ ...spring.bouncy, delay: 0.2 }}
            >
              <svg viewBox="0 0 52 52" className="error-cross">
                <circle cx="26" cy="26" r="25" fill="none" className="error-circle" />
                <path fill="none" d="M16 16l20 20M36 16L16 36" className="error-line" />
              </svg>
            </motion.div>
            <h3>{t.contact.form.errorTitle}</h3>
            <p className="error-desc">{errorMessage}</p>
            <p className="fallback-note">{t.contact.form.fallbackNote}</p>
            <div className="error-actions">
              <motion.button
                className="fallback-button"
                onClick={handleMailtoFallback}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                {t.contact.form.fallbackButton}
              </motion.button>
              <motion.button
                className="retry-button"
                onClick={() => setStatus("idle")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {t.contact.form.retryButton}
              </motion.button>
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
            onSubmit={handleSubmit(onSubmit)}
          >
            <h3>{t.contact.form.title}</h3>
            <motion.label
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <span>{t.contact.form.fullName}</span>
              <motion.input
                type="text"
                placeholder={t.contact.form.placeholderName}
                required
                disabled={status === "sending"}
                {...register("name")}
                whileFocus={{ borderColor: "#efadff", boxShadow: "0 2px 0 #efadff" }}
              />
              <AnimatePresence>
                {errors.name && (
                  <motion.em
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                  >
                    {errors.name.message}
                  </motion.em>
                )}
              </AnimatePresence>
            </motion.label>
            <motion.label
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <span>{t.contact.form.email}</span>
              <motion.input
                type="email"
                placeholder={t.contact.form.placeholderEmail}
                required
                disabled={status === "sending"}
                {...register("email")}
                whileFocus={{ borderColor: "#efadff", boxShadow: "0 2px 0 #efadff" }}
              />
              <AnimatePresence>
                {errors.email && (
                  <motion.em
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                  >
                    {errors.email.message}
                  </motion.em>
                )}
              </AnimatePresence>
            </motion.label>
            <motion.label
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <span>{t.contact.form.message}</span>
              <motion.textarea
                placeholder={t.contact.form.placeholderMessage}
                required
                disabled={status === "sending"}
                {...register("message")}
                whileFocus={{ borderColor: "#efadff", boxShadow: "0 2px 0 #efadff" }}
              />
              <AnimatePresence>
                {errors.message && (
                  <motion.em
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                  >
                    {errors.message.message}
                  </motion.em>
                )}
              </AnimatePresence>
            </motion.label>
            <motion.button
              type="submit"
              disabled={status === "sending"}
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={spring.snappy}
            >
              {status === "sending" ? (
                <motion.span
                  className="spinner-loader"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <span className="dot"></span>
                  <span className="dot"></span>
                  <span className="dot"></span>
                </motion.span>
              ) : (
                t.contact.form.submit
              )}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
