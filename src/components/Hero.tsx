import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ShieldCheck, Landmark } from "lucide-react";
import { MARKET_METRICS } from "../data";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-screen pt-32 pb-16 flex flex-col justify-center bg-white overflow-hidden"
    >
      {/* Editorial Decorative Background Details */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] flex items-center justify-center">
        <Landmark className="w-[600px] h-[600px] text-slate-900" />
      </div>
      <div className="absolute top-1/4 right-[10%] w-[400px] h-[400px] bg-slate-100 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Copy */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-8 flex flex-col items-start space-y-8"
        >
          {/* Market Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center space-x-2 bg-slate-50 border border-slate-200/80 px-3.5 py-1.5 rounded-none"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500 font-semibold">
              ECMA Guideline Aligned • Investment Advisor
            </span>
          </motion.div>

          {/* Master Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-sans text-5xl md:text-6xl lg:text-7xl font-light text-slate-900 tracking-tight leading-tight"
          >
            <span className="">Navigating Ethiopia's</span> <br />
            <span className="font-semibold whitespace-nowrap text-slate-900">Capital Frontier.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-slate-500 font-sans  lg:text-lg leading-relaxed max-w-lg font-light"
          >
            As Ethiopia enters a historic era of institutional capital expansion, 
            Lumina Capital PLC offers top-tier advisory and empirical strategy to ensure state corporations, 
            private entities, and asset managers secure optimal market positioning.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto"
          >
            <a
              id="hero-cta-contact"
              href="#contact"
              className="inline-flex justify-center items-center space-x-3 bg-slate-900 text-white px-8 py-4 hover:bg-slate-800 transition-all duration-300 text-xs font-bold uppercase tracking-widest"
            >
              <span>Initiate Inquiry</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              id="hero-cta-services"
              href="#services"
              className="inline-flex justify-center items-center border border-slate-200 text-slate-700 px-8 py-4 hover:border-slate-400 hover:text-slate-900 transition-all duration-300 text-xs font-semibold tracking-widest uppercase bg-transparent"
            >
              Core Services
            </a>
          </motion.div>

          {/* Visual Divider */}
          <motion.div
            variants={itemVariants}
            className="w-full h-[1px] bg-slate-105 mt-4"
          />
        </motion.div>

        {/* Right Side: Visual Accent & Premium Roadmap Timeline (Enabled on mobile with swiping mechanics!) */}
        <motion.div
          initial={{ opacity: 0, y: 20, md: { x: 20, y: 0 } }}
          animate={{ opacity: 1, y: 0, md: { x: 0 } }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="col-span-1 lg:col-span-4 flex flex-col justify-center mt-12 lg:mt-0"
        >
          <div className="bg-slate-50 border border-slate-200/80 p-6 md:p-8 relative overflow-hidden shadow-xs">
            {/* Elegant tiny structural corner design details */}
            <div className="absolute top-0 right-0 w-8 h-[1px] bg-emerald-600" />
            <div className="absolute top-0 right-0 w-[1px] h-8 bg-emerald-600" />

            <div className="mb-6 lg:mb-8 flex justify-between items-end">
              <div>
                <span className="font-mono text-[9px] text-emerald-700 tracking-widest uppercase font-bold block mb-1">
                  Roadmap Overview
                </span>
                <h3 className="font-sans text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Market Integration
                </h3>
              </div>
              <span className="lg:hidden font-mono text-[8.5px] uppercase tracking-widest text-slate-400 bg-slate-100 border border-slate-200 px-2 py-0.5">
                Swipe left / right
              </span>
            </div>

            {/* Desktop Vertical Timeline Indicator */}
            <div className="hidden lg:block relative pl-6 border-l border-slate-200 space-y-8">
              {MARKET_METRICS.map((metric, idx) => {
                const isFirst = idx === 0;
                const isSecond = idx === 1;
                return (
                  <div key={idx} className="relative group">
                    {/* Visual Milestone Node dot connected to the line */}
                    <div 
                      className={`absolute -left-[30px] top-1.5 w-2 h-2 rounded-full ring-4 ${
                        isFirst 
                          ? "bg-emerald-600 ring-emerald-100" 
                          : isSecond 
                            ? "bg-slate-400 ring-slate-100" 
                            : "bg-slate-900 ring-slate-150"
                      }`} 
                    />
                    
                    <div>
                      {/* Phase Indicator label */}
                      <span className="inline-flex items-center space-x-1.5 mb-1 bg-white border border-slate-200 px-2 py-0.5 rounded-none">
                        <span className={`w-1 h-1 rounded-full ${isFirst ? "bg-emerald-600" : "bg-slate-400"}`} />
                        <span className="font-mono text-[8px] uppercase tracking-wider text-slate-500 font-bold">
                          {metric.label}
                        </span>
                      </span>

                      <h4 className="font-sans text-sm font-bold text-slate-950 mt-1">
                        {metric.value}
                      </h4>
                      <p className="font-sans text-xs text-slate-500 font-light mt-1.5 leading-relaxed">
                        {metric.growth}
                      </p>
                      
                      <div className="flex items-center space-x-1 mt-2">
                        <span className="font-mono text-[8px] text-slate-400 uppercase tracking-widest">Source:</span>
                        <span className="font-mono text-[8px] text-emerald-700 font-bold uppercase tracking-wider">
                          {metric.source}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile Horizon Swiper Timeline */}
            <div className="lg:hidden flex overflow-x-auto space-x-5 pb-6 pt-2 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {MARKET_METRICS.map((metric, idx) => {
                const isFirst = idx === 0;
                const isSecond = idx === 1;
                return (
                  <div 
                    key={idx} 
                    className="snap-center shrink-0 w-[82vw] max-w-[280px] bg-white border border-slate-200/60 p-5 relative flex flex-col justify-between"
                  >
                    {/* Decorative Top Accent Tag */}
                    <div className="absolute top-0 left-4 transform -translate-y-1/2 bg-slate-905 text-white px-2.5 py-0.5 font-mono text-[8px] tracking-widest uppercase font-bold">
                      Step 0{idx + 1}
                    </div>

                    <div>
                      <span className="inline-flex items-center space-x-1 px-1.5 py-0.5 border border-slate-100 bg-slate-50/50 mb-3">
                        <span className={`w-1.5 h-1.5 rounded-full ${isFirst ? "bg-emerald-600" : "bg-slate-450"}`} />
                        <span className="font-mono text-[7.5px] uppercase tracking-wider text-slate-500 font-bold">
                          {metric.label.split("//")[1]?.trim() || metric.label}
                        </span>
                      </span>

                      <h4 className="font-sans text-sm font-semibold text-slate-950 mt-1">
                        {metric.value}
                      </h4>
                      <p className="font-sans text-[11px] text-slate-550 font-light mt-2 leading-relaxed">
                        {metric.growth}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="font-mono text-[8px] text-slate-400 uppercase tracking-widest">Source:</span>
                      <span className="font-mono text-[8px] text-emerald-700 font-bold uppercase tracking-wider">
                        {metric.source}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Swiper Interactive Indicator Nodes (Mobile Only) */}
            <div className="lg:hidden flex justify-center space-x-2 mt-2 pb-4">
              {MARKET_METRICS.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? "bg-emerald-600 w-3" : "bg-slate-300"} transition-all duration-300`} 
                />
              ))}
            </div>
            
            <div className="mt-4 lg:mt-8 pt-4 lg:pt-6 border-t border-slate-200/60 flex items-center justify-between">
              <span className="font-mono text-[8px] text-slate-440 uppercase tracking-widest font-semibold">
                ECMA Target Sequence
              </span>
              <span className="font-mono text-[9px] text-emerald-700 uppercase tracking-widest font-bold flex items-center space-x-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping mr-1" />
                Live Tracking
              </span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
