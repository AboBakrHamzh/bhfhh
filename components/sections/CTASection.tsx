'use client';

import { useEffect, useRef } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const t = useTranslations('cta');
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });

      tl.fromTo(headingRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: 'power4.out' })
        .fromTo(subRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power4.out' }, '-=0.6')
        .fromTo(btnRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power4.out' }, '-=0.5');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-border py-32 md:py-48"
    >
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(200,169,126,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 text-center">
        <h2
          ref={headingRef}
          className="opacity-0 font-bold text-text mb-6"
          style={{
            fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)',
            fontSize: 'clamp(2.5rem, 6vw, 5.5rem)',
            letterSpacing: isRtl ? '-0.01em' : '-0.03em',
            lineHeight: 1,
          }}
        >
          {t('heading')}
        </h2>
        <p
          ref={subRef}
          className="opacity-0 text-text-secondary text-lg mb-12 max-w-md mx-auto"
          style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
        >
          {t('sub')}
        </p>
        <div ref={btnRef} className="opacity-0">
          <Link
            href={`/${locale}/contact`}
            className="group inline-flex items-center gap-3 px-10 py-5 bg-accent text-bg font-medium text-base rounded-sm hover:bg-accent-light transition-all duration-500"
            style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
          >
            {t('button')}
            <svg
              className={`w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 ${isRtl ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
