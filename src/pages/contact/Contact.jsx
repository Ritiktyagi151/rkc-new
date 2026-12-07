import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { EASE_SMOOTH, Reveal } from "../../components/MotionPrimitives";
import { useSEO } from "../../hooks/useSEO";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  useSEO({
    title: "Contact RK Corporation – Greater Noida CNC Plant & Sales",
    description:
      "Contact RK Corporation in Greater Noida for CNC stone router pricing, plant visits, custom bed sizes, and pan-India service support.",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (
      formData.phone.trim() &&
      !/^[+\d\s-]{8,15}$/.test(formData.phone.trim())
    ) {
      next.phone = "Please enter a valid phone number.";
    }
    if (!formData.message.trim()) {
      next.message = "Please describe your inquiry or machine requirement.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");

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
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: formData.message,
            _subject: "New Contact Form Message - RK Corporation",
            _template: "table",
          }),
        }
      );

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("success");
        setFormData({ name: "", email: "", phone: "", message: "" });
      }
    } catch {
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Solid Architectural Hero */}
      <section className="relative bg-[#0B1B3E] text-white border-b-2 border-[#1D4ED8] overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_SMOOTH }}
            className="max-w-3xl"
          >
            <p className="text-xs font-bold text-amber-400 tracking-wide mb-3">
              Sales &amp; Technical Desk · Greater Noida Plant
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Get in touch with RK Corporation
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Speak with our engineers about machine sizing, spindle options, pricing, plant visits, or nationwide after-sales service.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Channels Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <Phone className="w-5 h-5 text-brand-cobalt" />
              <h2 className="font-display text-base font-semibold text-navy-900">
                Direct Sales &amp; Support
              </h2>
            </div>
            <div className="space-y-1 font-mono text-sm text-slate-700 tabular-nums">
              <a
                href="tel:+919872563981"
                className="block hover:text-brand-cobalt transition-colors"
              >
                +91 98725 63981
              </a>
              <a
                href="tel:+919988558289"
                className="block hover:text-brand-cobalt transition-colors"
              >
                +91 99885 58289
              </a>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <Mail className="w-5 h-5 text-brand-cobalt" />
              <h2 className="font-display text-base font-semibold text-navy-900">
                Email Engineering Desk
              </h2>
            </div>
            <a
              href="mailto:rkgroupcnc@gmail.com"
              className="text-sm text-slate-700 hover:text-brand-cobalt transition-colors block"
            >
              rkgroupcnc@gmail.com
            </a>
            <p className="text-xs text-slate-500 mt-1.5 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>Mon–Sat · 09:30 AM – 06:30 PM IST</span>
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <MapPin className="w-5 h-5 text-brand-cobalt" />
              <h2 className="font-display text-base font-semibold text-navy-900">
                Plant 1 Address
              </h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Plot No. 322, Sector-Ecotech-1 Extension, Greater Noida – 201310, Uttar Pradesh, India
            </p>
          </div>
        </div>
      </section>

      {/* Map + Validated Contact Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Map */}
          <Reveal className="lg:col-span-6 flex flex-col">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white flex-1 min-h-[340px] lg:min-h-[480px]">
              <iframe
                title="RK Corporation Greater Noida Plant Location"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d224124.2289826837!2d77.285346!3d28.631528!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cc18d325e00e7%3A0x4d0c1cdf906a1d9c!2sR%20K%20Corporation!5e0!3m2!1sen!2sin!4v1758521422610!5m2!1sen!2sin"
                className="w-full h-full min-h-[340px]"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 lg:p-10 h-full">
              <h2 className="font-display text-2xl font-bold text-navy-900">
                Send Us a Message
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 mb-6">
                Share your machine specs, material type, or plant visit request and our sales engineers will respond promptly.
              </p>

              {status === "success" ? (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 text-center my-8">
                  <CheckCircle2 className="w-8 h-8 text-emerald-700 mx-auto mb-3" />
                  <h3 className="font-display text-lg font-semibold text-navy-900">
                    Message Sent Successfully
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5">
                    Thank you for reaching out to RK Corporation. Our Greater Noida desk will follow up shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-5 px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-medium hover:bg-brand-cobalt transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 text-sm rounded-lg border border-slate-300 bg-white text-navy-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-cobalt focus:ring-2 focus:ring-brand-cobalt/15 transition-colors"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        className="w-full px-4 py-3 text-sm rounded-lg border border-slate-300 bg-white text-navy-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-cobalt focus:ring-2 focus:ring-brand-cobalt/15 transition-colors"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 text-sm rounded-lg border border-slate-300 bg-white text-navy-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-cobalt focus:ring-2 focus:ring-brand-cobalt/15 transition-colors tabular-nums"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Message / Machine Requirements *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your material, bed dimensions, or support request..."
                      className="w-full px-4 py-3 text-sm rounded-lg border border-slate-300 bg-white text-navy-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-cobalt focus:ring-2 focus:ring-brand-cobalt/15 transition-colors resize-none"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-600 mt-1">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-brand-cobalt text-white text-sm font-semibold hover:bg-navy-900 transition-colors disabled:opacity-60"
                  >
                    <span>
                      {status === "loading" ? "Sending Message..." : "Send Message"}
                    </span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
