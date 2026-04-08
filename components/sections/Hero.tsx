'use client';

import { useEffect, useRef } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { gsap } from 'gsap';
import Link from 'next/link';

export default function Hero() {
  const t = useTranslations('hero');
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const containerRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  // Your name — replace with yours
  const displayName = isRtl ? 'ابو بكر' : 'AboBakr';

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      // Background gradient reveal
      tl.fromTo(
        bgRef.current,
        { opacity: 0, scale: 1.05 },
        { opacity: 1, scale: 1, duration: 2 },
        0
      );

      // Name — split into chars manually
      if (nameRef.current) {
        const text = nameRef.current.textContent || '';
        const chars = text.split('');
        nameRef.current.innerHTML = chars
          .map((c) =>
            c === ' '
              ? '<span style="display:inline-block">&nbsp;</span>'
              : `<span class="char" style="display:inline-block;overflow:hidden"><span style="display:inline-block">${c}</span></span>`
          )
          .join('');

        const innerSpans = nameRef.current.querySelectorAll('.char > span');
        tl.fromTo(
          innerSpans,
          { yPercent: 110, rotateZ: 4 },
          {
            yPercent: 0,
            rotateZ: 0,
            duration: 1.2,
            stagger: { amount: 0.4 },
            ease: 'power4.out',
          },
          0.3
        );
      }

      // Tagline
      tl.fromTo(
        taglineRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1 },
        0.9
      );

      // Intro text
      tl.fromTo(
        introRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1 },
        1.1
      );

      // CTA buttons
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1 },
        1.3
      );

      // Scroll indicator
      tl.fromTo(
        scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8 },
        1.8
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Parallax on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (!nameRef.current) return;
      const y = window.scrollY * 0.15;
      nameRef.current.style.transform = `translateY(${y}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 opacity-0"
        aria-hidden
      >
        {/* Radial gradient — warm amber glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(200,169,126,0.07) 0%, transparent 70%)',
          }}
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(240,237,232,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(240,237,232,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 pt-32 pb-24">
        {/* Tagline */}
        <p
          ref={taglineRef}
          className="text-sm text-accent tracking-[0.2em] uppercase mb-8 opacity-0"
          style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
        >
          {t('tagline')}
        </p>

        {/* Name */}
        <h1
          ref={nameRef}
          className="text-display font-bold text-text leading-none mb-8 select-none"
          style={{
            fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)',
            fontSize: 'clamp(3.5rem, 10vw, 9rem)',
            letterSpacing: isRtl ? '-0.01em' : '-0.04em',
            lineHeight: 0.9,
          }}
          aria-label={displayName}
        >
          {displayName}
        </h1>

        {/* Intro */}
        <p
          ref={introRef}
          className="text-hero-sm text-text-secondary max-w-xl mb-12 opacity-0 leading-relaxed"
          style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
        >
          {t('intro')}
        </p>

        {/* CTA */}
        <div
          ref={ctaRef}
          className="flex flex-wrap gap-4 opacity-0"
        >
          <Link
            href={`/${locale}/work`}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-accent text-bg font-medium text-sm tracking-wide rounded-sm overflow-hidden transition-all duration-500 hover:bg-accent-light"
            style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
          >
            <span className="relative z-10">{t('cta_work')}</span>
            <svg
              className={`relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 ${isRtl ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>

          <Link
            href={`/${locale}/contact`}
            className="inline-flex items-center gap-3 px-8 py-4 border border-border hover:border-border-hover text-text-secondary hover:text-text text-sm tracking-wide rounded-sm transition-all duration-300"
            style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
          >
            {t('cta_contact')}
          </Link>
        </div>

        {/* Stats row */}
        <div className="mt-20 pt-8 border-t border-border flex flex-wrap gap-12">
          {[
            { num: '50+', label: isRtl ? 'مشروع منجز' : 'Projects Done' },
            { num: '5+', label: isRtl ? 'سنوات خبرة' : 'Years Experience' },
            { num: '3', label: isRtl ? 'مهارات أساسية' : 'Core Skills' },
          ].map((s) => (
            <div key={s.num} className="flex flex-col gap-1">
              <span
                className="text-3xl font-bold text-text tabular-nums"
                style={{ letterSpacing: '-0.03em' }}
              >
                {s.num}
              </span>
              <span className="text-sm text-text-tertiary">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0"
      >
        <span className="text-xs text-text-tertiary tracking-[0.2em] uppercase">
          {t('scroll')}
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-text-tertiary to-transparent animate-pulse" />
      </div>
    </section>
  );
}
