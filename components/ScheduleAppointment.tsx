"use client";

import React, { useState } from "react";
import { Phone, Mail, Calendar, Clock, MapPin, CheckCircle2, ArrowRight } from "lucide-react";

export default function ScheduleAppointment() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    meetingType: "Technical Project Consultation",
    preferredDate: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="border-b border-slate-200 bg-[#F8FAFC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Context & Direct Contact */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center border-l-2 border-[#FE5F01] pl-3 text-xs font-bold uppercase tracking-wider text-[#001647]">
                Technical Consultation & Site Visits
              </div>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#001647] sm:text-4xl lg:text-5xl leading-[1.15]">
                Schedule a Consultation with Our Engineering Team
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Connect directly with our senior structural and fire safety engineers. We review
                architectural door schedules, fire-rating certifications, hardware specifications,
                or arrange a scheduled visit to our manufacturing plant.
              </p>

              {/* Consultation Highlights */}
              <div className="mt-8 space-y-4 border-t border-slate-200 pt-6">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-slate-200 bg-white text-[#001647]">
                    <Clock className="h-3.5 w-3.5 text-[#FE5F01]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#001647]">
                      Quick 24-Hour Review
                    </div>
                    <p className="text-xs text-slate-500">
                      BOQ schedules and CAD submittals analyzed within one business day.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-slate-200 bg-white text-[#001647]">
                    <MapPin className="h-3.5 w-3.5 text-[#FE5F01]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#001647]">
                      Factory Audits Welcome
                    </div>
                    <p className="text-xs text-slate-500">
                      In-person inspection of our CNC laser cutting, bending, and assembly bays.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Contact Bar */}
            <div className="mt-10 border-t border-slate-200 pt-6">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Direct Inquiries Desk
              </div>
              <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-4 text-xs font-bold text-[#001647]">
                <a
                  href="tel:+911204015151"
                  className="flex items-center gap-2 hover:text-[#B00201] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#FE5F01]" />
                  <span>+91 1204015151</span>
                </a>
                <a
                  href="tel:+919661228176"
                  className="flex items-center gap-2 hover:text-[#B00201] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#FE5F01]" />
                  <span>+91 9661228176</span>
                </a>
                <span className="hidden sm:inline text-slate-300">|</span>
                <a
                  href="mailto:contact@biharisteel.co.in"
                  className="flex items-center gap-2 hover:text-[#B00201] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[#FE5F01]" />
                  <span>contact@biharisteel.co.in</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Architectural Form */}
          <div className="lg:col-span-7">
            <div className="border border-slate-200 bg-white p-8 sm:p-10 shadow-xs">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center border border-slate-200 bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold uppercase tracking-tight text-[#001647]">
                    Appointment Request Received
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
                    Thank you, <span className="font-semibold">{formData.name}</span>. A member of our
                    engineering team will confirm your consultation details within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 inline-flex items-center gap-2 border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#001647] hover:bg-slate-50 transition-colors"
                  >
                    <span>Submit Another Request</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="border-b border-slate-200 pb-4">
                    <h3 className="text-lg font-bold uppercase tracking-wide text-[#001647]">
                      Request an Appointment
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Fill in your project requirements and our technical director will get in touch.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Rahul Sharma"
                        className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#001647] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Company / Organization *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Larsen & Toubro / Studio Architect"
                        className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#001647] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Work Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#001647] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Contact Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#001647] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Meeting Purpose *
                      </label>
                      <select
                        value={formData.meetingType}
                        onChange={(e) => setFormData({ ...formData, meetingType: e.target.value })}
                        className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#001647] focus:outline-none"
                      >
                        <option value="Technical Project Consultation">Technical Project Consultation</option>
                        <option value="Architectural BOQ / Door Schedule Review">Architectural BOQ / Schedule Review</option>
                        <option value="Factory Tour / Manufacturing Audit">Factory Tour / Audit</option>
                        <option value="Custom Fire Rating Specifications">Custom Fire Rating Specifications</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#001647] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Project Details / Scope of Supply (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Mention door quantities, required fire rating (e.g. 120 min), building location, or specific finishes..."
                      className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#001647] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 w-full bg-[#001647] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#B00201] cursor-pointer"
                  >
                    <span>Confirm Appointment Request</span>
                    <ArrowRight className="h-4 w-4 text-[#FE5F01]" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
