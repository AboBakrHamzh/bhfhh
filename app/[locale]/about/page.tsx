'use client';

import { useEffect, useRef } from 'react';
import { useLocale } from 'next-intl';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import SmoothScroll from '@/components/layout/SmoothScroll';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { label: 'Graphic Design', labelAr: 'تصميم جرافيك', level: 95 },
  { label: 'Motion Design', labelAr: 'موشن ديزاين', level: 90 },
  { label: 'Video Editing', labelAr: 'مونتاج فيديو', level: 92 },
  { label: 'Web Development', labelAr: 'تطوير مواقع', level: 85 },
  { label: 'UI/UX Design', labelAr: 'تصميم UI/UX', level: 88 },
  { label: 'Brand Identity', labelAr: 'الهوية البصرية', level: 93 },
];

const tools = [
  'Adobe Photoshop', 'Adobe Illustrator', 'Adobe After Effects',
  'Adobe Premiere Pro', 'Figma', 'Next.js', 'React',
  'GSAP', 'Three.js', 'Tailwind CSS',
];

export default function AboutPage() {
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const heroRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power4.out', delay: 0.2 }
      );

      const blocks = sectionRef.current?.querySelectorAll('.reveal-block');
      blocks?.forEach((block) => {
        gsap.fromTo(
          block,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power4.out',
            scrollTrigger: { trigger: block, start: 'top 85%' },
          }
        );
      });

      // Skill bars
      const bars = sectionRef.current?.querySelectorAll('.skill-bar-fill');
      bars?.forEach((bar) => {
        const target = (bar as HTMLElement).dataset.level || '0';
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: `${target}%`,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: { trigger: bar, start: 'top 90%' },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <SmoothScroll>
      <Navigation />
      <main ref={sectionRef} className="min-h-screen">
        {/* Hero */}
        <div ref={heroRef} className="pt-32 pb-24 max-w-[1400px] mx-auto px-6 md:px-12 opacity-0">
          <p
            className="text-xs text-accent tracking-[0.2em] uppercase mb-4"
            style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
          >
            {isRtl ? 'عني' : 'About'}
          </p>
          <h1
            className="font-bold text-text mb-8"
            style={{
              fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              letterSpacing: isRtl ? '-0.01em' : '-0.03em',
              lineHeight: 1,
            }}
          >
            {isRtl ? 'القصة' : 'The Story'}
          </h1>

          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Photo placeholder */}
            <div
              className="aspect-[3/4] rounded-sm relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #111 0%, rgba(200,169,126,0.12) 100%)',
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center text-text-tertiary text-sm">
                {isRtl ? 'صورتك هنا' : 'Your photo here'}
              </div>
              {/* Replace with <Image src="..." /> */}
            </div>

            {/* Story text */}
            <div className="flex flex-col gap-6 pt-4">
              {(isRtl ? [
                'أجمع بين ثلاث مهارات نادراً ما تجتمع في شخص واحد: التصميم الجرافيكي، والموشن والمونتاج، وبرمجة المواقع والتطبيقات.',
                'لا أصمم فقط — أبني تجارب. من الشعار إلى الموقع، من الفيديو إلى التطبيق، أتحكم في كل خطوة من خطوات العملية الإبداعية.',
                'هذا يعني لعميلي شيئاً واحداً: رؤية موحدة، صوت بصري متسق، وجودة لا تتأثر بتعدد الأطراف.',
              ] : [
                'I combine three skills that rarely exist in one person: graphic design, motion & editing, and web/app development.',
                'I don\'t just design — I build experiences. From the logo to the website, from the video to the app, I control every step of the creative process.',
                'For my clients, this means one thing: a unified vision, a consistent visual voice, and quality unaffected by having multiple vendors.',
              ]).map((para, i) => (
                <p
                  key={i}
                  className="text-text-secondary leading-relaxed"
                  style={{
                    fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)',
                    fontSize: i === 0 ? '1.125rem' : '1rem',
                  }}
                >
                  {para}
                </p>
              ))}

              <Link
                href={`/${locale}/contact`}
                className="mt-4 self-start inline-flex items-center gap-2 px-7 py-3 border border-border hover:border-accent/40 text-text-secondary hover:text-text text-sm rounded-sm transition-all duration-300 group"
                style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
              >
                {isRtl ? 'تواصل معي' : 'Get in Touch'}
                <svg className={`w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 ${isRtl ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="reveal-block opacity-0 border-t border-border py-24 max-w-[1400px] mx-auto px-6 md:px-12">
          <p
            className="text-xs text-accent tracking-[0.2em] uppercase mb-12"
            style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
          >
            {isRtl ? 'المهارات' : 'Skills'}
          </p>
          <div className="grid md:grid-cols-2 gap-x-24 gap-y-6">
            {skills.map((skill) => (
              <div key={skill.label}>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-sm text-text"
                    style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
                  >
                    {isRtl ? skill.labelAr : skill.label}
                  </span>
                  <span
                    className="text-xs text-text-tertiary"
                    style={{ fontFamily: 'var(--font-geist)' }}
                  >
                    {skill.level}%
                  </span>
                </div>
                <div className="h-px bg-bg-tertiary rounded-full overflow-hidden">
                  <div
                    className="skill-bar-fill h-full rounded-full"
                    data-level={skill.level}
                    style={{
                      width: '0%',
                      background: `linear-gradient(90deg, rgba(200,169,126,0.4) 0%, #c8a97e 100%)`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div className="reveal-block opacity-0 border-t border-border py-24 max-w-[1400px] mx-auto px-6 md:px-12">
          <p
            className="text-xs text-accent tracking-[0.2em] uppercase mb-8"
            style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
          >
            {isRtl ? 'الأدوات' : 'Tools'}
          </p>
          <div className="flex flex-wrap gap-3">
            {tools.map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 text-sm text-text-secondary border border-border rounded-sm hover:border-border-hover hover:text-text transition-all duration-300"
                style={{ fontFamily: 'var(--font-geist)' }}
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </SmoothScroll>
  );
}
