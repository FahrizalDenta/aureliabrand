'use client';

import { motion } from 'framer-motion';
import { Star, ArrowLeft, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

// SIMPAN SEMUA DATA PRODUK LENGKAP ANDA DI SINI
const allProducts = [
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
  {
    id: 5,
    name: 'Silk Shampoo Premium',
    category: 'Hair Wash',
    description: 'Edisi premium dengan konsentrasi keratin lebih tinggi untuk melembutkan rambut ekstra tebal dan mengembang.',
    price: 'Rp 200.000',
    image: '/images/shampoo2.jpeg',
    badge: 'Best Seller',
    rating: 5.0,
  },
  {
    id: 6,
    name: 'Serum',
    category: 'Styling',
    description: 'Serum pelindung warna rambut agar tetap cerah berkilau sekaligus menutrisi pasca proses pewarnaan.',
    price: 'Rp 199.000',
    image: '/images/serum.jpeg',
    badge: null,
    rating: 4.8,
  },
  {
    id: 7,
    name: 'Lumira',
    category: 'Styling',
    description: 'Krim penata rambut ringan yang memberikan kelembapan ekstra, kelembutan, serta kilau alami tanpa rasa lengket.',
    price: 'Rp 240.000',
    image: '/images/lumira.jpeg',
    badge: null,
    rating: 5.0,
  },
  {
    id: 8,
    name: 'Lumira',
    category: 'Styling',
    description: 'Hair mist eksklusif bernutrisi tinggi yang menjaga kesegaran rambut dan memberikan efek berkilau sepanjang hari.',
    price: 'Rp 200.000',
    image: '/images/luxerepair.jpg',
    badge: null,
    rating: 5.0,
  }
];

export default function ProductsPage() {
  return (
    <div className="bg-cream min-h-screen pt-28">
      {/* Navigasi Atas Tetap Muncul */}
      <Navigation />

      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Tombol Kembali ke Beranda */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-charcoal/70 hover:text-charcoal transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
        </div>

        {/* Header Halaman Produk */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-medium text-gold tracking-widest uppercase mb-3">
            AURÉLIA Collection
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">
            Semua Produk Kecantikan Rambut
          </h1>
          <p className="text-charcoal/70 max-w-2xl mx-auto text-sm md:text-base">
            Jelajahi seluruh rangkaian perawatan rambut premium kami. Diformulasikan khusus dengan bahan alami terbaik untuk hasil nyata salon di rumah Anda.
          </p>
        </div>

        {/* Grid Katalog Produk Lengkap */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-20">
          {allProducts.map((product) => (
            <div
              key={product.id}
              className="relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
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
                          i < Math.floor(product.rating) ? 'text-gold fill-gold' : 'text-gray-300'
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
                  <p className="text-sm text-charcoal/60 mb-4 line-clamp-3">
                    {product.description}
                  </p>
                </div>
              </div>

              {/* Price & Action Button */}
              <div className="p-6 pt-0 flex items-center justify-between">
                <span className="font-medium text-charcoal">{product.price}</span>
                <Link
                  href="/#contact" // PERBAIKAN: Diarahkan ke anchor contact halaman utama agar link bekerja dari sini
                  className="px-4 py-2 bg-charcoal text-cream text-xs font-medium rounded-full hover:bg-soft-brown transition-colors duration-300 flex items-center gap-1"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Pesan
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Bagian Footer */}
      <Footer />
    </div>
  );
}