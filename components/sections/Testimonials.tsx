'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Williams',
    role: 'Beauty Blogger',
    image: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'AURÉLIA benar-benar mengubah rutinitas perawatan rambut saya. Produknya terasa mewah dan hasilnya terlihat dari pemakaian pertama. Saya jatuh cinta dengan Silk Smooth Shampoo!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michelle Chen',
    role: 'Pemilik Salon',
    image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'Sebagai pemilik salon profesional, saya sangat selektif dengan produk yang saya gunakan dan rekomendasikan. AURÉLIA melebihi ekspektasi dari segi kualitas. Klien saya selalu bertanya tentang produk setelah treatment.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Amanda Putri',
    role: 'Beauty Enthusiast',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'Glossy Hair Serum benar-benar game-changer! Rambut saya tidak pernah serumakin berkilau dan sehat. Kemasannya juga cantik banget, cocok dipajak di vanity.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Jessica Tanaka',
    role: 'Makeup Artist',
    image: 'https://images.pexels.com/photos/1858394/pexels-photo-1858394.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'Saya sudah coba banyak brand haircare premium, tapi AURÉLIA standout banget. Kualitasnya setara brand mewah internasional dengan harga yang lebih accessible. Highly recommended!',
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="relative py-32 bg-cream overflow-hidden"
    >
      {/* Decorative Quote */}
      <div className="absolute top-1/4 left-10 opacity-5">
        <Quote className="w-64 h-64 text-charcoal" />
      </div>
      <div className="absolute bottom-1/4 right-10 opacity-5 rotate-180">
        <Quote className="w-64 h-64 text-charcoal" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-sm font-medium text-gold tracking-widest uppercase mb-4">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6">
            What Our Customers Say
          </h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto">
            Cerita nyata dari pelanggan yang telah merasakan kekuatan transformatif
            dari perawatan rambut premium AURÉLIA.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-gold/20" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                ))}
              </div>

              {/* Content */}
              <p className="text-charcoal/80 leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-medium text-charcoal">{testimonial.name}</h4>
                  <p className="text-sm text-soft-brown">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-6 px-8 py-4 bg-nude rounded-full">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-gold fill-gold" />
              ))}
            </div>
            <span className="text-charcoal font-medium">4.9 dari 5 berdasarkan 2,500+ ulasan</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
