'use client';

import { motion, useScroll } from 'framer-motion';
import { useRef } from 'react';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import FeaturedProducts from '@/components/sections/FeaturedProducts';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import ModernMarketReady from '@/components/sections/ModernMarketReady';
import BeautyGallery from '@/components/sections/BeautyGallery';
import Testimonials from '@/components/sections/Testimonials';
import Partnership from '@/components/sections/Partnership';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  return (
    <main ref={ref} className="relative overflow-hidden">
      {/* Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold via-soft-brown to-gold origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      <Navigation />

      {/* Main Sections */}
      <HeroSection />
      <AboutSection />
      <FeaturedProducts />
      <WhyChooseUs />
      <ModernMarketReady />
      <BeautyGallery />
      <Testimonials />
      <Partnership />
      <Contact />
      <Footer />
    </main>
  );
}
