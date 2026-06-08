'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Heart, Leaf, Sparkles, Award } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Crafted with Love',
    description: 'Setiap produk dibuat dengan penuh perhatian menggunakan bahan-bahan premium terbaik.',
  },
  {
    icon: Leaf,
    title: 'Natural Elegance',
    description: 'Perpaduan sempurna bahan alami terbaik dengan teknologi perawatan rambut modern.',
  },
  {
    icon: Sparkles,
    title: 'Modern Innovation',
    description: 'Formula canggih yang memberikan hasil berkualitas salon di rumah Anda.',
  },
  {
    icon: Award,
    title: 'Trusted Quality',
    description: 'Teruji secara ketat dan terbukti aman untuk semua jenis dan tekstur rambut.',
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-32 bg-nude overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="images/about.jpeg"
                alt="Premium beauty lifestyle"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
            </div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-6 -right-6 lg:-right-12 bg-cream/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl max-w-[220px]"
            >
              <p className="font-serif text-3xl text-charcoal mb-1">5+</p>
              <p className="text-sm text-soft-brown">Tahun Keunggulan dalam Perawatan Rambut Premium</p>
            </motion.div>

            {/* Decorative Frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-gold/20 rounded-2xl -z-10" />
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block text-sm font-medium text-gold tracking-widest uppercase mb-4">
              Our Story
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6 leading-tight">
              Redefining Haircare
              <br />
              <span className="text-soft-brown">for Modern Beauty</span>
            </h2>
            <p className="text-charcoal/70 leading-relaxed mb-8">
              AURÉLIA lahir dari passion untuk menciptakan perawatan rambut mewah yang menggabungkan
              bahan alami terbaik dengan formulasi ilmiah yang inovatif. Kami percaya setiap wanita
              berhak mengalami kekuatan transformatif dari perawatan rambut premium yang memberikan
              hasil nyata dan tahan lama.
            </p>
            <p className="text-charcoal/70 leading-relaxed mb-12">
              Komitmen kami terhadap kualitas dan inovasi kecantikan telah menjadikan AURÉLIA
              sebagai brand terpercaya bagi mereka yang mencari solusi perawatan rambut yang
              sophisticated dan efektif. Dari profesional salon hingga beauty enthusiast,
              AURÉLIA menghadirkan pengalaman luxury dalam ritual harian Anda.
            </p>

            {/* Values Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                  className="flex gap-4 p-4 rounded-xl hover:bg-cream/50 transition-colors duration-300"
                >
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-gold/10">
                    <value.icon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-medium text-charcoal mb-1">{value.title}</h3>
                    <p className="text-sm text-soft-brown">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
