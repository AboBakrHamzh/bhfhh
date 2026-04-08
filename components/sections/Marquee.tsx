'use client';

import { useTranslations, useLocale } from 'next-intl';

export default function Marquee() {
  const t = useTranslations('marquee');
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const text = t('text');
  // Repeat enough times to fill screen
  const repeated = Array(6).fill(text).join(' ');

  return (
    <div
      className="relative overflow-hidden border-y border-border py-4 my-0"
      aria-hidden
    >
      <div
        className="flex whitespace-nowrap"
        style={{
          animation: `marquee ${isRtl ? 'marquee-rtl' : 'marquee-ltr'} 30s linear infinite`,
        }}
      >
        {[0, 1].map((i) => (
          <span
            key={i}
            className="inline-block text-sm text-text-tertiary tracking-widest uppercase px-4"
            style={{
              fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)',
              animation: `${isRtl ? 'marquee-rtl' : 'marquee-ltr'} 30s linear infinite`,
              animationDelay: i === 1 ? '0s' : '0s',
            }}
          >
            {repeated}
          </span>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee-ltr {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes marquee-rtl {
          from { transform: translateX(0); }
          to { transform: translateX(50%); }
        }
      `}</style>
    </div>
  );
}
