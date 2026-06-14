import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TrendingUp, Landmark, Shield } from "lucide-react";

interface PreloaderProps {
  onComplete: () => void;
  key?: string;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [step, setStep] = useState(0);
  const [percentage, setPercentage] = useState(0);

  const keyphrases = [
    "ECMA statutory alignments verified",
    "Loading capital market parameters",
    "Establishing secure corporate index",
    "Welcome to Lumina Capital PLC"
  ];

  useEffect(() => {
    // Increment percentage
    const percentageInterval = setInterval(() => {
      setPercentage((prev) => {
        if (prev >= 100) {
          clearInterval(percentageInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 18);

    // Stagger phrase loading steps
    const stepInterval = setInterval(() => {
      setStep((prev) => {
        if (prev >= keyphrases.length - 1) {
          clearInterval(stepInterval);
          return keyphrases.length - 1;
        }
        return prev + 1;
      });
    }, 550);

    // End loading sequence
    const completeTimeout = setTimeout(() => {
      onComplete();
    }, 2400);

    return () => {
      clearInterval(percentageInterval);
      clearInterval(stepInterval);
      clearTimeout(completeTimeout);
    };
  }, [onComplete]);

  return (
    <motion.div
      id="preloader-overlay"
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
      }}
      className="fixed inset-0 bg-slate-950 z-[9999] flex flex-col justify-between p-8 md:p-12 overflow-hidden select-none"
    >
      {/* Editorial Watermark background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.015] flex items-center justify-center">
        <Landmark className="w-[700px] h-[700px] text-white" />
      </div>

      {/* Top row: Registration index */}
      <div className="flex justify-between items-center relative z-10">
        <div className="flex items-center space-x-2">
          <Shield className="w-4 h-4 text-emerald-500" />
          <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest font-bold">
            STATUTORY COMPLIANCE <span className="hidden lg:inline-block"> • ACT 1248/2021</span>
          </span>
        </div>
        <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest font-semibold">
          ADDIS ABABA • ETHIOPIA
        </span>
      </div>

      {/* Middle row: Main Branding & Animated Logo */}
      <div className="flex flex-col items-center justify-center space-y-6 relative z-10 py-12">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-16 h-16 border-2 border-emerald-500/30 flex items-center justify-center bg-slate-900 shadow-2xl relative"
        >
          {/* Inner luxury visual details */}
          <div className="absolute top-1 left-1 right-1 bottom-1 border border-emerald-500/10" />
          <TrendingUp className="w-7 h-7 text-emerald-500" />
        </motion.div>

        <div className="text-center space-y-2">
          <motion.h1
            initial={{ letterSpacing: "12px", opacity: 0 }}
            animate={{ letterSpacing: "6px", opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.15 }}
            className="font-sans text-xl md:text-2xl font-bold text-white uppercase tracking-widest pl-[6px]"
          >
            LUMINA CAPITAL
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="font-mono text-[9px] text-slate-400 uppercase tracking-widest font-semibold"
          >
            Investment Advisory & Corporate Treasury
          </motion.p>
        </div>

        {/* Minimal Progress Value indicator */}
        <div className="pt-2 text-center">
          <span className="font-mono text-xl font-extralight text-emerald-400">
            {percentage}%
          </span>
        </div>
      </div>

      {/* Bottom row: System statuses and micro horizontal line */}
      <div className="space-y-6 relative z-10 w-full max-w-md mx-auto">
        <div className="space-y-1 text-center">
          {/* Fading active task message */}
          <AnimatePresence mode="wait">
            <motion.p
              key={step}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.25 }}
              className="font-mono text-[9px] text-emerald-500 uppercase tracking-widest font-bold"
            >
              {keyphrases[step]}
            </motion.p>
          </AnimatePresence>
          <p className="font-sans text-[10px] text-slate-500 font-light">
            System initialization in progress...
          </p>
        </div>

        {/* Elegant thin hair progress line */}
        <div className="w-full h-[1px] bg-slate-900 relative overflow-hidden">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: `${percentage}%` }}
            transition={{ ease: "easeInOut" }}
            className="h-full bg-emerald-500"
          />
        </div>
      </div>
    </motion.div>
  );
}
