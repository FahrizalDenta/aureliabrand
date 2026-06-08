'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Leaf, FlaskConical, Heart } from 'lucide-react';

const reasons = [
  {
    icon: Shield,
    title: 'Premium Ingredients',
    description: 'Kami hanya menggunakan bahan alami terbaik dari supplier terpercaya di seluruh dunia, memastikan setiap produk memenuhi standar kualitas tertinggi.',
    image: 'images/argann.jpeg',
  },
  {
    icon: Leaf,
    title: 'Trusted Quality',
    description: 'Semua produk melalui pengujian kualitas yang ketat dan tersertifikasi aman sesuai standar internasional untuk kenyamanan Anda.',
    image: 'images/trusted.jpeg',
  },
  {
    icon: FlaskConical,
    title: 'Modern Manufacturing',
    description: 'Fasilitas produksi canggih dan teknologi formulasi modern memastikan produk berkualitas tinggi yang konsisten.',
    image: 'images/modern.jpeg',
  },
  {
    icon: Heart,
    title: 'Customer Satisfaction',
    description: 'Ribuan pelanggan puas mempercayakan AURÉLIA untuk kebutuhan perawatan rambut dan ritual kecantikan harian mereka.',
    image: 'images/customersatisfaying.jpeg',
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="relative py-32 bg-nude overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-sm font-medium text-gold tracking-widest uppercase mb-4">
            Why AURÉLIA
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6">
            The AURÉLIA Difference
          </h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto">
            Temukan pilar keunggulan yang menjadikan AURÉLIA pilihan utama bagi mereka
            yang menginginkan yang terbaik untuk rambut mereka.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              className="group relative bg-cream rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <div className="flex flex-col md:flex-row">
                {/* Image */}
                <div className="md:w-2/5 aspect-video md:aspect-auto relative overflow-hidden">
                  <img
                    src={reason.image}
                    alt={reason.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-cream/20 md:bg-gradient-to-t md:from-transparent md:to-cream/20" />
                </div>

                {/* Content */}
                <div className="flex-1 p-8">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gold/10 mb-4">
                    <reason.icon className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="font-serif text-2xl text-charcoal mb-3">
                    {reason.title}
                  </h3>
                  <p className="text-charcoal/70 text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-8 flex-wrap justify-center">
            <div className="text-center">
              <p className="font-serif text-3xl text-charcoal">100%</p>
              <p className="text-xs text-soft-brown tracking-wider uppercase">Natural Ingredients</p>
            </div>
            <div className="w-[1px] h-12 bg-gold/30" />
            <div className="text-center">
              <p className="font-serif text-3xl text-charcoal">50K+</p>
              <p className="text-xs text-soft-brown tracking-wider uppercase">Happy Customers</p>
            </div>
            <div className="w-[1px] h-12 bg-gold/30" />
            <div className="text-center">
              <p className="font-serif text-3xl text-charcoal">200+</p>
              <p className="text-xs text-soft-brown tracking-wider uppercase">Retail Partners</p>
            </div>
            <div className="w-[1px] h-12 bg-gold/30" />
            <div className="text-center">
              <p className="font-serif text-3xl text-charcoal">4.9</p>
              <p className="text-xs text-soft-brown tracking-wider uppercase">Average Rating</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
