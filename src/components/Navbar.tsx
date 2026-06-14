import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TrendingUp, Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "About", href: "#about" },
    { label: "Core Services", href: "#services" },
    { label: "Regulatory", href: "#regulatory" },
    { label: "Governance", href: "#governance" },
    { label: "Contact Us", href: "#contact" },
  ];

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <motion.nav
      id="main-navigation"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/50 py-4 shadow-sm"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand Logo */}
        <a
          id="nav-logo"
          href="#"
          className="flex items-center space-x-3 group relative z-50 animate-fade-in"
        >
          <div className="w-8 h-8 bg-slate-900 text-white flex items-center justify-center transition-all duration-300 group-hover:bg-emerald-600">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <span className={`font-sans text-base font-bold tracking-tight uppercase transition-colors duration-300 ${isOpen ? "text-white" : "text-slate-900"}`}>
              Lumina Capital
            </span>
            <span className={`font-mono text-[9px] block tracking-widest font-bold leading-none transition-colors duration-300 ${isOpen ? "text-emerald-400" : "text-emerald-700"}`}>
              PLC • ETHIOPIA
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {menuItems.map((item) => (
            <a
              id={`nav-link-${item.href.substring(1)}`}
              key={item.label}
              href={item.href}
              className="text-slate-500 hover:text-slate-900 text-xs font-semibold uppercase tracking-widest font-sans transition-colors relative py-2 group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a
            id="nav-cta"
            href="#contact"
            className="inline-flex items-center space-x-2 bg-slate-900 text-white px-6 py-3 hover:bg-slate-800 transition-all duration-300 text-xs font-bold uppercase tracking-widest"
          >
            <span>Partner With Us</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden relative z-50">
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 focus:outline-none min-w-11 min-h-11 flex items-center justify-center transition-colors duration-300 ${isOpen ? "text-white" : "text-slate-800"}`}
            aria-label="Toggle Menu"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={isOpen ? "close" : "open"}
                initial={{ rotate: -45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 45, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Luxury Full-Screen Overlay) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden fixed inset-0 bg-slate-950 z-40 flex flex-col justify-between px-8 pt-28 pb-12 overflow-hidden"
          >
            {/* Structural corner lines for premium feel */}
            <div className="absolute top-28 left-8 right-8 h-[1px] bg-slate-900 pointer-events-none" />
            <div className="absolute bottom-28 left-8 right-8 h-[1px] bg-slate-900 pointer-events-none" />
            <div className="absolute top-28 bottom-28 left-8 w-[1px] bg-slate-900 pointer-events-none" />
            <div className="absolute top-28 bottom-28 right-8 w-[1px] bg-slate-900 pointer-events-none" />

            {/* Geometric decorative background emblem */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.02] flex items-center justify-center">
              <span className="font-sans text-[20vw] font-bold text-white uppercase select-none">
                LUMINA
              </span>
            </div>

            <div className="flex flex-col space-y-4 relative z-10 my-auto pl-6">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                >
                  <a
                    id={`mobile-nav-link-${item.href.substring(1)}`}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="group inline-flex items-center space-x-3 text-slate-400 hover:text-white py-2 text-lg font-bold uppercase tracking-widest transition-all duration-300"
                  >
                    <span className="font-mono text-[9px] text-emerald-500 font-bold tracking-widest bg-emerald-950/50 border border-emerald-900 px-1.5 py-0.5 rounded-none">
                      0{index + 1}
                    </span>
                    <span className="group-hover:translate-x-1.5 transition-transform duration-300">
                      {item.label}
                    </span>
                  </a>
                </motion.div>
               ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="relative z-10 flex flex-col space-y-4 px-6"
            >
              <a
                id="mobile-nav-cta"
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="inline-flex justify-center items-center space-x-2 bg-emerald-600 text-white py-4 hover:bg-emerald-500 active:bg-emerald-700 transition-colors text-xs font-bold uppercase tracking-widest shadow-lg shadow-emerald-950/20"
              >
                <span>Initiate Advisor Briefing</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <div className="text-center">
                <span className="font-mono text-[8px] text-slate-500 uppercase tracking-widest font-semibold">
                  LICENSED UNDER ECMA PROCLAMATION No. 1248/2021
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
