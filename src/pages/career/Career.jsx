import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { Reveal, StaggerGrid, StaggerItem, EASE_SMOOTH } from "../../components/MotionPrimitives";
import { useSEO } from "../../hooks/useSEO";

const JOB_OPENINGS = [
  {
    id: 1,
    title: "CNC Machine Operator & Tester",
    department: "Production",
    type: "Full-time",
    location: "Greater Noida, UP",
    experience: "2–5 Years",
    description:
      "Operate, calibrate, and perform pre-dispatch wet-cutting tests on multi-head stone and wood CNC routers at Plant 1.",
  },
  {
    id: 2,
    title: "Mechanical Design Engineer",
    department: "Engineering",
    type: "Full-time",
    location: "Greater Noida, UP",
    experience: "3–6 Years",
    description:
      "Design heavy-duty gantry frames, linear rail assemblies, and automated tool-changer mechanisms using SolidWorks and AutoCAD.",
  },
  {
    id: 3,
    title: "CNC Controls & PLC Specialist",
    department: "R&D",
    type: "Full-time",
    location: "Greater Noida, UP",
    experience: "2–5 Years",
    description:
      "Configure DSP/Syntec motion controllers, VFD spindle drives, and wiring harnesses for 3-axis and 4-axis rotary machines.",
  },
  {
    id: 4,
    title: "Field Commissioning & Support Technician",
    department: "Customer Service",
    type: "Full-time",
    location: "Pan-India Travel",
    experience: "1–4 Years",
    description:
      "Deliver on-site CNC machine installation, operator CAD/CAM training, and preventive maintenance at customer workshops across India.",
  },
  {
    id: 5,
    title: "Industrial B2B Sales Executive",
    department: "Sales",
    type: "Full-time",
    location: "Delhi NCR",
    experience: "2–5 Years",
    description:
      "Consult with stone fabricators, furniture manufacturers, and architectural contractors on selecting optimal CNC production systems.",
  },
  {
    id: 6,
    title: "Production & Assembly Apprentice",
    department: "Production",
    type: "Internship",
    location: "Greater Noida, UP",
    experience: "Fresher / Diploma",
    description:
      "Hands-on apprenticeship learning precision mechanical assembly, spindle mounting, and CNC quality inspection.",
  },
];

const BENEFITS = [
  {
    number: "01.",
    title: "Competitive Compensation",
    description:
      "Structured industrial pay packages with performance appraisals and overtime allowances.",
  },
  {
    number: "02.",
    title: "Hands-On CNC Exposure",
    description:
      "Work directly with multi-head stone gantries, ATC wood routers, fiber lasers, and precision linear motion systems.",
  },
  {
    number: "03.",
    title: "Technical Mentorship",
    description:
      "Learn alongside 15+ senior mechanical and controls engineers building machines shipped nationwide.",
  },
  {
    number: "04.",
    title: "Safe Modern Facility",
    description:
      "Well-equipped industrial plant in Sector-Ecotech-1 Extension with dedicated testing bays and safety protocols.",
  },
];

const DEPARTMENTS = [
  "All",
  "Production",
  "Engineering",
  "R&D",
  "Sales",
  "Customer Service",
];

export default function Careers() {
  const [activeDept, setActiveDept] = useState("All");
  const [selectedJob, setSelectedJob] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    resumeName: "",
    coverLetter: "",
  });
  const [errors, setErrors] = useState({});

  useSEO({
    title: "Careers at RK Corporation – CNC Engineering Jobs Greater Noida",
    description:
      "Explore open CNC operator, mechanical design, controls engineering, and sales roles at RK Corporation in Greater Noida, Uttar Pradesh.",
  });

  const filteredJobs =
    activeDept === "All"
      ? JOB_OPENINGS
      : JOB_OPENINGS.filter((job) => job.department === activeDept);

  const openModal = (job) => {
    setSelectedJob(job);
    setSubmitted(false);
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!formData.name.trim()) next.name = "Full name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!formData.phone.trim()) next.phone = "Phone number is required.";
    if (!formData.resumeName) next.resume = "Please attach your resume.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      resumeName: "",
      coverLetter: "",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Band */}
      <section className="relative bg-[#0B1B3E] text-white border-b-2 border-[#1D4ED8] overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_SMOOTH }}
            className="max-w-3xl"
          >
            <p className="text-xs font-bold text-amber-400 tracking-wide mb-3">
              Careers at RK Corporation · Greater Noida, UP
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              Build industrial CNC machinery with our engineering team
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Join 50+ machinists, mechanical engineers, and field technicians designing and commissioning heavy-duty CNC systems across India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="bg-white border-b border-slate-200 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10">
            <p className="text-xs font-medium text-brand-cobalt mb-2">
              Workplace &amp; Growth
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
              Why engineers build long careers here
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BENEFITS.map((benefit) => (
              <StaggerItem key={benefit.number}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                  <span className="font-mono text-xs text-brand-cobalt">
                    {benefit.number}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-navy-900 mt-2">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Open Roles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-brand-cobalt mb-2">
              Open Positions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
              Current Openings ({filteredJobs.length})
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter jobs by department"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-slate-200/70 rounded-xl self-start lg:self-auto"
          >
            {DEPARTMENTS.map((dept) => {
              const selected = activeDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveDept(dept)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selected
                      ? "text-navy-900"
                      : "text-slate-600 hover:text-navy-900"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="careerDeptTab"
                      transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                      className="absolute inset-0 bg-white rounded-lg shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{dept}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredJobs.map((job) => (
              <motion.article
                key={job.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-brand-cobalt/40 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2.5">
                    <span className="font-medium text-brand-cobalt">
                      {job.department}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{job.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{job.experience}</span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-navy-900">
                    {job.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {job.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500">{job.type}</span>
                  <button
                    type="button"
                    onClick={() => openModal(job)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cobalt hover:text-navy-900 transition-colors"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Application Modal */}
      <AnimatePresence>
        {selectedJob && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="apply-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedJob(null)}
              className="fixed inset-0 bg-navy-950/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: EASE_SMOOTH }}
              className="relative z-10 w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
            >
              <div className="bg-navy-900 px-6 py-5 text-white flex items-start justify-between gap-4">
                <div>
                  <h2
                    id="apply-modal-title"
                    className="font-display text-lg sm:text-xl font-semibold"
                  >
                    Apply for {selectedJob.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    {selectedJob.department} · {selectedJob.location} · {selectedJob.type}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  aria-label="Close application modal"
                  className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto">
                {submitted ? (
                  <div className="py-8 text-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-navy-900">
                      Application Submitted
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 max-w-sm mx-auto leading-relaxed">
                      Thank you for applying for {selectedJob.title}. Our HR &amp; engineering leads in Greater Noida will review your profile and get in touch.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedJob(null)}
                      className="mt-6 px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-medium hover:bg-brand-cobalt transition-colors"
                    >
                      Close
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="Your full name"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-brand-cobalt focus:ring-2 focus:ring-brand-cobalt/15"
                        />
                        {errors.name && (
                          <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="you@example.com"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-brand-cobalt focus:ring-2 focus:ring-brand-cobalt/15"
                        />
                        {errors.email && (
                          <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-brand-cobalt focus:ring-2 focus:ring-brand-cobalt/15 tabular-nums"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Resume / CV (PDF or DOC) *
                      </label>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            resumeName: e.target.files?.[0]?.name || "",
                          })
                        }
                        className="w-full text-xs sm:text-sm text-slate-600 file:mr-3 file:py-2 file:px-3.5 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-slate-100 file:text-navy-900 hover:file:bg-slate-200"
                      />
                      {errors.resume && (
                        <p className="text-xs text-red-600 mt-1">{errors.resume}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Brief Experience Note
                      </label>
                      <textarea
                        rows={3}
                        value={formData.coverLetter}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            coverLetter: e.target.value,
                          })
                        }
                        placeholder="Share relevant CNC machinery, assembly, or sales experience..."
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-brand-cobalt focus:ring-2 focus:ring-brand-cobalt/15 resize-none"
                      />
                    </div>

                    <div className="pt-2 flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedJob(null)}
                        className="px-4 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-lg bg-brand-cobalt text-white text-sm font-semibold hover:bg-navy-900 transition-colors"
                      >
                        Submit Application
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
