import React from 'react';
import { FadeIn, StaggerContainer, StaggerItem } from './ui/FadeIn';
import { Video, PenTool, Smartphone } from 'lucide-react';
const services = [
{
  title: 'Video Editing',
  icon: <Video className="w-8 h-8 mb-6 text-neutral-900" />,
  tagline:
  'Transforming raw footage into engaging content that keeps viewers watching.',
  includes: [
  'TikTok Videos',
  'Instagram Reels',
  'YouTube Shorts',
  'Promotional Videos',
  'Social Media Content',
  'Motion Graphics',
  'Corporate Videos']

},
{
  title: 'Graphic Design',
  icon: <PenTool className="w-8 h-8 mb-6 text-neutral-900" />,
  tagline:
  'Creating professional visuals that strengthen brand identity and communication.',
  includes: [
  'Social Media Graphics',
  'Marketing Materials',
  'Ad Creatives',
  'Branding Assets',
  'Presentations',
  'Promotional Designs']

},
{
  title: 'UGC Content Creation',
  icon: <Smartphone className="w-8 h-8 mb-6 text-neutral-900" />,
  tagline:
  'Authentic content designed to build trust and influence purchasing decisions.',
  includes: [
  'Product Demonstrations',
  'Testimonial Videos',
  'Lifestyle Content',
  'Brand Campaigns',
  'Product Showcases',
  'Social Media UGC']

}];

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <FadeIn className="mb-16 md:mb-24 text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-6">
            Services
          </h2>
          <p className="text-lg text-neutral-600">
            Comprehensive creative solutions tailored to elevate your brand's
            digital presence and drive meaningful engagement.
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {services.map((service, index) =>
          <StaggerItem
            key={index}
            className="bg-neutral-50 p-8 md:p-10 rounded-3xl border border-neutral-100 hover:border-neutral-200 transition-colors">
            
              {service.icon}
              <h3 className="text-2xl font-display font-bold text-neutral-900 mb-4">
                {service.title}
              </h3>
              <p className="text-neutral-600 mb-8 min-h-[80px]">
                {service.tagline}
              </p>

              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-900 mb-4">
                  Services Include:
                </h4>
                <ul className="space-y-3">
                  {service.includes.map((item, i) =>
                <li
                  key={i}
                  className="flex items-start gap-3 text-neutral-600">
                  
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                )}
                </ul>
              </div>
            </StaggerItem>
          )}
        </StaggerContainer>
      </div>
    </section>);

}