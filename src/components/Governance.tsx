import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LEADERS } from "../data";
import { Leader } from "../types";
import { ShieldCheck, GraduationCap, Briefcase, ChevronRight, Award } from "lucide-react";

export default function Governance() {
  const [activeCategory, setActiveCategory] = useState<"all" | "board" | "advisor">("all");

  const categories = [
    { value: "all", label: "All Leadership" },
    { value: "board", label: "Board of Directors" },
    { value: "advisor", label: "Strategic Advisory" },
  ];

  const filteredLeaders = LEADERS.filter(
    (leader) => activeCategory === "all" || leader.roleType === activeCategory
  );

  return (
    <section 
      id="governance" 
      className="py-24 bg-slate-50/50 border-b border-slate-200/55 relative overflow-hidden"
    >
      {/* Decorative luxury architectural details */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-100/15 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-slate-200/10 via-transparent to-transparent rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs text-emerald-800 font-bold tracking-widest uppercase">
                Section 04 // GOVERNANCE
              </span>
              <div className="w-12 h-[1px] bg-slate-305" />
            </div>
            
            <h2 className="font-sans text-3xl md:text-5xl font-light tracking-tight text-slate-900 leading-none">
              Institutional <span className="font-semibold text-slate-900">Stewardship.</span>
            </h2>
            
            <p className="font-sans text-slate-500 font-light text-base max-w-lg leading-relaxed">
              Lumina Capital is guided by preeminent corporate trustees and market scholars, 
              ensuring absolute fidelity, compliance alignment, and analytical precision.
            </p>
          </div>

          {/* Luxury Filter Toggle */}
          <div className="grid grid-cols-3 md:flex gap-1 md:gap-2 w-full md:w-auto bg-white p-1.5 border border-slate-205 rounded-none shadow-sm">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.value;
              return (
                <button
                  id={`gov-tab-${cat.value}`}
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value as any)}
                  className={`px-2 md:px-5 py-2.5 text-[8.5px] md:text-[10px] text-center font-bold uppercase tracking-widest border transition-all duration-300 rounded-none relative cursor-pointer ${
                    isActive
                      ? "bg-slate-900 border-slate-900 text-white shadow-xs"
                      : "bg-transparent border-transparent text-slate-550 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {cat.label.replace("Leadership", "All").replace("of Directors", "").replace("Advisory", "")}
                </button>
              );
            })}
          </div>
        </div>

        {/* Leaders Grid Panel */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredLeaders.map((leader: Leader, index) => {
              return (
                <motion.div
                  key={leader.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="group relative bg-white border border-slate-200 p-8 flex flex-col justify-between hover:border-slate-355 hover:shadow-lg transition-all duration-300"
                >
                  {/* Premium gold top line indicator on group hover */}
                  <div className="absolute top-0 left-0 w-0 h-1 bg-emerald-600 transition-all duration-300 group-hover:w-full" />

                  {/* Top Row: Monogram Badge & Reference Designation */}
                  <div className="flex justify-between items-start gap-4 mb-8">
                    {/* Exquisite custom geometric monogram placeholder */}
                    <div className="relative w-14 h-14 bg-slate-50 border border-slate-200 group-hover:border-emerald-650/30 flex items-center justify-center transition-colors duration-300">
                      {/* Geometric corner brackets */}
                      <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-slate-300 group-hover:border-emerald-600/50" />
                      <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-slate-300 group-hover:border-emerald-600/50" />
                      <div className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-slate-300 group-hover:border-emerald-600/50" />
                      <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-slate-300 group-hover:border-emerald-600/50" />
                      
                      <span className="font-mono text-sm tracking-widest text-[#047857] font-bold">
                        {leader.initials}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="block font-mono text-[9px] uppercase tracking-widest text-slate-400 font-bold">
                        REFERENCE INDEX
                      </span>
                      <span className="inline-block font-mono text-[10px] text-emerald-700 bg-emerald-50/70 border border-emerald-100 px-2 py-0.5 mt-1 font-bold">
                        [{leader.indexStr}]
                      </span>
                    </div>
                  </div>

                  {/* Core Details Middle Block */}
                  <div className="space-y-4 flex-grow">
                    <div>
                      <h3 className="font-sans text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition-colors duration-200">
                        {leader.name}
                      </h3>
                      <p className="font-sans text-[11px] font-bold text-slate-500 uppercase tracking-wider mt-1">
                        {leader.role}
                      </p>
                    </div>

                    {/* Academic Background Badge */}
                    <div className="flex items-center space-x-2 bg-slate-50 border border-slate-100 p-2.5">
                      <GraduationCap className="w-4 h-4 text-slate-400 shrink-0" />
                      <span className="font-sans text-[11px] text-slate-600 font-medium">
                        {leader.academic}
                      </span>
                    </div>

                    <p className="font-sans text-xs text-slate-500 leading-relaxed font-light">
                      {leader.bio}
                    </p>
                  </div>

                  {/* Bottom Block: Strategic Focus and Previous History */}
                  <div className="mt-8 pt-6 border-t border-slate-100 space-y-4">
                    <div>
                      <span className="block font-mono text-[9px] text-slate-400 uppercase tracking-widest font-bold">
                        Primary Seat Focus
                      </span>
                      <span className="block font-sans text-xs text-slate-900 font-medium mt-1">
                        {leader.focus}
                      </span>
                    </div>

                    <div className="bg-slate-50 p-3 border-l-2 border-emerald-600">
                      <div className="flex items-center space-x-1.5 mb-1">
                        <Briefcase className="w-3 h-3 text-emerald-700 shrink-0" />
                        <span className="font-mono text-[8px] text-emerald-805 uppercase tracking-wider font-bold">
                          Executive Footprint
                        </span>
                      </div>
                      <span className="block font-sans text-[11px] text-slate-600 font-light leading-snug">
                        {leader.history}
                      </span>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Trust Seal Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 bg-slate-900 text-white p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 relative"
        >
          <div className="absolute top-0 right-0 w-16 h-full bg-gradient-to-l from-emerald-600/10 to-transparent pointer-events-none" />
          
          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 bg-slate-850 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-[#059669]">
                Fiduciary Compliance Pledge
              </h4>
              <p className="font-sans text-xs text-slate-400 font-light max-w-2xl leading-relaxed">
                Our board and advisors stand pledged to ensure full reporting accountability under current ECMA Guidelines, 
                guaranteeing our partner enterprises approach Ethiopia's primary listings with absolute fiduciary clarity.
              </p>
            </div>
          </div>

          <a
            id="governance-cta"
            href="#contact"
            className="inline-flex items-center space-x-2 self-start md:self-center text-[10px] font-bold uppercase tracking-widest text-emerald-500 hover:text-white transition-colors duration-300"
          >
            <span>Request Consult Protocol</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
