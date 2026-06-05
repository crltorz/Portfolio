import React from 'react';
import { FadeIn, StaggerContainer, StaggerItem } from './ui/FadeIn';
import {
  Target,
  MessageSquare,
  Zap,
  Search,
  ShieldCheck,
  TrendingUp } from
'lucide-react';
const reasons = [
{
  title: 'Results-Focused',
  desc: 'Every project is created with a clear objective and purpose.',
  icon: <Target className="w-6 h-6" />
},
{
  title: 'Professional Communication',
  desc: 'Prompt responses, clear updates, and smooth collaboration.',
  icon: <MessageSquare className="w-6 h-6" />
},
{
  title: 'Fast Turnaround',
  desc: 'Efficient workflow without compromising quality.',
  icon: <Zap className="w-6 h-6" />
},
{
  title: 'Attention to Detail',
  desc: 'Every frame, graphic, and element is carefully refined.',
  icon: <Search className="w-6 h-6" />
},
{
  title: 'Reliable Partner',
  desc: 'Committed to meeting deadlines and exceeding expectations.',
  icon: <ShieldCheck className="w-6 h-6" />
},
{
  title: 'Long-Term Value',
  desc: 'Focused on building lasting client relationships.',
  icon: <TrendingUp className="w-6 h-6" />
}];

export function WhyWorkWithMe() {
  return (
    <section className="py-24 md:py-32 bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Why Work With Me?
              </h2>
              <p className="text-neutral-400 text-lg">
                Partnering with me means getting more than just a creative
                execution. It means getting a dedicated collaborator focused on
                your success.
              </p>
            </FadeIn>
          </div>

          <div className="lg:col-span-8">
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
              {reasons.map((reason, index) =>
              <StaggerItem
                key={index}
                className="bg-neutral-800/50 border border-neutral-700/50 p-8 rounded-3xl hover:bg-neutral-800 transition-colors">
                
                  <div className="w-12 h-12 bg-neutral-700/50 rounded-2xl flex items-center justify-center text-white mb-6">
                    {reason.icon}
                  </div>
                  <h3 className="text-xl font-display font-bold mb-3">
                    {reason.title}
                  </h3>
                  <p className="text-neutral-400">{reason.desc}</p>
                </StaggerItem>
              )}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>);

}