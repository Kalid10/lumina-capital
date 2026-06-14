import React from "react";
import { motion } from "motion/react";
import { Award, BarChart3, ShieldCheck } from "lucide-react";

export default function About() {
  const scrollVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section id="about" className="py-24 bg-slate-50 border-y border-slate-200/60 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading and Lead-In */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={scrollVariants}
            className="lg:col-span-5 space-y-6"
          >
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs text-emerald-700 font-bold tracking-widest uppercase">
                Section 01 // OVERVIEW
              </span>
              <div className="w-12 h-[1px] bg-slate-350" />
            </div>
            
            <h2 className="font-sans text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-slate-900 leading-tight">
              Pioneering Investment Integrity in <span className="font-semibold text-slate-900">East Africa.</span>
            </h2>
            
            <p className="font-sans text-slate-500 font-light text-lg leading-relaxed pt-2">
              We stand at the forefront of Ethiopia's historic transition toward open, liquid, 
              and legally protected financial assets. Our advisory services are built on 
              strict empirical standards, comprehensive domestic insights, and complete 
              alignment with global capital protocols.
            </p>
          </motion.div>

          {/* Right Column: Detailed Introduction and Capabilities */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={scrollVariants}
            style={{ animationDelay: "0.2s" }}
            className="lg:col-span-7 space-y-8 lg:pl-4"
          >
            <div className="w-full h-auto bg-white border-l-4 border-emerald-600 p-8 flex flex-col justify-center">
              <p className="text-xs uppercase tracking-widest text-emerald-700 font-bold mb-3">Our Purpose</p>
              <p className="font-sans font-light text-slate-600 text-sm md:text-base leading-relaxed">
                Lumina Capital PLC is a licensed, highly specialized advisory firm established in Addis Ababa. 
                We deliver world-class client solutions spanning <strong>professional investment advisory</strong>, 
                <strong> rigorous market research</strong>, and <strong>strategic business consulting</strong>. 
                Whether structuring multi-million birr capital models, conducting forensic feasibility research, 
                or designing compliant governance architectures, our team bridges the gap between global investors 
                and local market frameworks.
              </p>
            </div>

            {/* Structured Value Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              
              <div className="p-5 border border-slate-250 bg-white">
                <div className="w-8 h-8 rounded-none bg-slate-900 flex items-center justify-center text-white mb-4">
                  <Award className="w-4 h-4" />
                </div>
                <h4 className="font-sans font-bold uppercase tracking-wider text-slate-900 text-xs mb-1.5">Elite Personnel</h4>
                <p className="font-sans font-light text-slate-500 text-xs leading-relaxed">
                  Chartered advisors and regulatory experts native to Addis Ababa.
                </p>
              </div>

              <div className="p-5 border border-slate-250 bg-white">
                <div className="w-8 h-8 rounded-none bg-slate-900 flex items-center justify-center text-white mb-4">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <h4 className="font-sans font-bold uppercase tracking-wider text-slate-900 text-xs mb-1.5">Deep Research</h4>
                <p className="font-sans font-light text-slate-500 text-xs leading-relaxed">
                  Empirical modeling on primary private sectors and secondary listings.
                </p>
              </div>

              <div className="p-5 border border-slate-250 bg-white">
                <div className="w-8 h-8 rounded-none bg-slate-900 flex items-center justify-center text-white mb-4">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h4 className="font-sans font-bold uppercase tracking-wider text-slate-900 text-xs mb-1.5">Strict Compliance</h4>
                <p className="font-sans font-light text-slate-500 text-xs leading-relaxed">
                  Aligning enterprise frameworks strictly with the newest ECMA rules.
                </p>
              </div>

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
