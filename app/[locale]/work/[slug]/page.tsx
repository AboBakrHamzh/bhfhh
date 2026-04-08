'use client';

import { useEffect, useRef } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import SmoothScroll from '@/components/layout/SmoothScroll';

gsap.registerPlugin(ScrollTrigger);

// Sample project data — replace with real CMS / MDX
const projectData: Record<string, {
  title: string; titleAr: string;
  category: string; categoryAr: string;
  year: string; client: string; clientAr: string;
  role: string; roleAr: string;
  challenge: string; challengeAr: string;
  solution: string; solutionAr: string;
  result: string; resultAr: string;
  color: string;
  nextSlug: string; nextTitle: string; nextTitleAr: string;
}> = {
  'brand-identity-01': {
    title: 'Brand Identity',
    titleAr: 'هوية بصرية',
    category: 'Graphic Design',
    categoryAr: 'تصميم جرافيك',
    year: '2024',
    client: 'Client Name',
    clientAr: 'اسم العميل',
    role: 'Lead Designer',
    roleAr: 'مصمم رئيسي',
    challenge:
      'The client had no consistent visual identity. Their materials looked different across every platform, weakening brand recognition.',
    challengeAr:
      'لم يكن للعميل هوية بصرية متسقة. كانت مواده تبدو مختلفة عبر كل منصة، مما أضعف التعرف على العلامة التجارية.',
    solution:
      'Built a complete identity system: logo suite, color palette, typography, and usage guidelines. Created templates for all channels.',
    solutionAr:
      'بنيت نظام هوية كامل: مجموعة شعارات، لوحة ألوان، طباعة، وإرشادات الاستخدام. أنشأت قوالب لجميع القنوات.',
    result:
      'Brand recognition increased by 40% in 3 months. Client reported higher quality leads and improved client perception.',
    resultAr:
      'ارتفع التعرف على العلامة التجارية بنسبة 40٪ في 3 أشهر. أفاد العميل بزيادة عملاء محتملين أعلى جودة وتحسين تصور العملاء.',
    color: '#c8a97e',
    nextSlug: 'motion-reel-02',
    nextTitle: 'Motion Reel',
    nextTitleAr: 'موشن ريل',
  },
  'motion-reel-02': {
    title: 'Motion Reel',
    titleAr: 'موشن ريل',
    category: 'Motion & Editing',
    categoryAr: 'موشن ومونتاج',
    year: '2024',
    client: 'Self-initiated',
    clientAr: 'مشروع شخصي',
    role: 'Motion Designer · Editor',
    roleAr: 'مصمم موشن · مونتير',
    challenge:
      'Creating a reel that showcases the full range of motion work without feeling like a random compilation.',
    challengeAr:
      'إنشاء ريل يعرض النطاق الكامل لأعمال الموشن دون أن يبدو كتجميع عشوائي.',
    solution:
      'Structured the reel around a visual rhythm and color story. Each cut serves the pace, not just the showcase.',
    solutionAr:
      'هيكلت الريل حول إيقاع بصري وقصة لونية. كل مقطع يخدم الوتيرة، وليس العرض فقط.',
    result:
      'Reel secured 3 new commercial clients within 6 weeks of posting.',
    resultAr:
      'أمّن الريل 3 عملاء تجاريين جدد خلال 6 أسابيع من النشر.',
    color: '#7e9fc8',
    nextSlug: 'web-app-03',
    nextTitle: 'Web Application',
    nextTitleAr: 'تطبيق ويب',
  },
};

export default function CaseStudyPage({
  params: { slug },
}: {
  params: { slug: string };
}) {
  const t = useTranslations('case');
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const project = projectData[slug] ?? projectData['brand-identity-01'];

  const heroRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power4.out', delay: 0.2 }
      );
      gsap.fromTo(
        infoRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power4.out', delay: 0.5 }
      );

      const blocks = contentRef.current?.querySelectorAll('.content-block');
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
    });

    return () => ctx.revert();
  }, []);

  return (
    <SmoothScroll>
      <Navigation />
      <main className="min-h-screen">
        {/* Hero */}
        <div ref={heroRef} className="pt-32 pb-0 opacity-0">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-12">
            <Link
              href={`/${locale}/work`}
              className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text transition-colors duration-300 mb-8 group"
              style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
            >
              <svg
                className={`w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1 ${isRtl ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              {isRtl ? 'الأعمال' : 'Work'}
            </Link>

            <p
              className="text-xs text-accent tracking-[0.2em] uppercase mb-4"
              style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
            >
              {isRtl ? project.categoryAr : project.category}
            </p>
            <h1
              className="font-bold text-text"
              style={{
                fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)',
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                letterSpacing: isRtl ? '-0.01em' : '-0.03em',
                lineHeight: 1.05,
              }}
            >
              {isRtl ? project.titleAr : project.title}
            </h1>
          </div>

          {/* Hero image */}
          <div
            className="w-full aspect-[21/9] relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, #0f0f0f 0%, ${project.color}20 50%, #0f0f0f 100%)`,
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(ellipse 60% 80% at 50% 50%, ${project.color}15 0%, transparent 70%)`,
              }}
            />
            {/* Replace with actual project image/video */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className="font-bold opacity-[0.04] select-none"
                style={{
                  color: project.color,
                  fontSize: 'clamp(6rem, 20vw, 18rem)',
                  fontFamily: 'var(--font-geist)',
                  letterSpacing: '-0.05em',
                }}
              >
                {isRtl ? project.titleAr : project.title}
              </span>
            </div>
          </div>
        </div>

        {/* Meta info */}
        <div
          ref={infoRef}
          className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 opacity-0"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-border">
            {[
              { label: t('client'), value: isRtl ? project.clientAr : project.client },
              { label: t('role'), value: isRtl ? project.roleAr : project.role },
              { label: t('year'), value: project.year },
              { label: isRtl ? 'النوع' : 'Type', value: isRtl ? project.categoryAr : project.category },
            ].map((item) => (
              <div key={item.label}>
                <p
                  className="text-xs text-text-tertiary uppercase tracking-widest mb-2"
                  style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
                >
                  {item.label}
                </p>
                <p
                  className="text-sm text-text"
                  style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Content blocks */}
        <div
          ref={contentRef}
          className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24"
        >
          <div className="max-w-2xl">
            {[
              {
                label: t('challenge'),
                text: isRtl ? project.challengeAr : project.challenge,
              },
              {
                label: t('solution'),
                text: isRtl ? project.solutionAr : project.solution,
              },
              {
                label: t('result'),
                text: isRtl ? project.resultAr : project.result,
              },
            ].map((block) => (
              <div key={block.label} className="content-block mb-16 opacity-0">
                <p
                  className="text-xs text-accent tracking-[0.2em] uppercase mb-4"
                  style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
                >
                  {block.label}
                </p>
                <p
                  className="text-lg text-text-secondary leading-relaxed"
                  style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
                >
                  {block.text}
                </p>
              </div>
            ))}
          </div>

          {/* Gallery placeholder — replace with real images */}
          <div className="content-block opacity-0 grid grid-cols-1 md:grid-cols-2 gap-4 my-16">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="aspect-[4/3] rounded-sm"
                style={{
                  background: `linear-gradient(${i * 45}deg, #111 0%, ${project.color}15 100%)`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Next project */}
        <div className="border-t border-border">
          <Link
            href={`/${locale}/work/${project.nextSlug}`}
            className="group block max-w-[1400px] mx-auto px-6 md:px-12 py-16 hover:bg-bg-secondary transition-colors duration-500"
          >
            <p
              className="text-xs text-text-tertiary tracking-[0.2em] uppercase mb-4"
              style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
            >
              {t('next')}
            </p>
            <h3
              className="font-bold text-text group-hover:text-accent transition-colors duration-300 flex items-center gap-4"
              style={{
                fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)',
                fontSize: 'clamp(1.8rem, 4vw, 3.5rem)',
                letterSpacing: isRtl ? '-0.01em' : '-0.03em',
              }}
            >
              {isRtl ? project.nextTitleAr : project.nextTitle}
              <svg
                className={`w-8 h-8 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-2 ${isRtl ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </h3>
          </Link>
        </div>
      </main>
      <Footer />
    </SmoothScroll>
  );
}
