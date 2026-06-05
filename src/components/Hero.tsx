import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { ArrowRight } from 'lucide-react';
export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 pb-12 overflow-hidden">
      
      {/* Subtle background element */}
      <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] bg-neutral-50 rounded-full blur-3xl -z-10 opacity-50" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="max-w-4xl">
          <FadeIn delay={0.1}>
            <div className="inline-flex items-center gap-3 mb-8">
              <span className="h-px w-8 bg-neutral-900"></span>
              <span className="text-sm font-medium tracking-widest uppercase text-neutral-600">
                Rojen Oliveros
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.1] tracking-tight text-neutral-900 mb-6 text-balance">
              Need Content That Actually Drives Results?
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="text-lg md:text-xl text-neutral-600 max-w-2xl mb-10 leading-relaxed">
              I create high-quality videos, graphics, and UGC content that help
              brands attract attention, build trust, and convert viewers into
              customers.
            </p>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a
                href="#portfolio"
                className="group flex items-center justify-center gap-2 bg-neutral-900 text-white px-8 py-4 rounded-full text-base font-medium hover:bg-neutral-800 transition-all w-full sm:w-auto">
                
                View My Work
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform" />
                
              </a>
              <a
                href="#contact"
                className="flex items-center justify-center px-8 py-4 rounded-full text-base font-medium text-neutral-900 border border-neutral-200 hover:border-neutral-900 hover:bg-neutral-50 transition-all w-full sm:w-auto">
                
                Let's Work Together
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.6} className="mt-20">
            <p className="text-sm font-medium text-neutral-400 uppercase tracking-widest mb-4">
              Specializing In
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-4 text-neutral-800 font-display font-medium text-lg md:text-xl">
              <span>Video Editing</span>
              <span className="text-neutral-300">•</span>
              <span>Graphic Design</span>
              <span className="text-neutral-300">•</span>
              <span>UGC Creator</span>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>);

}