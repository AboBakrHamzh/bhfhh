# موقع Portfolio الاحترافي

موقع شخصي ثنائي اللغة (عربي/إنجليزي) مبني بـ Next.js 14 + GSAP + Lenis.

---

## متطلبات التشغيل

- Node.js 18+
- npm أو pnpm

---

## تثبيت وتشغيل

```bash
npm install
npm run dev
```

الموقع يعمل على: `http://localhost:3000`

---

## هيكل المشروع

```
app/
  [locale]/
    page.tsx          ← الصفحة الرئيسية
    work/
      page.tsx        ← صفحة جميع الأعمال
      [slug]/
        page.tsx      ← صفحة مشروع (Case Study)
    about/page.tsx    ← صفحة عني
    contact/page.tsx  ← صفحة التواصل
    layout.tsx        ← layout عام (fonts + dir + i18n)

components/
  layout/
    Navigation.tsx    ← الشريط العلوي
    Footer.tsx        ← الفوتر
    SmoothScroll.tsx  ← Lenis scroll
  sections/
    Hero.tsx          ← Hero section مع GSAP animations
    FeaturedWork.tsx  ← الأعمال المختارة
    Services.tsx      ← الخدمات
    Marquee.tsx       ← الشريط المتحرك
    CTASection.tsx    ← قسم الدعوة للتحرك

messages/
  ar.json             ← كل النصوص العربية
  en.json             ← كل النصوص الإنجليزية
```

---

## إضافة مشروع جديد

### 1. في صفحة Work

افتح `app/[locale]/work/page.tsx` وأضف للـ `allProjects`:

```ts
{
  slug: 'اسم-مشروعك',
  num: '07',
  title: 'Project Name',
  titleAr: 'اسم المشروع',
  category: 'graphic', // أو motion أو web
  categoryLabel: 'Graphic Design',
  categoryLabelAr: 'تصميم جرافيك',
  year: '2025',
  color: '#ffffff', // لون مميز للمشروع
  featured: true,
}
```

### 2. في صفحة Case Study

افتح `app/[locale]/work/[slug]/page.tsx` وأضف للـ `projectData`:

```ts
'اسم-مشروعك': {
  title: '...',
  titleAr: '...',
  challenge: '...',
  challengeAr: '...',
  solution: '...',
  solutionAr: '...',
  result: '...',
  resultAr: '...',
  // ...
}
```

### 3. إضافة الصور

استبدل الـ placeholder divs بـ:

```tsx
import Image from 'next/image';

<Image
  src="/images/projects/your-project/hero.jpg"
  alt="Project Name"
  fill
  className="object-cover"
/>
```

وضع الصور في: `public/images/projects/اسم-المشروع/`

---

## تخصيص الاسم

ابحث عن `AboBakr` و`ابو بكر` في جميع الملفات واستبدلهما باسمك.

---

## تخصيص معلومات التواصل

في `app/[locale]/contact/page.tsx` عدّل:
- البريد الإلكتروني
- الموقع الجغرافي

---

## تخصيص الإحصائيات (Hero)

في `components/sections/Hero.tsx` عدّل الـ stats:

```tsx
{ num: '50+', label: isRtl ? 'مشروع منجز' : 'Projects Done' },
```

---

## الروابط الاجتماعية

في `components/layout/Footer.tsx` عدّل:

```ts
const socials = [
  { label: 'Behance', href: 'https://behance.net/yourprofile' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/yourprofile' },
  { label: 'Instagram', href: 'https://instagram.com/yourprofile' },
];
```

---

## النشر (Deployment)

```bash
npm run build
```

للنشر على Vercel:
```bash
npx vercel
```

---

## ملاحظات مهمة

- **الخط العربي:** Cairo من Google Fonts (محمّل تلقائياً)
- **الخط الإنجليزي:** تحتاج تضع ملف `GeistVF.woff2` في `public/fonts/` أو استبدله بـ خط آخر من Google Fonts
- **GSAP:** لا تحتاج ترخيص للاستخدام الشخصي. SplitText plugin تحتاج ترخيص Business إذا أردته
- **اللغة الافتراضية:** العربية — تغييرها في `middleware.ts`

---

## التقنيات المستخدمة

| التقنية | الاستخدام |
|---|---|
| Next.js 14 | Framework + App Router + SSG |
| next-intl | i18n + routing ثنائي اللغة |
| GSAP | جميع الـ animations |
| Lenis | Smooth scrolling |
| Tailwind CSS | Styling |
| TypeScript | Type safety |
