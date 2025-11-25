export function Statistics() {
  return (
    <section className="relative py-16 lg:py-24 px-4 lg:px-12 bg-gradient-to-br from-slate-50 to-cyan-50/30">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="text-cyan-600 tracking-[0.3em] mb-3 lg:mb-4" style={{ fontSize: 'clamp(0.65rem, 1.5vw, 0.75rem)', fontWeight: 600 }}>
            STATISTICS
          </div>
          <h2 className="text-slate-800 mb-2" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 400, lineHeight: '1.3' }}>
            The Numbers Don't Lie:
          </h2>
          <h3 className="text-slate-700 italic" style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)', fontWeight: 400, lineHeight: '1.3' }}>
            What's Really at Stake
          </h3>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Card 1 - 18 Hours */}
          <div className="relative bg-gradient-to-br from-blue-50 to-cyan-50/50 p-8 lg:p-10 rounded-2xl group hover:shadow-xl transition-all duration-300">
            {/* Decorative Corners */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-cyan-400"></div>
            <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-cyan-400"></div>
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-cyan-400"></div>
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-cyan-400"></div>

            <div className="text-center">
              <div className="text-cyan-600 mb-3" style={{ fontSize: 'clamp(3.5rem, 8vw, 5rem)', fontWeight: 300, lineHeight: '1' }}>
                18
              </div>
              <div className="text-cyan-600 mb-4 lg:mb-6" style={{ fontSize: 'clamp(0.875rem, 2vw, 1rem)', fontWeight: 500 }}>
                hours lost every week.
              </div>
              <p className="text-slate-600 leading-relaxed" style={{ fontSize: 'clamp(0.813rem, 1.8vw, 0.875rem)' }}>
                That's how much time the average leader spends burned in admin tasks—instead of learning growth.
              </p>
            </div>
          </div>

          {/* Card 2 - 70% */}
          <div className="relative bg-gradient-to-br from-emerald-50 to-green-50/50 p-8 lg:p-10 rounded-2xl group hover:shadow-xl transition-all duration-300">
            {/* Decorative Corners */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-emerald-400"></div>
            <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-emerald-400"></div>
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-emerald-400"></div>
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-emerald-400"></div>

            <div className="text-center">
              <div className="text-emerald-600 mb-3" style={{ fontSize: 'clamp(3.5rem, 8vw, 5rem)', fontWeight: 300, lineHeight: '1' }}>
                70%
              </div>
              <div className="text-emerald-600 mb-4 lg:mb-6" style={{ fontSize: 'clamp(0.875rem, 2vw, 1rem)', fontWeight: 500 }}>
                lower risk of failure.
              </div>
              <p className="text-slate-600 leading-relaxed" style={{ fontSize: 'clamp(0.813rem, 1.8vw, 0.875rem)' }}>
                Companies that partner with a strategic succeed where most DIY projects fail.
              </p>
            </div>
          </div>

          {/* Card 3 - 40% */}
          <div className="relative bg-gradient-to-br from-teal-50 to-cyan-50/50 p-8 lg:p-10 rounded-2xl group hover:shadow-xl transition-all duration-300">
            {/* Decorative Corners */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-teal-400"></div>
            <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-teal-400"></div>
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-teal-400"></div>
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-teal-400"></div>

            <div className="text-center">
              <div className="text-teal-600 mb-3" style={{ fontSize: 'clamp(3.5rem, 8vw, 5rem)', fontWeight: 300, lineHeight: '1' }}>
                40%
              </div>
              <div className="text-teal-600 mb-4 lg:mb-6" style={{ fontSize: 'clamp(0.875rem, 2vw, 1rem)', fontWeight: 500 }}>
                more productive. 50% more profitable.
              </div>
              <p className="text-slate-600 leading-relaxed" style={{ fontSize: 'clamp(0.813rem, 1.8vw, 0.875rem)' }}>
                Businesses that integrate AI strategically code smarter, faster, and with less stress.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
