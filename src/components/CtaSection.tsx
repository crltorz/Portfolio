import React from 'react';
import { FadeIn } from './ui/FadeIn';
export function CtaSection() {
  return (
    <section className="py-24 md:py-32 bg-neutral-900 text-white text-center px-6">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-balance">
            Ready to Elevate Your Content?
          </h2>
          <p className="text-xl text-neutral-400 mb-10 text-balance">
            Let's create content that captures attention, builds trust, and
            helps your business grow.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#portfolio"
              className="bg-white text-neutral-900 px-8 py-4 rounded-full text-base font-medium hover:bg-neutral-100 transition-colors w-full sm:w-auto">
              
              View Portfolio
            </a>
            <a
              href="#contact"
              className="px-8 py-4 rounded-full text-base font-medium text-white border border-neutral-700 hover:bg-neutral-800 transition-colors w-full sm:w-auto">
              
              Contact Me
            </a>
          </div>
        </FadeIn>
      </div>
    </section>);

}