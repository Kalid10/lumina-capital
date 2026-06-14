/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Regulatory from "./components/Regulatory";
import Governance from "./components/Governance";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      <AnimatePresence mode="wait">
        {!isLoaded && (
          <Preloader key="app-preloader" onComplete={() => setIsLoaded(true)} />
        )}
      </AnimatePresence>

      <motion.div
        id="app-root"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className={`min-h-screen bg-white text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-950 ${
          !isLoaded ? "h-screen overflow-hidden" : ""
        }`}
      >
        {/* Premium Header/Navigation */}
        <Navbar />

        {/* Main Single-View Scroll Containers */}
        <main id="main-content">
          <Hero />
          <About />
          <Services />
          <Regulatory />
          <Governance />
          <Contact />
        </main>

        {/* Corporate Technical Footer */}
        <Footer />
      </motion.div>
    </>
  );
}

