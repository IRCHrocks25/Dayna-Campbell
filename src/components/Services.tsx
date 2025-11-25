import { motion } from 'motion/react';
import { Sparkles, TrendingUp, Users } from 'lucide-react';
import backgroundImage from 'figma:asset/5fe82ec06d49fb3f1f68953f70ac610d38e24676.png';
import firstCardBg from 'figma:asset/84667eafbef85e74fd2961bdfd69a79d40c21bf2.png';

export function Services() {
  const services = [
    {
      tag: "GET YOUR TEAM UNSTUCK - FAST.",
      title: "AI Power Hour",
      description: "If your people are intimidated by AI or wasting hours on tasks a tool could handle in minutes, this workshop skips past everything. In one focused session, they'll learn how to find the right tools, ask AI smarter questions, and start using AI confidently, practically, and immediately.",
      overlayGradient: "from-teal-600/60 via-cyan-600/40 to-transparent",
      accentColor: "from-teal-500 to-cyan-600",
      icon: Sparkles,
      bgImage: firstCardBg,
      link: "#ai-power-hour",
    },
    {
      tag: "FIND OUT WHAT'S ACTUALLY POSSIBLE - THEN PRIORITIZE WHAT MATTERS MOST.",
      title: "AI Opportunity Assessment",
      description: "If you're curious about AI but not sure where the biggest wins are hiding, this is the assessment that gives you answers fast. You'll map your operations, spot the opportunities, and walk away with a clear roadmap - customized intelligence based on your business, your goals, your reality.",
      overlayGradient: "from-cyan-600/60 via-blue-600/40 to-transparent",
      accentColor: "from-cyan-500 to-blue-600",
      icon: TrendingUp,
      badge: true,
      bgImage: "https://images.unsplash.com/photo-1579389083175-247ef703006f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBlb3BsZSUyMGNvbGxhYm9yYXRpb24lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MzU1MDExMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      link: "#ai-opportunity-assessment",
    },
    {
      tag: "YOUR STRATEGIC AI PARTNER - WITHOUT THE EXECUTIVE SALARY.",
      title: "Fractional AI Officer",
      description: "When you're ready to integrate AI across your operations but lack the C-suite bandwidth or expertise internally, I step in as your part-time Chief AI Officer. I set strategy, manage implementation, coordinate with your team and vendors, and keep everything on track.",
      overlayGradient: "from-slate-700/60 via-slate-600/40 to-transparent",
      accentColor: "from-slate-600 to-cyan-700",
      icon: Users,
      bgImage: "https://images.unsplash.com/photo-1762341118883-13bbd9d79927?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGV4ZWN1dGl2ZSUyMG9mZmljZXxlbnwxfHx8fDE3NjM1NTAxMTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      link: "#fractional-ai-officer",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <section 
      id="services"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50/98 via-white/96 to-cyan-50/98"></div>
      
      {/* Subtle animated orbs */}
      <motion.div 
        className="absolute top-20 right-20 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute bottom-20 left-20 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="relative mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <motion.div 
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-20 lg:mb-24"
        >
          {/* Premium badge */}
          <motion.div 
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500/10 via-teal-500/10 to-blue-500/10 border border-cyan-500/20 mb-8 backdrop-blur-sm"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-4 h-4 text-cyan-600" />
            </motion.div>
            <span className="bg-gradient-to-r from-cyan-600 via-teal-600 to-blue-600 bg-clip-text text-transparent tracking-[0.3em] text-xs lg:text-sm" style={{ fontWeight: 700 }}>
              PREMIUM SERVICES
            </span>
          </motion.div>

          {/* Heading with gradient text */}
          <div className="mb-8">
            <motion.h2 
              className="text-5xl sm:text-6xl lg:text-7xl mb-4 leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent" style={{ fontFamily: 'Georgia, serif', fontWeight: 400 }}>
                Your Vision. Our Blueprint.
              </span>
            </motion.h2>
            <motion.p 
              className="text-4xl sm:text-5xl lg:text-6xl italic leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-teal-600 bg-clip-text text-transparent" style={{ fontFamily: 'Georgia, serif' }}>
                Measurable Results.
              </span>
            </motion.p>
          </div>

          {/* Animated separator */}
          <motion.div 
            className="flex items-center justify-center gap-4 mt-10"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.div 
              className="h-[2px] w-32 bg-gradient-to-r from-transparent via-cyan-400 to-cyan-400"
              initial={{ width: 0 }}
              whileInView={{ width: 128 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
            ></motion.div>
            <motion.div 
              className="w-3 h-3 rounded-full bg-gradient-to-r from-cyan-400 to-teal-400"
              animate={{ 
                scale: [1, 1.3, 1],
                boxShadow: [
                  "0 0 0 0 rgba(34, 211, 238, 0.4)",
                  "0 0 0 10px rgba(34, 211, 238, 0)",
                  "0 0 0 0 rgba(34, 211, 238, 0)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            ></motion.div>
            <motion.div 
              className="h-[2px] w-32 bg-gradient-to-l from-transparent via-teal-400 to-teal-400"
              initial={{ width: 0 }}
              whileInView={{ width: 128 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
            ></motion.div>
          </motion.div>
        </motion.div>

        {/* Service Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div 
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  y: -12,
                  transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
                }}
                className="group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.25)] transition-all duration-500"
              >
                {/* Background Image */}
                <div className="absolute inset-0 overflow-hidden">
                  <motion.div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${service.bgImage})` }}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  ></motion.div>
                </div>
                
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${service.overlayGradient} transition-opacity duration-500 group-hover:opacity-90`}></div>
                
                {/* Glassmorphic overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>

                {/* Card Content */}
                <div className="aspect-square relative p-0 flex flex-col justify-between">
                  
                  {/* Top Icon Badge */}
                  <div className="p-8">
                    <motion.div 
                      className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${service.accentColor} shadow-xl`}
                      whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className="w-7 h-7 text-white" strokeWidth={2.5} />
                    </motion.div>
                  </div>

                  {/* Bottom Content */}
                  <motion.div 
                    className="p-8 lg:p-9"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <span className="text-white/90 tracking-[0.2em] text-[9px] uppercase mb-4 block leading-tight backdrop-blur-sm" style={{ fontWeight: 700, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                      {service.tag}
                    </span>
                    <h3 className="text-white mb-4 leading-[1.1]" style={{ fontSize: 'clamp(1.875rem, 4vw, 2.5rem)', fontFamily: 'Georgia, serif', fontWeight: 700, textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
                      {service.title}
                    </h3>
                    <p className="text-white/95 leading-relaxed mb-6 line-clamp-3 backdrop-blur-sm" style={{ fontSize: 'clamp(0.875rem, 1.2vw, 1rem)', fontWeight: 500, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                      {service.description}
                    </p>
                  
                    {/* Premium Button */}
                    <motion.a 
                      href={service.link}
                      className={`group/btn inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-slate-900 transition-all duration-300 cursor-pointer shadow-xl hover:shadow-2xl relative overflow-hidden`}
                      style={{ fontWeight: 600 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Button gradient background on hover */}
                      <motion.div 
                        className={`absolute inset-0 bg-gradient-to-r ${service.accentColor} opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300`}
                        initial={{ x: "-100%" }}
                        whileHover={{ x: 0 }}
                        transition={{ duration: 0.3 }}
                      ></motion.div>
                      <span className="relative z-10 group-hover/btn:text-white transition-colors duration-300">Learn More</span>
                      <motion.svg 
                        className="w-4 h-4 relative z-10 group-hover/btn:text-white transition-colors duration-300" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </motion.svg>
                    </motion.a>
                  </motion.div>
                </div>

                {/* Animated border glow on hover */}
                <motion.div 
                  className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  style={{
                    background: `linear-gradient(135deg, transparent 0%, ${index === 0 ? 'rgba(20, 184, 166, 0.3)' : index === 1 ? 'rgba(6, 182, 212, 0.3)' : 'rgba(71, 85, 105, 0.3)'} 100%)`,
                    filter: 'blur(20px)',
                  }}
                ></motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA with animation */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-gradient-to-r from-cyan-600 via-blue-600 to-teal-600 text-white shadow-2xl hover:shadow-[0_20px_60px_-10px_rgba(6,182,212,0.5)] transition-all duration-500 relative overflow-hidden group"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            style={{ fontWeight: 600 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-teal-600 via-blue-600 to-cyan-600"
              initial={{ x: "100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.5 }}
            ></motion.div>
            <span className="relative z-10 text-lg">Transform Your Business Today</span>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </motion.div>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}