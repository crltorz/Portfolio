import React, { useState } from 'react';
import { FadeIn } from './ui/FadeIn';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FileVideo, Image } from 'lucide-react';

type Category = 'All' | 'Video Editing' | 'Graphic Design' | 'UGC Content';

type Project = {
  id: number;
  title: string;
  category: Category;
  image: string;
  fallbackImage: string;
  driveUrl: string;
  description: string;
  files: string[];
  fileType: 'video' | 'image';
};

const driveThumb = (fileId: string) =>
  `https://drive.google.com/thumbnail?id=${fileId}&sz=w800`;

const driveFolder = (folderId: string) =>
  `https://drive.google.com/drive/folders/${folderId}`;

const FALLBACK = {
  video:
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800',
  graphic:
    'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&q=80&w=800',
  ugc:
    'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800'
};

const projects: Project[] = [
  {
    id: 1,
    title: 'Reels',
    category: 'Video Editing',
    image: driveThumb('12zULF0AT6BbrwyFEOMjFXpm2MRD_Txi_'),
    fallbackImage: FALLBACK.video,
    driveUrl: driveFolder('1SFhaZ2HqrlXeCmz6VxGLjymY13zGMJa-'),
    description:
      'Short-form reel edits including Prima Homes property highlights and test cuts.',
    files: [
      'Prima Homes - 1.mov',
      'Prima Homes - 2.mp4',
      'Prima Homes - 3.mp4',
      'Prima Homes - 4.mp4',
      'Prima Homes - 5.mp4',
      'Test 1.mp4',
      'Test 2.mov'
    ],
    fileType: 'video'
  },
  {
    id: 2,
    title: 'Long Form',
    category: 'Video Editing',
    image: driveThumb('1d71pHzvCZUPzhJcapSaJb'),
    fallbackImage: FALLBACK.video,
    driveUrl: driveFolder('1Mg-kXGhpvcVISsCG02MEJxwDVN_NIIqM'),
    description:
      'Long-form video edits covering ICMAR event coverage and Drongo Entertainment.',
    files: [
      'Day 1 (ICMAR).mov',
      'Day 2 (ICMAR).mov',
      'Day 3&4 (ICMAR).mov',
      'Drongo Entertainment.mov',
      'Touring and Preparations(ICMAR).mov'
    ],
    fileType: 'video'
  },
  {
    id: 3,
    title: 'Creative Ad',
    category: 'UGC Content',
    image: driveThumb('1WjjruNjGi1gwEFcmazhLmilrShr5swPw'),
    fallbackImage: FALLBACK.ugc,
    driveUrl: driveFolder('1C-XckYjdzLOLedzovLBsT5tcjPm4tQcw'),
    description:
      'Authentic UGC creative ads crafted for paid social campaigns.',
    files: [
      'UGC 1.mp4',
      'UGC 2.mp4',
      'UGC 3.mp4',
      'UGC 4.mp4',
      'UGC 5.mp4',
      'UGC 6.mp4',
      'UGC 7.mp4',
      'UGC 8.mp4',
      'UGC 9.mp4',
      'UGC 10.mp4',
      'UGC 11.mp4',
      'UGC 12.mp4'
    ],
    fileType: 'video'
  },
  {
    id: 4,
    title: 'Graphics',
    category: 'Graphic Design',
    image: driveThumb('1K4NJGFtxooBK2WEaa3k5Y5LQv'),
    fallbackImage: FALLBACK.graphic,
    driveUrl: driveFolder('1w65ugzXetZNzLJX0tEJEEXZipye6e9H0'),
    description:
      'Static graphics and social creatives for paid and organic placements.',
    files: [
      'CSG 1.png',
      'CSG 2.png',
      'CSG 3.png',
      'CSG 4.png',
      'CSG 5.png',
      'CSG 6.png',
      'Graphics 1.png',
      'Graphics 2.png',
      'Graphics 3.png',
      'Graphics 4.jpeg',
      'Graphics 5.png'
    ],
    fileType: 'image'
  }
];

const categories: Category[] = [
  'All',
  'Video Editing',
  'Graphic Design',
  'UGC Content'
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const filteredProjects = projects.filter(
    (project) =>
      activeCategory === 'All' || project.category === activeCategory
  );

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <FadeIn className="mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-6">
            Selected Work
          </h2>
          <p className="text-neutral-600 max-w-2xl">
            Browse my portfolio by category. Each project links to its folder on{' '}
            <a
              href="https://drive.google.com/drive/folders/1Sf-XJ06RZwNh3t1RHGD3PgWfpI_Modqi"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-neutral-900 transition-colors">
              Google Drive
            </a>
            .
          </p>

          <div className="flex flex-wrap gap-2 mt-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${activeCategory === category ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900'}`}>
                {category}
              </button>
            ))}
          </div>
        </FadeIn>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.a
                key={project.id}
                href={project.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col cursor-pointer">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-6 bg-neutral-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = project.fallbackImage;
                    }}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-neutral-900/10 transition-colors duration-300" />
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-sm">
                    <ArrowUpRight className="w-5 h-5 text-neutral-900" />
                  </div>
                </div>

                <div className="flex-grow flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-display font-bold text-neutral-900 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-neutral-600 text-sm mb-4">
                    {project.description}
                  </p>

                  <div className="pt-4 border-t border-neutral-100 mt-auto">
                    <span className="text-xs font-bold text-neutral-900 block mb-3">
                      Folder Contents ({project.files.length}):
                    </span>
                    <ul className="space-y-1.5 max-h-48 overflow-y-auto">
                      {project.files.map((file) => (
                        <li
                          key={file}
                          className="flex items-center gap-2 text-sm text-neutral-600">
                          {project.fileType === 'video' ? (
                            <FileVideo className="w-3.5 h-3.5 flex-shrink-0 text-neutral-400" />
                          ) : (
                            <Image className="w-3.5 h-3.5 flex-shrink-0 text-neutral-400" />
                          )}
                          <span className="truncate">{file}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
