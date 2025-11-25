import { Sparkles, TrendingUp, Zap } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "figma:asset/f23838ed903e02603ed0692e2210e7c21776e7eb.png";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <motion.img 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          src={heroImage} 
          alt="" 
          className="w-full h-full object-cover object-[center_20%] md:object-center"
        />
        {/* Dark gradient overlay for better text readability on mobile */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/50 to-slate-900/70 md:bg-gradient-to-r md:from-slate-900/50 md:via-slate-900/30 md:to-transparent"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-12 pt-28 lg:pt-40 pb-12 lg:pb-20">
        <div className="flex items-center min-h-[calc(100vh-7rem)] lg:min-h-[calc(100vh-10rem)]">
          {/* Text Content - Single Column */}
          <div className="space-y-6 lg:space-y-8 max-w-3xl">
            {/* Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-white/90 text-sm">AI-Powered Business Transformation</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h1 className="text-white mb-3 lg:mb-4" style={{ 
                fontSize: 'clamp(2rem, 7vw, 4rem)',
                lineHeight: '1.1',
                fontWeight: 700,
                background: 'linear-gradient(to right, #ffffff, #a5f3fc)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                Your business is ready to bloom.
              </h1>
              <h2 className="text-white/90" style={{ 
                fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
                lineHeight: '1.3',
                fontWeight: 500
              }}>
                Let's make sure you are too.
              </h2>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-white/80 max-w-xl leading-relaxed" 
              style={{ 
                fontSize: 'clamp(1rem, 2vw, 1.125rem)',
              }}
            >
              I help visionary leaders and forward-thinking teams turn AI from intimidation into invitation, building systems that work for you while your team thrives alongside them.
            </motion.p>

            {/* Stats Cards */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="grid grid-cols-3 gap-3 lg:gap-4 py-2 max-w-2xl"
            >
              <motion.div 
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-3 lg:p-4 hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-cyan-400 mb-1" style={{ fontSize: 'clamp(1.25rem, 3vw, 1.75rem)', fontWeight: 700 }}>10+</div>
                <div className="text-white/70 text-xs lg:text-sm">Hours Saved</div>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-3 lg:p-4 hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-cyan-400 mb-1 flex items-center gap-1" style={{ fontSize: 'clamp(1.25rem, 3vw, 1.75rem)', fontWeight: 700 }}>
                  <TrendingUp className="w-5 h-5 lg:w-6 lg:h-6" />
                </div>
                <div className="text-white/70 text-xs lg:text-sm">Profitability</div>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-3 lg:p-4 hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-cyan-400 mb-1 flex items-center gap-1" style={{ fontSize: 'clamp(1.25rem, 3vw, 1.75rem)', fontWeight: 700 }}>
                  <Zap className="w-5 h-5 lg:w-6 lg:h-6" />
                </div>
                <div className="text-white/70 text-xs lg:text-sm">Fast Results</div>
              </motion.div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-3 lg:gap-4 pt-2 lg:pt-4"
            >
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                href="#contact" 
                className="group relative px-7 lg:px-9 py-3 lg:py-4 text-sm lg:text-base bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full text-white transition-all duration-300 shadow-xl shadow-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-500/50 text-center" 
                style={{ fontWeight: 600 }}
              >
                <span className="relative z-10">Book Your Discovery Call</span>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                href="#free-scorecard" 
                className="px-7 lg:px-9 py-3 lg:py-4 text-sm lg:text-base bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full hover:bg-white/20 hover:border-white/30 transition-all duration-300 text-center" 
                style={{ fontWeight: 500 }}
              >
                Get Free Scorecard
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}