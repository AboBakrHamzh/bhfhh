'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import SmoothScroll from '@/components/layout/SmoothScroll';

gsap.registerPlugin(ScrollTrigger);

const allProjects = [
  {
    slug: 'brand-identity-01',
    num: '01',
    title: 'Brand Identity',
    titleAr: 'هوية بصرية',
    category: 'graphic',
    categoryLabel: 'Graphic Design',
    categoryLabelAr: 'تصميم جرافيك',
    year: '2024',
    color: '#c8a97e',
    featured: true,
  },
  {
    slug: 'motion-reel-02',
    num: '02',
    title: 'Motion Reel',
    titleAr: 'موشن ريل',
    category: 'motion',
    categoryLabel: 'Motion & Editing',
    categoryLabelAr: 'موشن ومونتاج',
    year: '2024',
    color: '#7e9fc8',
    featured: true,
  },
  {
    slug: 'web-app-03',
    num: '03',
    title: 'Web Application',
    titleAr: 'تطبيق ويب',
    category: 'web',
    categoryLabel: 'Web Development',
    categoryLabelAr: 'تطوير ويب',
    year: '2023',
    color: '#9fc87e',
    featured: true,
  },
  {
    slug: 'campaign-04',
    num: '04',
    title: 'Campaign Design',
    titleAr: 'تصميم حملة',
    category: 'graphic',
    categoryLabel: 'Graphic · Motion',
    categoryLabelAr: 'جرافيك · موشن',
    year: '2023',
    color: '#c87e9f',
    featured: true,
  },
  {
    slug: 'app-design-05',
    num: '05',
    title: 'App Design',
    titleAr: 'تصميم تطبيق',
    category: 'web',
    categoryLabel: 'Web & Mobile',
    categoryLabelAr: 'ويب وجوال',
    year: '2023',
    color: '#c8c47e',
    featured: false,
  },
  {
    slug: 'visual-identity-06',
    num: '06',
    title: 'Visual Identity',
    titleAr: 'هوية مرئية',
    category: 'graphic',
    categoryLabel: 'Brand Identity',
    categoryLabelAr: 'هوية بصرية',
    year: '2022',
    color: '#9e7ec8',
    featured: false,
  },
];

const filters = [
  { key: 'all', label: 'All', labelAr: 'الكل' },
  { key: 'graphic', label: 'Graphic', labelAr: 'جرافيك' },
  { key: 'motion', label: 'Motion', labelAr: 'موشن' },
  { key: 'web', label: 'Web', labelAr: 'ويب' },
];

export default function WorkPage() {
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const [activeFilter, setActiveFilter] = useState('all');
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeFilter === 'all'
      ? allProjects
      : allProjects.filter((p) => p.category === activeFilter);

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power4.out', delay: 0.2 }
    );
  }, []);

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll('.project-card');
    cards?.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power4.out',
          delay: i * 0.07,
        }
      );
    });
  }, [activeFilter]);

  return (
    <SmoothScroll>
      <Navigation />
      <main className="min-h-screen pt-32 pb-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          {/* Header */}
          <div ref={headerRef} className="mb-16 opacity-0">
            <p
              className="text-xs text-accent tracking-[0.2em] uppercase mb-4"
              style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
            >
              {isRtl ? 'جميع المشاريع' : 'All Projects'}
            </p>
            <h1
              className="font-bold text-text mb-10"
              style={{
                fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)',
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                letterSpacing: isRtl ? '-0.01em' : '-0.03em',
                lineHeight: 1,
              }}
            >
              {isRtl ? 'الأعمال' : 'Work'}
            </h1>

            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              {filters.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setActiveFilter(f.key)}
                  className="px-5 py-2 text-sm rounded-sm border transition-all duration-300"
                  style={{
                    fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)',
                    borderColor:
                      activeFilter === f.key
                        ? 'rgba(200,169,126,0.6)'
                        : 'rgba(240,237,232,0.08)',
                    color: activeFilter === f.key ? '#c8a97e' : '#8a8680',
                    backgroundColor:
                      activeFilter === f.key
                        ? 'rgba(200,169,126,0.05)'
                        : 'transparent',
                  }}
                >
                  {isRtl ? f.labelAr : f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filtered.map((project) => (
              <Link
                key={project.slug}
                href={`/${locale}/work/${project.slug}`}
                className="project-card group block"
              >
                {/* Image block */}
                <div
                  className="relative aspect-[4/3] rounded-sm overflow-hidden mb-4"
                  style={{
                    background: `linear-gradient(135deg, #111 0%, ${project.color}18 100%)`,
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className="text-7xl font-bold opacity-5 select-none"
                      style={{ color: project.color }}
                    >
                      {project.num}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-bg/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <span
                      className="text-xs border border-text/20 text-text px-4 py-2 rounded-sm translate-y-3 group-hover:translate-y-0 transition-transform duration-400"
                      style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
                    >
                      {isRtl ? 'عرض' : 'View'} →
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3
                      className="text-text font-medium group-hover:text-accent transition-colors duration-300"
                      style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
                    >
                      {isRtl ? project.titleAr : project.title}
                    </h3>
                    <p className="text-text-secondary text-sm mt-1">
                      {isRtl ? project.categoryLabelAr : project.categoryLabel}
                    </p>
                  </div>
                  <span
                    className="text-xs text-text-tertiary mt-1"
                    style={{ fontFamily: 'var(--font-geist)' }}
                  >
                    {project.year}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </SmoothScroll>
  );
}
