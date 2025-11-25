import { Mail, Phone, Linkedin, Twitter, Youtube, ArrowUp } from "lucide-react";
import { motion } from "framer-motion";
import Group1171275753 from "../imports/Group1171275753";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-br from-[#003d4d] via-[#004d5e] to-[#005566] text-white overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
        ></motion.div>
        <motion.div 
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2"
        ></motion.div>
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          {/* Logo Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-12"
          >
            <div className="w-[280px] h-[150px]">
              <Group1171275753 />
            </div>
          </motion.div>

          {/* Three Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-12">
            {/* Column 1: Navigation */}
            <div className="space-y-4">
              <h3 className="font-['Plus_Jakarta_Sans',sans-serif] text-lg mb-6 text-white/90">
                Navigate
              </h3>
              <nav className="space-y-3">
                {['Home', 'About', 'Services', 'Why Work with Me', 'Blog', 'Contact'].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                    className="block text-white/70 hover:text-white hover:translate-x-1 transition-all duration-300 font-['Plus_Jakarta_Sans',sans-serif]"
                  >
                    {item}
                  </a>
                ))}
              </nav>
            </div>

            {/* Column 2: Contact Information */}
            <div className="space-y-4">
              <h3 className="font-['Plus_Jakarta_Sans',sans-serif] text-lg mb-6 text-white/90">
                Get in Touch
              </h3>
              <div className="space-y-4">
                <a
                  href="tel:123-456-7890"
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors duration-300 group"
                >
                  <div className="p-2 bg-white/10 rounded-lg group-hover:bg-white/20 transition-colors">
                    <Phone className="size-4" />
                  </div>
                  <span className="font-['Plus_Jakarta_Sans',sans-serif]">(123) 456-7890</span>
                </a>

                <a
                  href="mailto:hello@example.ai"
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors duration-300 group"
                >
                  <div className="p-2 bg-white/10 rounded-lg group-hover:bg-white/20 transition-colors">
                    <Mail className="size-4" />
                  </div>
                  <span className="font-['Plus_Jakarta_Sans',sans-serif]">hello@bloomtime.ai</span>
                </a>

                <div className="pt-2">
                  <p className="text-white/60 font-['Plus_Jakarta_Sans',sans-serif] text-sm leading-relaxed">
                    Lorem Ipsum Dolor, Sit Amet 2340<br />
                    City, State, ZIP
                  </p>
                </div>

                <a href="#contact" className="mt-4 bg-white text-[#004d5e] px-6 py-2.5 rounded-full hover:bg-white/90 transition-all duration-300 hover:shadow-lg font-['Plus_Jakarta_Sans',sans-serif] inline-block">
                  Schedule a Call
                </a>
              </div>
            </div>

            {/* Column 3: Social & Newsletter */}
            <div className="space-y-4">
              <h3 className="font-['Plus_Jakarta_Sans',sans-serif] text-lg mb-6 text-white/90">
                Connect with Me
              </h3>
              <div className="space-y-4">
                {/* Social Links */}
                <div className="flex gap-3">
                  {[
                    { icon: Linkedin, label: 'LinkedIn', url: 'https://www.linkedin.com' },
                    { icon: Twitter, label: 'Twitter', url: 'https://twitter.com' },
                    { icon: Youtube, label: 'YouTube', url: 'https://www.youtube.com' },
                  ].map(({ icon: Icon, label, url }) => (
                    <a
                      key={label}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="p-3 bg-white/10 rounded-lg hover:bg-white/20 hover:scale-110 transition-all duration-300 group"
                    >
                      <Icon className="size-5 text-white/70 group-hover:text-white transition-colors" />
                    </a>
                  ))}
                </div>

                {/* Newsletter Signup */}
                <div className="pt-4">
                  <p className="text-white/80 font-['Plus_Jakarta_Sans',sans-serif] text-sm mb-3">
                    Stay updated with insights
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      placeholder="Your email"
                      className="flex-1 px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-white/40 transition-colors font-['Plus_Jakarta_Sans',sans-serif] text-sm"
                    />
                    <button className="px-5 py-2.5 bg-white text-[#004d5e] rounded-lg hover:bg-white/90 transition-colors font-['Plus_Jakarta_Sans',sans-serif]">
                      Join
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-white/50 text-sm font-['Plus_Jakarta_Sans',sans-serif]">
              © 2025 Dayna J. Campbell. All rights reserved.
            </p>

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-white/50 hover:text-white/80 transition-colors font-['Plus_Jakarta_Sans',sans-serif]"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Credits */}
            <p className="text-white/40 text-xs font-['Plus_Jakarta_Sans',sans-serif]">
              Designed & Developed with ❤️ by Katalyst CRM
            </p>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute bottom-8 right-8 p-3 bg-white text-[#004d5e] rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 group"
        aria-label="Back to top"
      >
        <ArrowUp className="size-5 group-hover:-translate-y-1 transition-transform" />
      </button>
    </footer>
  );
}