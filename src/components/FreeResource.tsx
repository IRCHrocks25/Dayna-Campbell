import tabletMockup from "figma:asset/a4d48b57713c062f56fd06a65fb4a624551aeb01.png";
import { Check } from "lucide-react";

export function FreeResource() {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 via-gray-100 to-slate-100 py-16 lg:py-24 overflow-hidden">
      {/* Subtle decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-100/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-100/30 rounded-full blur-3xl"></div>

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side - Tablet Mockup */}
          <div className="relative order-2 lg:order-1">
            <div className="relative max-w-[600px] mx-auto lg:mx-0">
              {/* Floating shadow effect */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-4/5 h-8 bg-gradient-to-r from-transparent via-gray-400/30 to-transparent blur-xl"></div>
              
              {/* Tablet Image */}
              <img 
                src={tabletMockup} 
                alt="AI Readiness Scorecard on tablet" 
                className="relative z-10 w-full h-auto drop-shadow-2xl transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="order-1 lg:order-2 space-y-6 lg:space-y-8">
            {/* Tag */}
            <div className="inline-block">
              <span className="font-['Plus_Jakarta_Sans',sans-serif] text-[#FF8A80] uppercase tracking-[0.3em] text-xs lg:text-sm" style={{ fontWeight: 600 }}>
                FREE RESOURCE
              </span>
            </div>

            {/* Heading */}
            <h2 className="space-y-1">
              <span className="font-['Lora',serif] italic text-[#4a5568] block" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: '1.2' }}>
                Start here{" "}
              </span>
              <span className="font-['Plus_Jakarta_Sans',sans-serif] text-[#2c3e50] block" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: '1.2', fontWeight: 400 }}>
                if you're not sure where to start.
              </span>
            </h2>

            {/* Description */}
            <p className="font-['Plus_Jakarta_Sans',sans-serif] text-[#4a5568] max-w-[550px]" style={{ fontSize: 'clamp(1rem, 1.5vw, 1.125rem)', lineHeight: '1.6', fontWeight: 400 }}>
              Most leaders know they should be doing something with AI. They're just not sure what, when, or how. This free assessment removes the guesswork.
            </p>

            {/* Checkmark Item */}
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-[#FF8A80] to-[#FF6F61] flex items-center justify-center mt-1">
                <Check className="w-4 h-4 text-white" strokeWidth={3} />
              </div>
              <div>
                <p className="font-['Plus_Jakarta_Sans',sans-serif] text-[#2c3e50]" style={{ fontSize: 'clamp(1rem, 1.5vw, 1.125rem)', lineHeight: '1.5', fontWeight: 500 }}>
                  <span className="font-['Plus_Jakarta_Sans',sans-serif]" style={{ fontWeight: 700 }}>AI Readiness Scorecard:</span> Find out in 5 minutes whether your business is ready to bloom.
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <a id="free-scorecard" href="#contact" className="group relative inline-block bg-gradient-to-r from-[#26C6DA] to-[#00BFA5] text-white px-8 lg:px-10 py-4 lg:py-5 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden">
                <span className="relative z-10 font-['Plus_Jakarta_Sans',sans-serif]" style={{ fontSize: 'clamp(1rem, 1.5vw, 1.25rem)', fontWeight: 600 }}>
                  Get Your Free Scorecard
                </span>
                {/* Hover shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </a>
            </div>

            {/* Subtle trust element */}
            <p className="font-['Plus_Jakarta_Sans',sans-serif] text-[#6b7280] text-sm italic" style={{ fontWeight: 400 }}>
              No fluff. No jargon. Just clarity.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}