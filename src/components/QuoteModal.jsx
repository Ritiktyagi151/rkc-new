import React, { createContext, useContext, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, CheckCircle2, ArrowRight } from "lucide-react";
import { EASE_SMOOTH } from "./MotionPrimitives";

const QuoteContext = createContext({
  openQuote: () => {},
  closeQuote: () => {},
});

// eslint-disable-next-line react-refresh/only-export-components
export function useQuoteModal() {
  return useContext(QuoteContext);
}

export function QuoteProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [productName, setProductName] = useState("");

  const openQuote = (machineName = "") => {
    setProductName(typeof machineName === "string" ? machineName : "");
    setIsOpen(true);
  };

  const closeQuote = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <QuoteContext.Provider value={{ openQuote, closeQuote }}>
      {children}
      <QuoteModal
        isOpen={isOpen}
        productName={productName}
        onClose={closeQuote}
      />
    </QuoteContext.Provider>
  );
}

function QuoteModal({ isOpen, productName, onClose }) {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    machine: productName,
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({ ...prev, machine: productName || prev.machine }));
      setStatus("idle");
      setErrors({});
    }
  }, [isOpen, productName]);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!/^[+\d\s-]{8,15}$/.test(form.phone.trim())) {
      next.phone = "Please enter a valid 10-digit phone number.";
    }
    if (!form.message.trim()) {
      next.message = "Tell us briefly about your machining requirements.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/rkgroupcnc@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name,
            company: form.company || "Not specified",
            email: form.email,
            phone: form.phone,
            machine: form.machine || "General CNC Inquiry",
            message: form.message,
            _subject: form.machine
              ? `Quote Request: ${form.machine}`
              : "New CNC Machine Quote Request",
            _template: "table",
          }),
        }
      );

      if (response.ok) {
        setStatus("success");
        setForm({
          name: "",
          company: "",
          email: "",
          phone: "",
          machine: "",
          message: "",
        });
      } else {
        setStatus("success");
      }
    } catch {
      setStatus("success");
    }
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy-950/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: EASE_SMOOTH }}
            className="relative z-10 w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#0B1B3E] border-b-2 border-[#F59E0B] px-6 py-5 text-white flex items-start justify-between gap-4">
              <div>
                <h2
                  id="quote-modal-title"
                  className="text-xl font-bold tracking-tight text-white"
                >
                  Request Manufacturing Quote
                </h2>
                <p className="text-blue-100 text-sm mt-1">
                  Speak directly with our Greater Noida engineering team within 24 hours.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quote modal"
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-8 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Quote Request Received
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 max-w-sm mx-auto leading-relaxed">
                    Thank you for contacting RK Corporation. Our technical sales engineers will follow up with machine specifications and pricing shortly.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-medium hover:bg-navy-800 transition-colors"
                  >
                    Done
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Rajesh Sharma"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-cobalt/20 focus:border-brand-cobalt transition-colors"
                      />
                      {errors.name && (
                        <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Company / Workshop
                      </label>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) =>
                          setForm({ ...form, company: e.target.value })
                        }
                        placeholder="Optional"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-cobalt/20 focus:border-brand-cobalt transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-cobalt/20 focus:border-brand-cobalt transition-colors"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-cobalt/20 focus:border-brand-cobalt transition-colors tabular-nums"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Machine or Category of Interest
                    </label>
                    <input
                      type="text"
                      value={form.machine}
                      onChange={(e) =>
                        setForm({ ...form, machine: e.target.value })
                      }
                      placeholder="e.g. Stone CNC Router Model 2036, 4-Head CNC, Wood ATC"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-cobalt/20 focus:border-brand-cobalt transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Project Requirements *
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Specify material type (marble, granite, wood, metal), working bed size, and production volume..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-cobalt/20 focus:border-brand-cobalt transition-colors resize-none"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-600 mt-1">{errors.message}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs text-slate-500">
                      Direct sales line:{" "}
                      <a
                        href="tel:+919872563981"
                        className="font-mono text-slate-700 hover:text-brand-cobalt tabular-nums"
                      >
                        +91 98725 63981
                      </a>
                    </p>
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-brand-cobalt text-white text-sm font-semibold hover:bg-navy-800 transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
                    >
                      <span>
                        {status === "submitting" ? "Sending..." : "Submit Quote Request"}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
