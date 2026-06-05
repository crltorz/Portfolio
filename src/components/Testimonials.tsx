import React from 'react';
import { FadeIn, StaggerContainer, StaggerItem } from './ui/FadeIn';
import { Star } from 'lucide-react';
const testimonials = [
{
  name: 'Sarah Jenkins',
  company: 'Elevate Activewear',
  text: 'Rojen consistently delivers high-quality content and is incredibly easy to work with. The final videos exceeded our expectations and drove real sales.',
  rating: 5
},
{
  name: 'Marcus Chen',
  company: 'TechFlow Solutions',
  text: 'The rebranding assets and ad creatives completely transformed our online presence. Professional, fast, and an incredible eye for detail.',
  rating: 5
},
{
  name: 'Elena Rodriguez',
  company: 'Glow Skincare',
  text: 'The UGC content created was so authentic and engaging. It perfectly captured our brand voice and resonated deeply with our target audience.',
  rating: 5
}];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <FadeIn className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-6">
            Client Feedback
          </h2>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) =>
          <StaggerItem
            key={index}
            className="bg-neutral-50 p-8 md:p-10 rounded-3xl border border-neutral-100">
            
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) =>
              <Star
                key={i}
                className="w-5 h-5 fill-neutral-900 text-neutral-900" />

              )}
              </div>

              <blockquote className="text-lg text-neutral-800 mb-8 leading-relaxed">
                "{testimonial.text}"
              </blockquote>

              <div>
                <div className="font-bold text-neutral-900">
                  {testimonial.name}
                </div>
                <div className="text-sm text-neutral-500">
                  {testimonial.company}
                </div>
              </div>
            </StaggerItem>
          )}
        </StaggerContainer>
      </div>
    </section>);

}