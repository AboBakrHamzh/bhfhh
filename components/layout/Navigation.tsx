'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { clsx } from 'clsx';

export default function Navigation() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const isRtl = locale === 'ar';

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 60);
      setHidden(currentY > lastScrollY.current && currentY > 300);
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const switchLocale = () => {
    const newLocale = locale === 'ar' ? 'en' : 'ar';
    // Replace locale in pathname
    const segments = pathname.split('/');
    segments[1] = newLocale;
    router.push(segments.join('/'));
  };

  const navLinks = [
    { href: `/${locale}`, label: t('work'), key: 'work' },
    { href: `/${locale}/about`, label: t('about'), key: 'about' },
    { href: `/${locale}/contact`, label: t('contact'), key: 'contact' },
  ];

  return (
    <header
      ref={navRef}
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled
          ? 'border-b border-border backdrop-blur-md bg-bg/70'
          : 'bg-transparent',
        hidden ? '-translate-y-full' : 'translate-y-0'
      )}
    >
      <nav className="max-w-[1400px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href={`/${locale}`}
          className="text-text font-medium tracking-tight text-lg hover:text-accent transition-colors duration-300"
          style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
        >
          {isRtl ? 'ابو بكر' : 'AboBakr'}
        </Link>

        {/* Links */}
        <div className="flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className={clsx(
                'text-sm transition-colors duration-300 relative group',
                pathname === link.href
                  ? 'text-text'
                  : 'text-text-secondary hover:text-text'
              )}
            >
              {link.label}
              <span
                className={clsx(
                  'absolute -bottom-1 left-0 h-px bg-accent transition-all duration-300',
                  pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                )}
              />
            </Link>
          ))}

          {/* Lang switcher */}
          <button
            onClick={switchLocale}
            className="text-sm text-text-secondary hover:text-accent transition-colors duration-300 border border-border hover:border-accent/40 px-3 py-1 rounded-sm"
          >
            {t('switchLang')}
          </button>
        </div>
      </nav>
    </header>
  );
}
