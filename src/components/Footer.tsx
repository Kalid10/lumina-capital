import React from "react";
import { TrendingUp, ArrowUp, ArrowRight } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="main-footer" className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-slate-900">
          
          {/* Logo Brand Frame */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 border border-slate-800 flex items-center justify-center bg-slate-900 text-slate-100">
                <TrendingUp className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <span className="font-sans text-base font-bold tracking-tight text-white uppercase block">
                  Lumina Capital
                </span>
                <span className="font-mono text-[9px] block tracking-widest text-emerald-500 font-bold leading-none">
                  PLC • ETHIOPIA
                </span>
              </div>
            </div>

            <p className="font-sans font-light text-slate-400 text-sm leading-relaxed max-w-sm">
              Securing generational capital efficiency and empirical market oversight as Ethiopia constructs some of 
              the fastest-growing financial markets in Sub-Saharan Africa.
            </p>
          </div>

          {/* Quick links Map */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-mono text-[9px] uppercase text-slate-400 tracking-widest font-bold">
              Corporate Directory
            </h4>
            <ul className="space-y-2 text-sm font-sans font-light">
              <li>
                <a href="#about" className="hover:text-white hover:underline transition-all">About the Firm</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white hover:underline transition-all">Core Advisory Services</a>
              </li>
              <li>
                <a href="#regulatory" className="hover:text-white hover:underline transition-all">Compliance Frameworks</a>
              </li>
              <li>
                <a href="#governance" className="hover:text-white hover:underline transition-all">Institutional Stewardship</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white hover:underline transition-all">Request Briefing</a>
              </li>
            </ul>
          </div>

          {/* Core Institutional Footprint */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-mono text-[9px] uppercase text-slate-400 tracking-widest font-bold">
              Addis Ababa Footprint
            </h4>
            <p className="font-sans font-light text-slate-400 text-sm leading-relaxed">
              Our main executive chambers are positioned in Bole, with state-of-the-art secure infrastructure 
              offering local coverage and real-time remote board briefings.
            </p>
            <div className="text-xs font-mono text-slate-500 mt-2">
              <p>Proclamation No. 1248/2021 Registration</p>
              <p className="text-emerald-500 mt-0.5 font-bold">ECMA Target Category • Advisor</p>
            </div>
          </div>

        </div>

        {/* Bottom Panel */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 text-xs font-mono text-slate-500">
          <div className="space-y-1 text-center md:text-left">
            <p>© {new Date().getFullYear()} Lumina Capital PLC. All rights reserved.</p>
            <p className="text-[10px] font-sans font-light text-slate-600 max-w-xl md:max-w-2xl">
              Disclaimer: Services run in accordance with regulatory mandates issued under the Ethiopian Capital Market Authority (ECMA). 
              Past structural metrics do not guarantee future listing performance.
            </p>
          </div>

          <button
            id="back-to-top-btn"
            onClick={handleScrollToTop}
            className="flex items-center space-x-2 border border-slate-800 hover:border-slate-700 bg-slate-900 px-4 py-2 hover:text-white text-[10px] font-bold uppercase tracking-widest transition-colors duration-300 pointer-events-auto cursor-pointer"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
