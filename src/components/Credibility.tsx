import { motion } from "framer-motion";

export function Credibility() {
  const cards = [
    {
      title: "High-Level Strategic Credentials",
      description: "MBA in Marketing and MSc in International Real Estate, complemented by advanced AI consulting training with industry Rockstar."
    },
    {
      title: "Human-Centered Change",
      description: "Every transformation begins with people. My background in leadership and communication coaching helps teams embrace AI with curiosity and confidence—ensuring innovation and human potential thrive together."
    },
    {
      title: "Client Confidence",
      description: "Partnered with visionary companies, including IG Biosciences and Fondee LLC, demonstrating a capacity for identifying operational bottlenecks and delivering actionable solutions."
    },
    {
      title: "20+ years of Strategic Consulting",
      description: "Real-world experience solving real-world problems across international business, operations, and sales."
    }
  ];

  return (
    <section className="relative bg-white py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-12">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <div className="text-orange-400 tracking-[0.2em] mb-4 lg:mb-6" style={{ fontSize: 'clamp(0.75rem, 2vw, 0.875rem)', fontWeight: 500 }}>
            CREDIBILITY
          </div>
          <h2 className="text-slate-800 mb-2" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 400, lineHeight: '1.3' }}>
            Experience rooted in reinvention.
          </h2>
          <h3 className="text-slate-600 italic" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 400, lineHeight: '1.3' }}>
            Expertise built through transformation.
          </h3>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative bg-white border-2 border-teal-500/30 rounded-2xl p-6 lg:p-8 hover:border-teal-500 transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/10"
            >
              {/* Corner decorations */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-teal-500 rounded-tl-2xl"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-teal-500 rounded-bl-2xl"></div>
              
              <h4 className="text-teal-600 mb-4" style={{ fontSize: 'clamp(1.125rem, 2.5vw, 1.25rem)', fontWeight: 600, lineHeight: '1.3' }}>
                {card.title}
              </h4>
              <p className="text-slate-600 leading-relaxed" style={{ fontSize: 'clamp(0.875rem, 2vw, 0.9375rem)' }}>
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}