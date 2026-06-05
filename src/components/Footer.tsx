import React from 'react';
export function Footer() {
  return (
    <footer className="bg-neutral-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="text-2xl font-display font-bold tracking-tight block mb-4">
              
              Rojen Oliveros<span className="text-neutral-500">.</span>
            </a>
            <p className="text-neutral-400 font-medium mb-6">
              Video Editor • Graphic Designer • UGC Creator
            </p>
            <p className="text-neutral-500 max-w-sm">
              Helping brands create content that stands out, connects with
              audiences, and drives results.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 md:col-start-7">
            <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-300 mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
              'Home',
              'About',
              'Services',
              'Portfolio',
              'Testimonials',
              'Contact'].
              map((link) =>
              <li key={link}>
                  <a
                  href={`#${link.toLowerCase()}`}
                  className="text-neutral-500 hover:text-white transition-colors">
                  
                    {link}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-300 mb-6">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:rcgmforwork@gmail.com"
                  className="text-neutral-500 hover:text-white transition-colors">
                  rcgmforwork@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/639129751767"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-500 hover:text-white transition-colors">
                  +63 912 975 1767
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-600">
          <p>
            © {new Date().getFullYear()} Rojen Oliveros. All rights reserved.
          </p>
          <p>Designed for conversion.</p>
        </div>
      </div>
    </footer>);

}