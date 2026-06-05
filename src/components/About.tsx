import React from 'react';
import { FadeIn } from './ui/FadeIn';
export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          <div className="lg:col-span-5">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-6">
                About Me
              </h2>
              <div className="w-12 h-1 bg-neutral-900 mb-8"></div>
            </FadeIn>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <FadeIn delay={0.1}>
              <p className="text-xl md:text-2xl text-neutral-800 leading-relaxed font-light">
                I'm a creative professional specializing in video editing,
                graphic design, and UGC content creation. I help businesses and
                brands communicate their message through engaging visual content
                that captures attention and delivers measurable results.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-lg text-neutral-600 leading-relaxed">
                Whether it's creating scroll-stopping social media videos,
                professional marketing graphics, or authentic user-generated
                content, my goal is simple: help brands grow through impactful
                content.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>);

}