'use client';

import { useEffect, useRef } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

// Placeholder projects — replace with your real work
const projects = [
  {
    slug: 'brand-identity-01',
    num: '01',
    title: 'Brand Identity',
    titleAr: 'هوية بصرية',
    category: 'Graphic Design',
    categoryAr: 'تصميم جرافيك',
    year: '2024',
    color: '#c8a97e',
    // Replace with your actual image
    image: null,
  },
  {
    slug: 'motion-reel-02',
    num: '02',
    title: 'Motion Reel',
    titleAr: 'موشن ريل',
    category: 'Motion & Editing',
    categoryAr: 'موشن ومونتاج',
    year: '2024',
    color: '#7e9fc8',
    image: null,
  },
  {
    slug: 'web-app-03',
    num: '03',
    title: 'Web Application',
    titleAr: 'تطبيق ويب',
    category: 'Web Development',
    categoryAr: 'تطوير ويب',
    year: '2023',
    color: '#9fc87e',
    image: null,
  },
  {
    slug: 'campaign-04',
    num: '04',
    title: 'Campaign Design',
    titleAr: 'تصميم حملة',
    category: 'Graphic · Motion',
    categoryAr: 'جرافيك · موشن',
    year: '2023',
    color: '#c87e9f',
    image: null,
  },
];

function ProjectCard({
  project,
  isRtl,
  index,
}: {
  project: (typeof projects)[0];
  isRtl: boolean;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    gsap.fromTo(
      el,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  return (
    <div ref={cardRef} className="opacity-0">
      <Link href={`/${isRtl ? 'ar' : 'en'}/work/${project.slug}`}>
        <div className="group relative overflow-hidden rounded-sm cursor-pointer">
          {/* Image / Placeholder */}
          <div
            className="relative aspect-[16/10] bg-bg-secondary overflow-hidden"
            style={{
              background: `linear-gradient(135deg, #111 0%, ${project.color}15 100%)`,
            }}
          >
            {/* Replace this div with <Image> when you have real images */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className="text-8xl font-bold opacity-5 select-none"
                style={{ color: project.color }}
              >
                {project.num}
              </span>
            </div>

            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-bg/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <span
                className="border border-text/20 text-text text-sm px-6 py-3 rounded-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
              >
                {isRtl ? 'عرض المشروع' : 'View Project'} →
              </span>
            </div>

            {/* Scale effect */}
            <div
              className="absolute inset-0 scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${project.color}20 0%, transparent 60%)`,
              }}
            />
          </div>

          {/* Info */}
          <div className="flex items-start justify-between mt-4 gap-4">
            <div>
              <h3
                className="text-text font-medium text-lg leading-tight group-hover:text-accent transition-colors duration-300"
                style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
              >
                {isRtl ? project.titleAr : project.title}
              </h3>
              <p className="text-text-secondary text-sm mt-1">
                {isRtl ? project.categoryAr : project.category}
              </p>
            </div>
            <div className="flex items-center gap-3 pt-1">
              <span
                className="text-xs text-text-tertiary"
                style={{ fontFamily: 'var(--font-geist)' }}
              >
                {project.num}
              </span>
              <span className="text-xs text-text-tertiary">{project.year}</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default function FeaturedWork() {
  const t = useTranslations('work');
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 85%',
        },
      }
    );
  }, []);

  return (
    <section className="max-w-[1400px] mx-auto px-6 md:px-12 py-24 md:py-32">
      {/* Header */}
      <div ref={headerRef} className="flex items-end justify-between mb-16 opacity-0">
        <div>
          <p
            className="text-xs text-accent tracking-[0.2em] uppercase mb-3"
            style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
          >
            {t('subtitle')}
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-text"
            style={{
              fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)',
              letterSpacing: isRtl ? '-0.01em' : '-0.03em',
            }}
          >
            {t('title')}
          </h2>
        </div>
        <Link
          href={`/${locale}/work`}
          className="hidden md:flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors duration-300 group"
          style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
        >
          {t('viewAll')}
          <svg
            className={`w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 ${isRtl ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            isRtl={isRtl}
            index={i}
          />
        ))}
      </div>
    </section>
  );
}
