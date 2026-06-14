import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Building, HelpCircle } from "lucide-react";
import { ContactFormState } from "../types";

export default function Contact() {
  const [form, setForm] = useState<ContactFormState>({
    name: "",
    company: "",
    email: "",
    service: "investment-advisory",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!form.name || !form.email || !form.message) {
      setErrorMessage("Please complete all required fields (*).");
      return;
    }
    setIsSubmitting(true);
    
    // Simulate premium secure API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      console.log("Structured advisory inquiry received successfully:", form);
    }, 1200);
  };

  const servicesOption = [
    { value: "investment-advisory", label: "Investment Advisory" },
    { value: "market-research", label: "Market Research" },
    { value: "strategic-consulting", label: "Strategic Consulting" },
  ];

  return (
    <section id="contact" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Office Details */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <span className="font-mono text-xs text-emerald-700 font-bold tracking-widest uppercase">
                  Section 05 // ENGAGEMENT
                </span>
                <div className="w-12 h-[1px] bg-slate-205" />
              </div>
              <h2 className="font-sans text-3xl md:text-5xl font-light tracking-tight text-slate-900 leading-tight">
                Initiate an <span className="font-semibold text-slate-900">Inquiry.</span>
              </h2>
              <p className="font-sans text-slate-500 font-light text-sm md:text-base leading-relaxed">
                We invite board members, institutional directors, and enterprise representatives to schedule a 
                strategic briefing. Ensure your portfolio structures are fully aligned with Ethiopia’s historic emerging market directives.
              </p>
            </div>

            {/* Structured Coordinates */}
            <div className="space-y-6 pt-4 border-t border-slate-200">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-none bg-slate-50 flex items-center justify-center text-slate-900 border border-slate-200 mt-1">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-widest text-slate-400 mb-1 font-semibold">
                    Headquarters Address
                  </span>
                  <p className="font-sans text-slate-950 text-sm font-bold uppercase tracking-wider">
                    Kidus Complex, Office No 202
                  </p>
                  <p className="font-sans text-xs text-slate-500 font-light mt-0.5">
                    Addis Ababa, Ethiopia
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-none bg-slate-50 flex items-center justify-center text-slate-900 border border-slate-200 mt-1">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-widest text-slate-400 mb-1 font-semibold">
                    Direct Electronic Mail
                  </span>
                  <a
                    id="contact-email-link"
                    href="mailto:partner@luminacapital.co"
                    className="font-sans text-slate-950 text-sm font-bold uppercase tracking-wider hover:text-emerald-700 transition-colors"
                  >
                    partner@luminacapital.co
                  </a>
                  <p className="font-sans text-xs text-slate-500 font-light mt-0.5">
                    Corporate general and client relations
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-none bg-slate-50 flex items-center justify-center text-slate-900 border border-slate-200 mt-1">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-widest text-slate-400 mb-1 font-semibold">
                    Advisory Operations Desk
                  </span>
                  <a
                    id="contact-phone-link"
                    href="tel:+251116610000"
                    className="font-sans text-slate-950 text-sm font-bold uppercase tracking-wider hover:text-emerald-700 transition-colors"
                  >
                    +251 11 661 0000
                  </a>
                  <p className="font-sans text-xs text-slate-500 font-light mt-0.5">
                    Mon - Fri • 8:30 AM to 5:30 PM (EAT)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Form Container */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 p-8 md:p-10 shadow-sm relative">
              <div className="absolute top-0 right-0 w-3 h-[1px] bg-emerald-600" />
              <div className="absolute top-0 right-0 w-[1px] h-3 bg-emerald-600" />

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    id="advisory-contact-form"
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="space-y-1">
                      <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-slate-900">
                        Inquiry Specification
                      </h3>
                      <p className="font-sans text-xs text-slate-500 font-light">
                        Select your structural service focus to accelerate compliance routing.
                      </p>
                    </div>

                    {/* Service Selector pills */}
                    <div className="space-y-2">
                      <label className="font-mono text-[9px] uppercase text-slate-400 tracking-widest block font-bold">
                        Advisory Area of Interest *
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {servicesOption.map((opt) => {
                          const active = form.service === opt.value;
                          return (
                            <button
                              id={`select-service-${opt.value}`}
                              type="button"
                              key={opt.value}
                              onClick={() => setForm({ ...form, service: opt.value })}
                              className={`py-3 px-4 text-xs font-bold border text-center transition-all uppercase tracking-wider duration-300 ${
                                active
                                  ? "bg-slate-900 border-slate-900 text-white"
                                  : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Text Inputs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="client-name"
                          className="font-mono text-[9px] uppercase text-slate-400 tracking-widest block font-bold"
                        >
                          Full Name *
                        </label>
                        <input
                          id="client-name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Representative"
                          className="w-full bg-slate-50 border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:border-slate-900 transition-colors text-slate-900"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="client-company"
                          className="font-mono text-[9px] uppercase text-slate-400 tracking-widest block font-bold"
                        >
                          Company / Institution
                        </label>
                        <input
                          id="client-company"
                          type="text"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          placeholder="Enterprise name"
                          className="w-full bg-slate-50 border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:border-slate-900 transition-colors text-slate-900"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="client-email"
                        className="font-mono text-[9px] uppercase text-slate-400 tracking-widest block font-bold"
                      >
                        Email Address *
                      </label>
                      <input
                        id="client-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="example@corporation.com"
                        className="w-full bg-slate-50 border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:border-slate-900 transition-colors text-slate-900"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="client-message"
                        className="font-mono text-[9px] uppercase text-slate-400 tracking-widest block font-bold"
                      >
                        Brief Engagement Scope *
                      </label>
                      <textarea
                        id="client-message"
                        rows={4}
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Outline the parameters of your advisory request, time horizons, or research targets..."
                        className="w-full bg-slate-50 border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:border-slate-900 transition-colors text-slate-900 resize-none"
                      />
                    </div>

                    {/* Error Feedback Message */}
                    <AnimatePresence>
                      {errorMessage && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="bg-red-50 border-l-2 border-red-500 p-4 text-xs font-sans text-red-800"
                        >
                          <p className="font-semibold">{errorMessage}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Submit Button */}
                    <button
                      id="submit-inquiry-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center space-x-2 bg-slate-900 text-white hover:bg-slate-800 transition-colors py-4 px-6 text-xs font-bold uppercase tracking-widest cursor-pointer duration-300"
                    >
                      {isSubmitting ? (
                        <span>Validating System Routing...</span>
                      ) : (
                        <>
                          <span>Establish Contact</span>
                          <Send className="w-4 h-4 ml-1" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    id="form-success-container"
                    key="success-container"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="py-12 text-center flex flex-col items-center justify-center space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-slate-900 border border-emerald-600 flex items-center justify-center text-emerald-500">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    
                    <div className="space-y-2">
                       <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-slate-900">
                        Inquiry Received
                      </h3>
                      <p className="font-mono text-xs text-emerald-700 uppercase tracking-widest font-bold">
                        Lumina Capital Executive Desk
                      </p>
                    </div>

                    <p className="font-sans text-slate-500 font-light text-sm max-w-md leading-relaxed mx-auto">
                      Thank you for contacting <strong>Lumina Capital PLC</strong>. An associate from our Addis Ababa office will 
                      coordinate with your firm's representatives to arrange a secure, objective advisory consult. 
                      A documentation pack has been auto-routed.
                    </p>

                    <button
                      id="reset-form-btn"
                      onClick={() => {
                        setForm({
                          name: "",
                          company: "",
                          email: "",
                          service: "investment-advisory",
                          message: "",
                        });
                        setIsSubmitted(false);
                      }}
                      className="border border-slate-300 text-slate-700 hover:border-slate-800 hover:text-slate-905 px-6 py-2.5 text-xs font-bold uppercase tracking-widest bg-transparent transition-all mt-4"
                    >
                      Submit Another Inquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
