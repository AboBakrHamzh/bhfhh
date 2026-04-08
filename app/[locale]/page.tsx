import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import SmoothScroll from '@/components/layout/SmoothScroll';
import Hero from '@/components/sections/Hero';
import Marquee from '@/components/sections/Marquee';
import FeaturedWork from '@/components/sections/FeaturedWork';
import Services from '@/components/sections/Services';
import CTASection from '@/components/sections/CTASection';

export default function HomePage() {
  return (
    <SmoothScroll>
      <Navigation />
      <main>
        <Hero />
        <Marquee />
        <FeaturedWork />
        <Services />
        <CTASection />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
