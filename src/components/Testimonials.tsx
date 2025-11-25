import { ChevronLeft, ChevronRight } from "lucide-react";
import testimonialImage from "figma:asset/972d9ad46b32a16cc06bc3ac802d836046b42d21.png";

export function Testimonials() {
  return (
    <section className="relative bg-slate-50 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="text-orange-400 tracking-[0.2em] mb-4 lg:mb-6" style={{ fontSize: 'clamp(0.75rem, 2vw, 0.875rem)', fontWeight: 500 }}>
            TESTIMONIALS
          </div>
          <h2 className="text-slate-800 max-w-4xl mx-auto" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 400, lineHeight: '1.3' }}>
            The real measure of transformation?{" "}
            <br className="hidden sm:block" />
            Hear it from those <span className="italic">who've lived it.</span>
          </h2>
        </div>

        {/* Testimonial Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column - Testimonial Text */}
          <div className="space-y-6">
            {/* Quote Icon */}
            <div className="text-teal-500/20" style={{ fontSize: '4rem', lineHeight: '1', fontWeight: 700 }}>
              "
            </div>

            {/* Testimonial Title */}
            <h3 className="text-slate-800" style={{ fontSize: 'clamp(1.25rem, 3vw, 1.5rem)', fontWeight: 600, lineHeight: '1.4' }}>
              She didn't just solve a tech problem – she reignited momentum in our business.
            </h3>

            {/* Testimonial Body */}
            <p className="text-slate-600 leading-relaxed" style={{ fontSize: 'clamp(0.9375rem, 2vw, 1rem)' }}>
              Dayna's strategic guidance unlocked growth opportunities we hadn't even considered. While we originally brought her in for AI strategy, she quickly identified operational bottlenecks and delivered actionable solutions that improved our marketing, customer experience and internal workflows. Her impact went far beyond AI – she reignited momentum in our business. If you want a consultant who truly partners with your vision and delivers results, work with Dayna.
            </p>

            {/* Client Info */}
            <div className="pt-4">
              <div className="text-slate-800 mb-1" style={{ fontSize: 'clamp(0.875rem, 2vw, 1rem)', fontWeight: 600, letterSpacing: '0.05em' }}>
                DAROLYN
              </div>
              <div className="text-slate-500" style={{ fontSize: 'clamp(0.8125rem, 2vw, 0.875rem)' }}>
                CEO | COO | Manager @ Biosciences Corp
              </div>
            </div>

            {/* Navigation Arrows */}
            <div className="flex gap-3 pt-4">
              <button className="w-10 h-10 rounded-full border-2 border-teal-500 flex items-center justify-center text-teal-500 hover:bg-teal-500 hover:text-white transition-all duration-300">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-full border-2 border-teal-500 flex items-center justify-center text-teal-500 hover:bg-teal-500 hover:text-white transition-all duration-300">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative lg:justify-self-end order-first lg:order-last">
            <div className="relative w-full max-w-[400px] mx-auto">
              {/* Decorative border frame */}
              <div className="absolute -inset-3 border-4 border-teal-500/20 rounded-2xl"></div>
              
              {/* Image container */}
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={testimonialImage}
                  alt="Testimonial client"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}