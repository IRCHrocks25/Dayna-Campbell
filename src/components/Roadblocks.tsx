import { Sparkles } from "lucide-react";
import img873983 from "figma:asset/daccb63ca2194fe918d13a848f57148d27206835.png";
import { img873982 } from "../imports/svg-5qbxy";

export function Roadblocks() {
  const roadblocks = [
    {
      problem: '"We Keep Starting Initiatives That Go Nowhere."',
      description: "They believe growth starts from within. Whether in business or life, Kaene & Alessia guide others through chasing inner shifts that lead to real-world breakthroughs.",
      solution: "Execution Over Experimentation",
      solutionDescription: "Deliver projects that launch and finish – with results your team can see, measure, and celebrate."
    },
    {
      problem: '"We\'re Drowning In Software We Barely Use."',
      solution: "Strategy First Systems"
    },
    {
      problem: '"My Team Thinks AI Will Eliminate Their Jobs."',
      solution: "Empowerment, Not Replacement"
    },
    {
      problem: '"I\'m So Buried In Operations I Can\'t Think Strategically."',
      solution: "Strategic Breathing Room"
    }
  ];

  return (
    <section className="relative py-16 lg:py-24 px-4 lg:px-12 overflow-hidden bg-gradient-to-r from-[#000000] to-[#000000]">
      {/* Gradient Blur Effect */}
      <div className="absolute h-[899px] left-1/2 top-[977px] translate-x-[-50%] w-[2216px]">
        <div className="absolute inset-[-40.71%_-16.52%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2948 1631">
            <g filter="url(#filter0_f_3_1691)">
              <ellipse cx="1474" cy="815.5" fill="url(#paint0_linear_3_1691)" rx="1108" ry="449.5" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1631" id="filter0_f_3_1691" width="2948" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_3_1691" stdDeviation="183" />
              </filter>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_3_1691" x1="649.413" x2="2054.48" y1="246.719" y2="516.567">
                <stop stopColor="#009688" />
                <stop offset="1" stopColor="#42A5F5" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Upper Layer Accent - Blue Glow at Top */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-full max-w-[1400px] h-full">
        <div className="absolute inset-0">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1400 1200">
            <g filter="url(#filter_top_accent)">
              <ellipse cx="700" cy="-200" fill="url(#paint_top_accent)" rx="900" ry="700" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1400" id="filter_top_accent" width="1800" x="-100" y="-200">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_top" stdDeviation="150" />
              </filter>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint_top_accent" x1="350" x2="1050" y1="-200" y2="500">
                <stop stopColor="#1E3A8A" />
                <stop offset="1" stopColor="#0EA5E9" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Blue Accent Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-transparent to-transparent"></div>

      {/* Background Image with Mask */}
      <div className="absolute contents left-[-0.03px] top-[0.34px]">
        <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-0 top-[0.41px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "1919.5", "--transform-inner-height": "1920" } as React.CSSProperties}>
          <div className="flex-none rotate-[90deg]">
            <div className="h-[1920px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.028px_-0.064px] mask-size-[1920px_1747.59px] relative w-[1919.53px]" style={{ maskImage: `url('${img873982}')` }}>
              <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={img873983} />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="text-white/80 mb-3 lg:mb-4 text-lg lg:text-xl" style={{ fontFamily: 'Georgia, serif' }}>
            Roadblocks aren't stop signs. They're redirects.
          </p>
          <h2 className="text-white leading-tight text-4xl lg:text-6xl">
            <span className="italic block mb-1" style={{ fontFamily: 'Georgia, serif' }}>
              The Real Obstacles{" "}
            </span>
            <span className="block" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
              And What They're Actually Telling You
            </span>
          </h2>
        </div>

        {/* Two Column Headers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8 lg:mb-10">
          <div className="text-center lg:text-left">
            <h3 className="text-white text-xl lg:text-2xl" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
              What's Really Happening
            </h3>
          </div>
          <div className="text-center lg:text-left">
            <h3 className="text-white text-xl lg:text-2xl" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
              What Becomes Real Instead
            </h3>
          </div>
        </div>

        {/* Roadblock Items */}
        <div className="space-y-6 lg:space-y-5">
          {roadblocks.map((item, index) => (
            <div key={index}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8">
                {/* Problem Pill */}
                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-full pl-4 pr-2 py-2.5 hover:bg-white/15 transition-all duration-300">
                  <Sparkles className="w-5 h-5 text-rose-300 flex-shrink-0" fill="currentColor" />
                  <p className="text-white flex-1 text-base lg:text-lg" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                    {item.problem}
                  </p>
                  <div className="w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-gradient-to-br from-rose-400 to-rose-500 flex items-center justify-center flex-shrink-0">
                    <div className="w-3 h-3 rounded-full bg-white"></div>
                  </div>
                </div>

                {/* Solution Pill */}
                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-full pl-4 pr-2 py-2.5 hover:bg-white/15 transition-all duration-300">
                  <Sparkles className="w-5 h-5 text-cyan-300 flex-shrink-0" fill="currentColor" />
                  <p className="text-white flex-1 text-base lg:text-lg" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                    {item.solution}
                  </p>
                  <div className="w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center flex-shrink-0">
                    <div className="w-3 h-3 rounded-full bg-white"></div>
                  </div>
                </div>
              </div>

              {/* Extended Description for First Item */}
              {index === 0 && item.solutionDescription && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 mt-4">
                  <div className="lg:pr-4">
                    <p className="text-white/70 pl-2 lg:pl-4 text-base lg:text-lg" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                      {item.description}
                    </p>
                  </div>
                  <div className="lg:pl-4">
                    <p className="text-white/70 pl-2 lg:pl-4 text-base lg:text-lg" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                      {item.solutionDescription}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12 lg:mt-16">
          <button className="px-8 lg:px-10 py-3 lg:py-3.5 bg-white text-blue-900 rounded-full hover:shadow-xl hover:shadow-white/20 transition-all duration-300 hover:scale-105 text-base lg:text-lg" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
            Book Your Discovery Call Today
          </button>
        </div>
      </div>
    </section>
  );
}