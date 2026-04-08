'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const serviceIcons = {
  graphic: (
    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  motion: (
    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  web: (
    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
};

export default function Services() {
  const t = useTranslations('services');
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const services = [
    { key: 'graphic', ...serviceIcons },
    { key: 'motion', ...serviceIcons },
    { key: 'web', ...serviceIcons },
  ];

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.service-item');
    els?.forEach((el, i) => {
      gsap.fromTo(
        el,
        { opacity: 0, x: isRtl ? 40 : -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power4.out',
          delay: i * 0.12,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
          },
        }
      );
    });
  }, [isRtl]);

  return (
    <section ref={sectionRef} className="max-w-[1400px] mx-auto px-6 md:px-12 py-24 md:py-32">
      <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
        {/* Left: title */}
        <div>
          <p
            className="text-xs text-accent tracking-[0.2em] uppercase mb-4"
            style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
          >
            {isRtl ? 'الخدمات' : 'Services'}
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-text leading-tight"
            style={{
              fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)',
              letterSpacing: isRtl ? '-0.01em' : '-0.03em',
            }}
          >
            {t('title')}
          </h2>
        </div>

        {/* Right: service list */}
        <div className="flex flex-col divide-y divide-border">
          {(['graphic', 'motion', 'web'] as const).map((key, i) => (
            <div
              key={key}
              className="service-item opacity-0 py-6 cursor-pointer group"
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span
                    className="mt-1 text-text-tertiary group-hover:text-accent transition-colors duration-300"
                  >
                    {serviceIcons[key]}
                  </span>
                  <div>
                    <h3
                      className="text-lg font-medium text-text group-hover:text-accent transition-colors duration-300 mb-2"
                      style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
                    >
                      {t(`${key}.title`)}
                    </h3>
                    <p
                      className="text-sm text-text-secondary leading-relaxed max-w-sm"
                      style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
                    >
                      {t(`${key}.desc`)}
                    </p>
                  </div>
                </div>
                <span
                  className="text-xs text-text-tertiary mt-1 tabular-nums flex-shrink-0"
                  style={{ fontFamily: 'var(--font-geist)' }}
                >
                  0{i + 1}
                </span>
              </div>
            </div>
          ))}

          {/* CTA */}
          <div className="pt-8">
            <a
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent-light transition-colors duration-300 group"
              style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
            >
              {t('cta')}
              <svg
                className={`w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 ${isRtl ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
