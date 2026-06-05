import React from 'react';
import { FadeIn, StaggerContainer, StaggerItem } from './ui/FadeIn';
const steps = [
{
  num: '01',
  title: 'Discovery',
  desc: 'Discuss project goals, target audience, and content requirements.'
},
{
  num: '02',
  title: 'Strategy',
  desc: 'Develop a creative plan aligned with your business objectives.'
},
{
  num: '03',
  title: 'Creation',
  desc: 'Produce high-quality content tailored to your brand.'
},
{
  num: '04',
  title: 'Revisions',
  desc: 'Refine and optimize based on feedback.'
},
{
  num: '05',
  title: 'Delivery',
  desc: 'Receive polished, ready-to-publish content.'
}];

export function Process() {
  return (
    <section
      id="process"
      className="py-24 md:py-32 bg-neutral-50 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <FadeIn className="mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-6">
            Work Process
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl">
            A streamlined, collaborative approach designed to deliver
            exceptional results without the friction.
          </p>
        </FadeIn>

        <StaggerContainer className="relative">
          {/* Desktop connecting line */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-px bg-neutral-200 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4 relative z-10">
            {steps.map((step, index) =>
            <StaggerItem key={index} className="relative">
                {/* Mobile connecting line */}
                {index !== steps.length - 1 &&
              <div className="md:hidden absolute left-6 top-16 bottom-[-2rem] w-px bg-neutral-200 z-0" />
              }

                <div className="flex md:flex-col items-start gap-6 md:gap-0 relative z-10">
                  <div className="w-12 h-12 md:w-24 md:h-24 bg-white border border-neutral-200 rounded-full flex items-center justify-center text-lg md:text-3xl font-display font-bold text-neutral-900 md:mb-8 flex-shrink-0 shadow-sm">
                    {step.num}
                  </div>

                  <div>
                    <h3 className="text-xl font-display font-bold text-neutral-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            )}
          </div>
        </StaggerContainer>
      </div>
    </section>);

}