import React from "react";
import { motion } from "motion/react";
import { Scale, Building2, ShieldCheck, FileText } from "lucide-react";

export default function Regulatory() {
  return (
    <section id="regulatory" className="py-24 bg-slate-950 text-slate-100 relative overflow-hidden">
      {/* Editorial Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none text-white">
        <Scale className="w-[500px] h-[500px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Regulatory Seal and Core Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-12 xl:col-span-7 space-y-6"
          >
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs text-emerald-500 font-bold tracking-widest uppercase">
                Section 03 // COMPLIANCE
              </span>
              <div className="w-12 h-[1px] bg-slate-805" />
            </div>

            <h2 className="font-sans text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-white leading-tight">
              Aligned with the <br />
              <span className="font-semibold text-white">
                Ethiopian Capital Market Authority
              </span>
            </h2>

            <p className="font-sans text-slate-400 font-light text-sm md:text-base leading-relaxed max-w-2xl">
              All investment and consulting actions run by Lumina Capital PLC are executed in strict alignment with 
              the rules, guidelines, and directives enacted by the <strong>Ethiopian Capital Market Authority (ECMA)</strong>. 
              Our service parameters strictly adhere to Capital Market Proclamation No. 1248/2021, and ensuing frameworks, 
              ensuring the highest standard of client protections, disclosures, and transactional integrity.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start space-x-3 bg-slate-900 border border-slate-850 p-5">
                <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-sans font-bold uppercase tracking-wider text-emerald-500 text-xs">Fiduciary Obligation</h4>
                  <p className="font-sans text-xs text-slate-400 font-light mt-1.5 leading-relaxed">
                    Acting exclusively in the client's objective best interest with full transparency.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-slate-900 border border-slate-850 p-5">
                <FileText className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-sans font-bold uppercase tracking-wider text-emerald-500 text-xs">Statutory Proclamation 1248</h4>
                  <p className="font-sans text-xs text-slate-400 font-light mt-1.5 leading-relaxed">
                    All operations conform precisely to the newly established legislative parameters in Ethiopia.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Plaque Representation */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-12 xl:col-span-5 flex justify-center"
          >
            <div className="bg-slate-900 border border-slate-800 p-8 md:p-10 text-center relative max-w-sm shadow-xl w-full">
              <div className="absolute top-1.5 left-1.5 right-1.5 bottom-1.5 border border-slate-800 pointer-events-none" />
              
              <div className="w-16 h-16 rounded-full border border-emerald-500 flex items-center justify-center mx-auto mb-6 bg-slate-950">
                <Building2 className="w-7 h-7 text-emerald-500" />
              </div>

              <span className="block font-mono text-[9px] uppercase tracking-widest text-emerald-500 font-bold mb-2">
                Official Regulatory Statement
              </span>
              
              <h3 className="font-sans font-bold uppercase tracking-wider text-white text-xs mb-4">
                Statutory Guardrails
              </h3>
              
              <p className="font-sans text-[13px] text-slate-400 font-light leading-relaxed mb-6">
                “Lumina Capital PLC continuously updates its advisory systems parameters as the ECMA publishes new regulatory directives and primary market listings for the Ethiopian Securities Exchange.”
              </p>

              <div className="w-12 h-[1px] bg-slate-800 mx-auto mb-4" />
              
              <span className="block font-mono text-[8px] text-slate-500 tracking-wider font-semibold">
                EXECUTIVE OFFICE • ADDIS ABABA
              </span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
