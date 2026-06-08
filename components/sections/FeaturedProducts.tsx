'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Star, ArrowRight } from 'lucide-react';
import Link from 'next/link'; // PERBAIKAN: Menambahkan Link dari Next.js untuk navigasi halaman

// Halaman utama hanya menyimpan 4 produk unggulan saja agar loading beranda sangat cepat
const products = [
  {
    id: 1,
    name: 'Silk Smooth Shampoo',
    category: 'Hair Wash',
    description: 'Formula pembersih lembut dengan argan oil dan silk protein untuk rambut lembut berkilau.',
    price: 'Rp 189.000',
    image: '/images/shampoo.jpeg',
    badge: 'Best Seller',
    rating: 5.0,
  },
  {
    id: 2,
    name: 'Luxe Repair Conditioner',
    category: 'Treatment',
    description: 'Conditioner deep treatment yang memperbaiki kerusakan dan mengembalikan kilau alami rambut.',
    price: 'Rp 219.000',
    image: '/images/luxerepair.jpeg',
    badge: 'New',
    rating: 5.0,
  },
  {
    id: 3,
    name: 'Glossy Hair Serum',
    category: 'Styling',
    description: 'Serum ringan yang memberikan kilau instan dan melindungi dari kerusakan panas styling.',
    price: 'Rp 259.000',
    image: '/images/gloss.jpeg',
    badge: 'Premium',
    rating: 5.0,
  },
  {
    id: 4,
    name: 'Argan Hair Oil',
    category: 'Treatment',
    description: 'Minyak argan murni 100% untuk nutrisi intensif dan restorasi kesehatan rambut.',
    price: 'Rp 289.000',
    image: '/images/argan.jpeg',
    badge: null,
    rating: 4.9,
  },
];

export default function FeaturedProducts() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section
      id="products"
      ref={ref}
      className="relative py-32 bg-cream overflow-hidden"
    >
      {/* Background Accent */}
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-sm font-medium text-gold tracking-widest uppercase mb-4">
            Our Collection
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6">
            Featured Products
          </h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto">
            Temukan pilihan produk perawatan rambut premium kami yang dikurasi dengan cermat,
            dirancang untuk mengubah ritual harian Anda menjadi pengalaman yang mewah.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative"
            >
              {/* Product Card */}
              <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Badge */}
                  {product.badge && (
                    <span className="absolute top-4 left-4 px-3 py-1 bg-gold text-white text-xs font-medium rounded-full">
                      {product.badge}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < Math.floor(product.rating)
                            ? 'text-gold fill-gold'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                    <span className="text-xs text-soft-brown ml-1">({product.rating})</span>
                  </div>

                  <p className="text-xs text-soft-brown tracking-wider uppercase mb-1">
                    {product.category}
                  </p>
                  <h3 className="font-serif text-lg text-charcoal mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-charcoal/60 mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-charcoal">{product.price}</span>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="w-10 h-10 rounded-full bg-charcoal text-cream flex items-center justify-center hover:bg-soft-brown transition-colors duration-300"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* PERBAIKAN: Mengganti tombol button statis menjadi Link pembuka halaman baru /products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-4 border border-charcoal/30 text-charcoal rounded-full font-medium hover:bg-charcoal hover:text-cream transition-all duration-500 cursor-pointer"
          >
            View Complete Collection
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}