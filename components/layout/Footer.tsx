'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';

const socials = [
  { label: 'Behance', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Instagram', href: '#' },
];

export default function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Logo */}
          <Link
            href={`/${locale}`}
            className="text-text font-medium text-lg hover:text-accent transition-colors duration-300"
            style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
          >
            {isRtl ? 'ابو بكر' : 'AboBakr'}
          </Link>

          {/* Nav */}
          <nav className="flex flex-wrap gap-6">
            {[
              { href: `/${locale}`, label: tNav('work') },
              { href: `/${locale}/about`, label: tNav('about') },
              { href: `/${locale}/contact`, label: tNav('contact') },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-text-secondary hover:text-text transition-colors duration-300"
                style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-text-tertiary hover:text-accent transition-colors duration-300"
                style={{ fontFamily: 'var(--font-geist)' }}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p
            className="text-xs text-text-tertiary"
            style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
          >
            © {year} — {t('rights')}
          </p>
          <p
            className="text-xs text-text-tertiary"
            style={{ fontFamily: 'var(--font-geist)' }}
          >
            Designed & Developed with care
          </p>
        </div>
      </div>
    </footer>
  );
}
