import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { toast } from "sonner";
import { submitContact } from "@/lib/api";

const EMPTY = { name: "", email: "", message: "" };

const inputClass =
  "w-full border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-accent focus:outline-none";

export default function ContactModal({ open, onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(EMPTY);
      setErrors({});
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Please enter your name (2+ characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
    return e;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    setSending(true);
    try {
      await submitContact(form);
      toast.success("Message sent — thank you! I'll get back to you soon.");
      onClose();
    } catch (err) {
      const apiErr =
        err?.response?.data?.errors?.[0]?.message ||
        err?.response?.data?.error ||
        err?.response?.data?.detail ||
        "";

      if (err?.response?.status === 429) {
        toast.error("You've sent several messages already. Please try again a little later.");
      } else if (apiErr) {
        toast.error(apiErr);
      } else {
        toast.error("Something went wrong while sending. Please try again.");
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-overlay/80 p-4 backdrop-blur-sm sm:items-center"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            data-testid="contact-dialog-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Contact form"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md border border-border bg-card p-6 shadow-archive sm:p-7"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-accent">Contact</p>
                <h3 className="mt-1.5 font-serif text-2xl font-bold text-foreground">Get in touch</h3>
              </div>
              <button
                data-testid="contact-modal-close-button"
                onClick={onClose}
                aria-label="Close contact form"
                className="border border-border p-1.5 text-muted-foreground transition-colors hover:border-foreground/60 hover:text-foreground"
              >
                <X size={14} />
              </button>
            </div>

            <form onSubmit={onSubmit} noValidate className="mt-6 flex flex-col gap-4">
              <div>
                <label htmlFor="contact-name" className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  data-testid="contact-form-name-input"
                  type="text"
                  value={form.name}
                  onChange={set("name")}
                  placeholder="Your name"
                  className={`${inputClass} mt-1.5`}
                />
                {errors.name && (
                  <p data-testid="contact-form-error-name" className="mt-1 font-mono text-[11px] text-accent">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  data-testid="contact-form-email-input"
                  type="email"
                  value={form.email}
                  onChange={set("email")}
                  placeholder="you@example.com"
                  className={`${inputClass} mt-1.5`}
                />
                {errors.email && (
                  <p data-testid="contact-form-error-email" className="mt-1 font-mono text-[11px] text-accent">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  data-testid="contact-form-message-input"
                  rows={4}
                  value={form.message}
                  onChange={set("message")}
                  placeholder="What would you like to discuss?"
                  className={`${inputClass} mt-1.5 resize-none`}
                />
                {errors.message && (
                  <p data-testid="contact-form-error-message" className="mt-1 font-mono text-[11px] text-accent">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                data-testid="contact-form-submit-button"
                disabled={sending}
                className="mt-1 border border-accent/60 bg-accent px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111215] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {sending ? "Sending…" : "Send message"}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
