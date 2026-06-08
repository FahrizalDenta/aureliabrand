'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 z-0"
      >
        {/* PERBAIKAN DI SINI: Mengubah tingkat kegelapan overlay (dari charcoal/20 ke charcoal/40) */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/30 to-cream/90 z-10" />
        <img
          src="images/homesection.jpeg"
          alt="Premium haircare campaign"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-20 text-center px-6 max-w-5xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream/90 backdrop-blur-sm text-soft-brown text-sm tracking-wider uppercase">
            <Sparkles className="w-4 h-4 text-gold" />
            Premium Haircare Collection
          </span>
        </motion.div>

        {/* PERBAIKAN DI SINI: Mengubah warna teks Judul utama menjadi text-white dengan efek shadow tipis agar terbaca jelas */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-white drop-shadow-md leading-[0.95] mb-8"
        >
          Elevate Your
          <br />
          {/* Menggunakan text-gold agar tetap senada dengan branding Anda */}
          <span className="text-gold">Hair Ritual</span>
        </motion.h1>

        {/* PERBAIKAN DI SINI: Mengubah warna deskripsi menjadi text-white/90 agar kontras tinggi dengan latar belakang */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg md:text-xl text-white/95 font-medium max-w-2xl mx-auto mb-12 leading-relaxed drop-shadow-sm"
        >
          Temukan perawatan rambut mewah dengan bahan-bahan premium dan inovasi modern
          untuk hasil rambut sehat, berkilau, dan indah setiap hari.
        </motion.p>

        {/* Tombol Navigasi */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#products"
            className="group px-8 py-4 bg-charcoal text-cream rounded-full font-medium hover:bg-soft-brown transition-all duration-500 shadow-xl hover:shadow-2xl flex items-center gap-2"
          >
            Explore Products
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300" />
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border border-white/50 text-white bg-white/10 backdrop-blur-sm rounded-full font-medium hover:bg-white hover:text-charcoal transition-all duration-500"
          >
            Contact Us
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent z-10" />

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-charcoal/60"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}