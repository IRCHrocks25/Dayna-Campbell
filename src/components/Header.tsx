import { Instagram, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3 lg:px-12 lg:py-4 bg-slate-950/80 backdrop-blur-xl border-b border-white/20 shadow-lg shadow-black/20"
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 lg:gap-3">
          <div className="text-white">
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/40">
              <svg width="24" height="24" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="lg:w-[28px] lg:h-[28px]">
                <path d="M12 12C12 12 17 20 17 30C17 40 12 45 12 45" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                <path d="M20 10C20 10 26 20 26 30C26 40 20 48 20 48" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                <path d="M28 12C28 12 33 20 33 30C33 40 28 45 28 45" stroke="white" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </div>
          </div>
          <div>
            <div className="text-white tracking-wider text-xs lg:text-sm" style={{ fontWeight: 700 }}>
              DAYNA J.
            </div>
            <div className="text-cyan-300/90 tracking-wider text-xs lg:text-sm" style={{ fontWeight: 500 }}>
              CAMPBELL
            </div>
          </div>
        </div>

        {/* Navigation - Hidden on mobile */}
        <nav className="hidden lg:flex items-center gap-8">
          <a href="#about" className="text-white/90 hover:text-cyan-300 transition-all duration-300 relative group" style={{ fontWeight: 500 }}>
            About
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#why-work" className="text-white/90 hover:text-cyan-300 transition-all duration-300 relative group" style={{ fontWeight: 500 }}>
            Why Work
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#services" className="text-white/90 hover:text-cyan-300 transition-all duration-300 relative group" style={{ fontWeight: 500 }}>
            Services
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
          </a>
        </nav>

        {/* Social Icons and Contact Button */}
        <div className="flex items-center gap-2 lg:gap-3">
          {/* Social Icons - Hidden on small mobile */}
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="hidden sm:block text-white/80 hover:text-cyan-300 transition-all duration-300 hover:scale-110">
            <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-cyan-500/20 hover:border-cyan-400/50 transition-all">
              <Instagram className="w-4 h-4" />
            </div>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hidden sm:block text-white/80 hover:text-cyan-300 transition-all duration-300 hover:scale-110">
            <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-cyan-500/20 hover:border-cyan-400/50 transition-all">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </div>
          </a>
          <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="hidden sm:block text-white/80 hover:text-cyan-300 transition-all duration-300 hover:scale-110">
            <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-cyan-500/20 hover:border-cyan-400/50 transition-all">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </div>
          </a>
          <a href="#contact" className="hidden sm:block ml-1 lg:ml-2 px-4 sm:px-5 py-2 lg:px-7 lg:py-2.5 text-xs sm:text-sm lg:text-base bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full text-white hover:shadow-xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105 border border-cyan-400/30" style={{ fontWeight: 600 }}>
            Contact
          </a>
          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden ml-1 text-white p-2 hover:bg-white/10 rounded-lg transition-all"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden absolute top-full left-0 right-0 backdrop-blur-md bg-slate-900/95 border-b border-white/10 shadow-xl overflow-hidden"
          >
            <nav className="flex flex-col p-4 space-y-1">
              <motion.a 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                href="#about" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/90 hover:text-white hover:bg-white/10 px-4 py-3 rounded-lg transition-all duration-300"
              >
                About
              </motion.a>
              <motion.a 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.15 }}
                href="#why-work" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/90 hover:text-white hover:bg-white/10 px-4 py-3 rounded-lg transition-all duration-300"
              >
                Why Work
              </motion.a>
              <motion.a 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                href="#services" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/90 hover:text-white hover:bg-white/10 px-4 py-3 rounded-lg transition-all duration-300"
              >
                Services
              </motion.a>
              <motion.a
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.25 }}
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 w-full px-5 py-3 text-sm bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full text-white hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 text-center block" 
                style={{ fontWeight: 500 }}
              >
                Contact
              </motion.a>
              {/* Social Icons in Mobile Menu */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex justify-center gap-4 pt-4"
              >
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-all duration-300">
                  <div className="w-10 h-10 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all">
                    <Instagram className="w-4 h-4" />
                  </div>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-all duration-300">
                  <div className="w-10 h-10 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </div>
                </a>
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-all duration-300">
                  <div className="w-10 h-10 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </div>
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}