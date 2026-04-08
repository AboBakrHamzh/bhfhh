'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { gsap } from 'gsap';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import SmoothScroll from '@/components/layout/SmoothScroll';

const serviceTypes = [
  { key: 'graphic', label: 'Graphic Design', labelAr: 'تصميم جرافيك' },
  { key: 'motion', label: 'Motion & Editing', labelAr: 'موشن ومونتاج' },
  { key: 'web', label: 'Web & Apps', labelAr: 'مواقع وتطبيقات' },
  { key: 'other', label: 'Other', labelAr: 'أخرى' },
];

export default function ContactPage() {
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const heroRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [selectedService, setSelectedService] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: 'power4.out', delay: 0.2 }
      );
      const inputs = formRef.current?.querySelectorAll('.form-field');
      inputs?.forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power4.out', delay: 0.4 + i * 0.08 }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Replace with your actual form submission (Resend, Formspree, etc.)
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const inputClass = `w-full bg-transparent border border-border rounded-sm px-4 py-3 text-text text-sm 
    placeholder:text-text-tertiary focus:outline-none focus:border-accent/50 transition-colors duration-300
    hover:border-border-hover`;

  return (
    <SmoothScroll>
      <Navigation />
      <main className="min-h-screen">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-32 pb-24">
          {/* Header */}
          <div ref={heroRef} className="mb-16 opacity-0">
            <p
              className="text-xs text-accent tracking-[0.2em] uppercase mb-4"
              style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
            >
              {isRtl ? 'التواصل' : 'Contact'}
            </p>
            <h1
              className="font-bold text-text"
              style={{
                fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)',
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                letterSpacing: isRtl ? '-0.01em' : '-0.03em',
                lineHeight: 1,
              }}
            >
              {isRtl ? 'ابدأ مشروعك' : "Let's Talk"}
            </h1>
          </div>

          <div className="grid md:grid-cols-2 gap-16 md:gap-24">
            {/* Info side */}
            <div>
              <p
                className="text-text-secondary leading-relaxed mb-12 text-base"
                style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
              >
                {isRtl
                  ? 'مشروعك القادم يستحق أكثر من المتوسط. أخبرني بتفاصيله وسأرد خلال 24 ساعة.'
                  : 'Your next project deserves better than average. Tell me about it and I\'ll reply within 24 hours.'}
              </p>

              <div className="flex flex-col gap-6">
                {[
                  {
                    icon: '✉',
                    label: isRtl ? 'البريد الإلكتروني' : 'Email',
                    value: 'hello@yourname.com',
                    href: 'mailto:hello@yourname.com',
                  },
                  {
                    icon: '⌚',
                    label: isRtl ? 'وقت الرد' : 'Response time',
                    value: isRtl ? 'خلال 24 ساعة' : 'Within 24 hours',
                    href: null,
                  },
                  {
                    icon: '📍',
                    label: isRtl ? 'الموقع' : 'Location',
                    value: isRtl ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia',
                    href: null,
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <span className="text-lg mt-0.5">{item.icon}</span>
                    <div>
                      <p
                        className="text-xs text-text-tertiary uppercase tracking-widest mb-1"
                        style={{ fontFamily: 'var(--font-geist)' }}
                      >
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm text-text hover:text-accent transition-colors duration-300"
                          style={{ fontFamily: 'var(--font-geist)' }}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p
                          className="text-sm text-text"
                          style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
                        >
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form side */}
            {submitted ? (
              <div className="flex flex-col items-start justify-center gap-4 py-16">
                <div
                  className="w-12 h-12 rounded-full border border-accent/40 flex items-center justify-center text-accent text-xl"
                >
                  ✓
                </div>
                <h3
                  className="text-xl font-medium text-text"
                  style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
                >
                  {isRtl ? 'شكراً لك!' : 'Message sent!'}
                </h3>
                <p
                  className="text-text-secondary text-sm"
                  style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
                >
                  {isRtl
                    ? 'سأرد عليك خلال 24 ساعة.'
                    : "I'll get back to you within 24 hours."}
                </p>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
              >
                {/* Name */}
                <div className="form-field opacity-0">
                  <label
                    className="block text-xs text-text-tertiary uppercase tracking-widest mb-2"
                    style={{ fontFamily: 'var(--font-geist)' }}
                  >
                    {isRtl ? 'الاسم' : 'Name'} *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={isRtl ? 'اسمك الكريم' : 'Your name'}
                    className={inputClass}
                    style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)', direction: isRtl ? 'rtl' : 'ltr' }}
                  />
                </div>

                {/* Email */}
                <div className="form-field opacity-0">
                  <label
                    className="block text-xs text-text-tertiary uppercase tracking-widest mb-2"
                    style={{ fontFamily: 'var(--font-geist)' }}
                  >
                    {isRtl ? 'البريد الإلكتروني' : 'Email'} *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    className={inputClass}
                    style={{ fontFamily: 'var(--font-geist)', direction: 'ltr' }}
                  />
                </div>

                {/* Service type */}
                <div className="form-field opacity-0">
                  <label
                    className="block text-xs text-text-tertiary uppercase tracking-widest mb-2"
                    style={{ fontFamily: 'var(--font-geist)' }}
                  >
                    {isRtl ? 'نوع الخدمة' : 'Service type'}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {serviceTypes.map((s) => (
                      <button
                        key={s.key}
                        type="button"
                        onClick={() => setSelectedService(s.key)}
                        className="px-4 py-2 text-xs rounded-sm border transition-all duration-300"
                        style={{
                          fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)',
                          borderColor:
                            selectedService === s.key
                              ? 'rgba(200,169,126,0.6)'
                              : 'rgba(240,237,232,0.08)',
                          color: selectedService === s.key ? '#c8a97e' : '#8a8680',
                        }}
                      >
                        {isRtl ? s.labelAr : s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div className="form-field opacity-0">
                  <label
                    className="block text-xs text-text-tertiary uppercase tracking-widest mb-2"
                    style={{ fontFamily: 'var(--font-geist)' }}
                  >
                    {isRtl ? 'تفاصيل المشروع' : 'Project details'} *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder={isRtl
                      ? 'أخبرني عن مشروعك، الميزانية التقريبية، والجدول الزمني...'
                      : 'Tell me about your project, rough budget, and timeline...'}
                    className={`${inputClass} resize-none`}
                    style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)', direction: isRtl ? 'rtl' : 'ltr' }}
                  />
                </div>

                {/* Submit */}
                <div className="form-field opacity-0 pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-accent text-bg font-medium text-sm rounded-sm hover:bg-accent-light transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
                    style={{ fontFamily: isRtl ? 'var(--font-cairo)' : 'var(--font-geist)' }}
                  >
                    {loading ? (
                      <span className="inline-block w-4 h-4 border-2 border-bg/30 border-t-bg rounded-full animate-spin" />
                    ) : (
                      isRtl ? 'أرسل الرسالة' : 'Send Message'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </SmoothScroll>
  );
}
