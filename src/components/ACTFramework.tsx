import { motion } from "framer-motion";
import ACTDiagram from "../imports/Group1171275754";

export function ACTFramework() {
  const phases = [
    {
      number: "One",
      title: "Assess",
      color: "#00CD99",
      description: "We start by mapping reality – not the version you present to investors, but the actual day-to-day operations. We identify opportunities, diagnose inefficiencies, and clarify goals. Critically, we uncover opportunities hiding that you haven't spotted yet.",
      outcome: "You'll finish this phase knowing exactly where you stand – strengths, gaps, blind spots, and hidden gold mines."
    },
    {
      number: "Two",
      title: "Create",
      color: "#14A0C1",
      description: "This is where strategy meets reality. We design a custom roadmap tailored to your team's capacity, your budget, and your timeline. No cookie-cutter templates. No overwhelming timelines. Just a clear, actionable plan that you can actually execute.",
      outcome: "You'll have a blueprint that's ambitious yet achievable – built for where you're going, not just where you are."
    },
    {
      number: "Three",
      title: "Transform",
      color: "#FF6F61",
      description: "Most consultants stop at the plan. I stay through implementation. We build, we test, we train your team, and we optimize until it works seamlessly. This is where transformation actually happens – not in a deck, but in daily operations.",
      outcome: "You'll have systems that run themselves, a team that trusts the process, and measurable results you can track."
    }
  ];

  return (
    <section className="relative bg-[#00040d] py-16 lg:py-24 overflow-hidden">
      {/* Animated background orbs */}
      <motion.div 
        className="absolute top-20 right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-20 left-20 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.2, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <p className="font-['Plus_Jakarta_Sans',sans-serif] text-[#FF8A80] uppercase tracking-[0.3em] lg:tracking-[0.4em] mb-6 text-sm lg:text-base" style={{ fontWeight: 400 }}>
            THE ACT FRAMEWORK
          </p>
          <h2 className="mb-4 lg:mb-6">
            <span className="font-['Plus_Jakarta_Sans',sans-serif] text-white block" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: '1.2', fontWeight: 400 }}>
              Simple enough to follow.
            </span>
            <span className="font-['Lora',serif] italic text-white block" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: '1.2' }}>
              Powerful enough to transform.
            </span>
          </h2>
          <p className="font-['Plus_Jakarta_Sans',sans-serif] text-white/80 max-w-[800px] mx-auto mb-3" style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', lineHeight: '1.5', fontWeight: 400 }}>
            When you're overwhelmed, the last thing you need is another complicated process.
          </p>
          <p className="font-['Plus_Jakarta_Sans',sans-serif] text-white/60 max-w-[900px] mx-auto" style={{ fontSize: 'clamp(0.875rem, 1.5vw, 1rem)', lineHeight: '1.6', fontWeight: 400 }}>
            The ACT System cuts through noise with three clear phases that meet you where you are and move you where you want to go.
          </p>
        </motion.div>

        {/* Main Content - Figma Diagram - Hidden on mobile, shown on tablet+ */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-[900px] mx-auto hidden md:block"
        >
          <div className="relative w-full" style={{ paddingBottom: '51.57%' }}>
            <div className="absolute inset-0">
              <ACTDiagram />
            </div>
          </div>
        </motion.div>

        {/* Mobile-Friendly Card Layout - Visible on mobile only */}
        <div className="md:hidden space-y-6 mb-12">
          {phases.map((phase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
            >
              {/* Phase Number Badge */}
              <div className="flex items-center gap-4 mb-4">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl"
                  style={{ 
                    backgroundColor: phase.color,
                    fontWeight: 700,
                    fontFamily: 'Plus Jakarta Sans, sans-serif'
                  }}
                >
                  {index + 1}
                </div>
                <div>
                  <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Phase {phase.number}</p>
                  <h3 
                    className="font-['Plus_Jakarta_Sans',sans-serif] text-2xl"
                    style={{ fontWeight: 600, color: phase.color }}
                  >
                    {phase.title}
                  </h3>
                </div>
              </div>
              
              <p className="font-['Plus_Jakarta_Sans',sans-serif] text-white/80 text-sm leading-relaxed mb-3" style={{ fontWeight: 400 }}>
                {phase.description}
              </p>
              <p className="font-['Plus_Jakarta_Sans',sans-serif] text-white text-sm leading-relaxed" style={{ fontWeight: 500 }}>
                {phase.outcome}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Detailed Descriptions Below - For Desktop */}
        <div className="mt-16 lg:mt-20 space-y-10 lg:space-y-12 max-w-[900px] mx-auto hidden md:block">
          {phases.map((phase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="space-y-3"
            >
              <h3 
                className="font-['Plus_Jakarta_Sans',sans-serif]"
                style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 600, color: phase.color }}
              >
                Phase {phase.number}: {phase.title}
              </h3>
              <p className="font-['Plus_Jakarta_Sans',sans-serif] text-white/80" style={{ fontSize: 'clamp(0.938rem, 1.5vw, 1.063rem)', lineHeight: '1.6', fontWeight: 400 }}>
                {phase.description}
              </p>
              <p className="font-['Plus_Jakarta_Sans',sans-serif] text-white" style={{ fontSize: 'clamp(0.938rem, 1.5vw, 1.063rem)', lineHeight: '1.6', fontWeight: 500 }}>
                {phase.outcome}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}