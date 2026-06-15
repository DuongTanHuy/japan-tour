import HeroSection from '@/components/hero-section';
import AboutSection from '@/components/about-section';
import IncludedSection from '@/components/included-section';
import ContactSection from '@/components/contact-section';
import Footer from '@/components/footer';
import CustomCursor from '@/components/custom-cursor';

export default function Home() {
  return (
    <main className="bg-mist-black min-h-screen selection:bg-lime-accent selection:text-mist-black">
      <CustomCursor />
      <HeroSection />
      <AboutSection />
      <IncludedSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
