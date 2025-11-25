import celebrationImage from "figma:asset/ba4759ac9f06253beb8f3e2e0a4e407639a283d3.png";
import svgPaths from "../imports/svg-vvp8p3fxci";

export function BloomTimeCTA() {
  return (
    <section id="contact" className="relative bg-gradient-to-br from-[#006680] via-[#008ba3] to-[#00a3b8] overflow-hidden">
      {/* Curved wave decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        {/* Curved wave pattern - multiple layers */}
        <div className="absolute -left-[25%] top-0 w-[70%] h-full opacity-40">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1074 1458">
            <path d={svgPaths.p3c0e1d00} fill="url(#paint0_wave1)" opacity="0.7" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_wave1" x1="-519.623" x2="1174.02" y1="-449.55" y2="-393.694">
                <stop stopColor="#004d5e" />
                <stop offset="1" stopColor="#006177" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        <div className="absolute -left-[20%] top-0 w-[65%] h-full opacity-35">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1074 1458">
            <path d={svgPaths.p3c0e1d00} fill="url(#paint0_wave2)" opacity="0.8" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_wave2" x1="-519.623" x2="1174.02" y1="-449.55" y2="-393.694">
                <stop stopColor="#005566" />
                <stop offset="1" stopColor="#007a8c" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        <div className="absolute -left-[15%] top-0 w-[60%] h-full opacity-30">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1074 1458">
            <path d={svgPaths.p3c0e1d00} fill="url(#paint0_wave3)" opacity="0.9" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_wave3" x1="-519.623" x2="1174.02" y1="-449.55" y2="-393.694">
                <stop stopColor="#006177" />
                <stop offset="1" stopColor="#008ba3" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <div className="relative max-w-[1400px] mx-auto">
        <div className="flex items-center min-h-[500px] lg:min-h-[550px]">
          {/* Left Content */}
          <div className="relative z-10 w-full lg:w-[55%] py-20 lg:py-24 px-6 sm:px-8 lg:px-12 xl:px-16">
            <div className="max-w-[580px] space-y-6 lg:space-y-7">
              {/* Main Heading */}
              <h2 className="text-white space-y-2">
                <span className="font-['Plus_Jakarta_Sans',sans-serif] block" style={{ fontSize: 'clamp(2.75rem, 5.5vw, 4rem)', lineHeight: '1.05', fontWeight: 400 }}>
                  It's Bloom Time
                </span>
                <span className="font-['Plus_Jakarta_Sans',sans-serif] block" style={{ fontSize: 'clamp(1.125rem, 2.2vw, 1.5rem)', lineHeight: '1.3', fontWeight: 300 }}>
                  for your business, your team, and the world around you.
                </span>
              </h2>

              {/* Subheading in italic */}
              <p className="font-['Lora',serif] italic text-white/95" style={{ fontSize: 'clamp(1.25rem, 2.4vw, 1.625rem)', lineHeight: '1.4', fontWeight: 400 }}>
                The only question is: are you ready?
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 lg:gap-5 pt-3">
                <a href="#contact" className="bg-white text-[#006680] px-7 lg:px-8 py-3 lg:py-3.5 rounded-full hover:bg-gray-50 hover:scale-105 transition-all duration-300 hover:shadow-xl shadow-lg whitespace-nowrap text-center">
                  <span className="font-['Plus_Jakarta_Sans',sans-serif]" style={{ fontSize: 'clamp(0.875rem, 1.3vw, 1rem)', fontWeight: 600 }}>
                    Book Your Discovery Call Today
                  </span>
                </a>

                <a href="#free-scorecard" className="bg-transparent text-white border-2 border-white px-7 lg:px-8 py-3 lg:py-3.5 rounded-full hover:bg-white/15 hover:scale-105 transition-all duration-300 hover:shadow-lg whitespace-nowrap text-center">
                  <span className="font-['Plus_Jakarta_Sans',sans-serif]" style={{ fontSize: 'clamp(0.875rem, 1.3vw, 1rem)', fontWeight: 600 }}>
                    Get Your Free Scorecard
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Image - Improved positioning and blend */}
        <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[50%] pointer-events-none z-20">
          <div className="relative w-full h-full">
            <img 
              src={celebrationImage} 
              alt="Successful business team celebrating" 
              className="w-full h-full object-cover object-center-right"
            />
            {/* Lighter gradient blend overlay - only blends the left edge */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#008ba3] from-0% via-[#008ba3]/40 via-15% via-[#008ba3]/15 via-30% to-transparent to-45%"></div>
          </div>
        </div>
      </div>
    </section>
  );
}