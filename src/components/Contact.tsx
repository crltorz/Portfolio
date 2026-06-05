import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { Mail, Phone } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <FadeIn className="max-w-xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-6">
            Let's Work Together
          </h2>
          <p className="text-lg text-neutral-600 mb-12">
            Whether you need video editing, graphic design, or UGC content,
            I'm ready to help bring your ideas to life.
          </p>

          <div className="space-y-8 text-left">
            <a
              href="mailto:rcgmforwork@gmail.com"
              className="group flex items-start gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0 border border-neutral-200 group-hover:border-neutral-900 transition-colors">
                <Mail className="w-5 h-5 text-neutral-900" />
              </div>
              <div>
                <span className="block text-sm font-bold text-neutral-400 uppercase tracking-wider mb-1">
                  Email
                </span>
                <span className="text-lg font-medium text-neutral-900 group-hover:text-neutral-600 transition-colors">
                  rcgmforwork@gmail.com
                </span>
              </div>
            </a>

            <a
              href="https://wa.me/639129751767"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0 border border-neutral-200 group-hover:border-neutral-900 transition-colors">
                <Phone className="w-5 h-5 text-neutral-900" />
              </div>
              <div>
                <span className="block text-sm font-bold text-neutral-400 uppercase tracking-wider mb-1">
                  WhatsApp
                </span>
                <span className="text-lg font-medium text-neutral-900 group-hover:text-neutral-600 transition-colors">
                  +63 912 975 1767
                </span>
              </div>
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
