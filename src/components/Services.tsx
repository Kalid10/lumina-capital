import React, { useState } from "react";
import { motion } from "motion/react";
import { SERVICES } from "../data";
import { Check, ArrowRight } from "lucide-react";

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-6 md:space-y-0">
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <span className="font-mono text-xs text-emerald-700 font-bold tracking-widest uppercase">
                Section 02 // SERVICES
              </span>
              <div className="w-12 h-[1px] bg-slate-200" />
            </div>
            <h2 className="font-sans text-3xl md:text-5xl font-light tracking-tight text-slate-900 leading-tight">
              Bespoke Financial <span className="font-semibold text-slate-900">Solutions.</span>
            </h2>
          </div>
          <p className="font-sans text-slate-500 font-light text-base max-w-md leading-relaxed">
            Aligning capital strategies, public policy, and institutional parameters to drive 
            sustainable returns inside Ethiopia’s newest financial frontiers.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {SERVICES.map((service) => {
            const isHovered = hoveredIndex === service.id;

            return (
              <motion.div
                id={`service-card-${service.id}`}
                key={service.id}
                variants={cardVariants}
                onMouseEnter={() => setHoveredIndex(service.id)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative bg-slate-50 border transition-all duration-300 p-8 lg:p-10 flex flex-col justify-between group h-full ${
                  isHovered 
                    ? "border-slate-400 bg-white shadow-sm scale-[1.01]" 
                    : "border-slate-200/80"
                }`}
              >
                <div className="space-y-8">
                  {/* Accent Line matching Clean Minimalism Design: 10px tall horizontal line */}
                  <div 
                    className={`mb-4 w-10 h-1 transition-all duration-300 ${
                      isHovered ? "bg-slate-900" : "bg-slate-300"
                    }`} 
                  />

                  {/* Service Number & Accent */}
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-3xl font-extralight text-slate-300 group-hover:text-emerald-700 transition-colors duration-350">
                      {service.num}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-800 font-bold px-2 py-0.5 bg-emerald-50 border border-emerald-200/40">
                      Licensed Advisory
                    </span>
                  </div>

                  {/* Title & Paragraph */}
                  <div className="space-y-3">
                    <h3 className="font-sans font-bold text-sm uppercase tracking-wider text-slate-900 group-hover:text-emerald-700 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="font-sans text-slate-500 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Visual Line Divider */}
                  <div className="w-full h-[1px] bg-slate-200/70" />

                  {/* Core Program Items */}
                  <div className="space-y-3.5">
                    <span className="block font-mono text-[9px] uppercase text-slate-450 tracking-widest font-semibold">
                      Focus Areas & Deliverables
                    </span>
                    <ul className="space-y-2.5">
                      {service.details.map((detail, index) => (
                        <li key={index} className="flex items-start space-x-2.5">
                          <Check className="w-3.5 h-3.5 text-emerald-600 mt-1 shrink-0" />
                          <span className="font-sans text-xs text-slate-600 font-light leading-snug">
                            {detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Link / CTA */}
                <div className="pt-8 mt-auto flex items-center justify-between">
                  <a
                    href="#contact"
                    className="inline-flex items-center space-x-2 text-[11px] font-bold uppercase tracking-widest font-sans text-slate-900 hover:text-emerald-700 transition-all duration-300 group-hover:translate-x-1"
                  >
                    <span>Request Advisory Program</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
