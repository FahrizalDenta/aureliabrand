'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Building2, Store, Truck, CheckCircle } from 'lucide-react';

const markets = [
  {
    name: 'Guardian',
    logo: 'Guardian',
    description: 'Retailer health & beauty terdepan di Asia Tenggara',
  },
  {
    name: 'Watsons',
    logo: 'Watsons',
    description: 'Retailer health & beauty terbesar di Asia',
  },
  {
    name: 'Sociolla',
    logo: 'Sociolla',
    description: 'Destinasi beauty premium Indonesia',
  },
  {
    name: 'Happy Fresh',
    logo: 'Happy Fresh',
    description: 'Marketplace beauty premium',
  },
];

const capabilities = [
  'Professional Packaging & Branding',
  'Ketersediaan Stok Produk Konsisten',
  'Marketing Support & Materials',
  'Program Training & Edukasi',
  'Quality Assurance & Certification',
  'Opsi Distribusi Fleksibel',
];

export default function ModernMarketReady() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="relative py-32 bg-cream overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 opacity-5">
        <img
          src="https://images.pexels.com/photos/6787592/pexels-photo-6787592.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-sm font-medium text-gold tracking-widest uppercase mb-4">
            Retail Ready
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6">
            Modern Market Ready
          </h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto">
            AURÉLIA siap bermitra dengan modern market premium, distributor, dan reseller
            di seluruh wilayah dengan dukungan penuh dan sistem yang terintegrasi.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="images/modernmarket.jpeg"
                alt="Premium retail display"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-charcoal/40 via-transparent to-transparent" />

              {/* Overlay Text */}
              <div className="absolute bottom-8 left-8 right-8">
                <h3 className="font-serif text-2xl text-white mb-2">
                  Premium Retail Presence
                </h3>
                <p className="text-white/80 text-sm">
                  Siap untuk penempatan rak premium di modern market
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <h3 className="font-serif text-2xl text-charcoal mb-6">
              Comprehensive Retail Support
            </h3>
            <p className="text-charcoal/70 text-sm mb-6">
              Kami menyediakan dukungan penuh untuk memastikan keberhasilan strategi retail Anda.
            </p>
            <div className="grid gap-4">
              {capabilities.map((capability, index) => (
                <motion.div
                  key={capability}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-gold flex-shrink-0" />
                  <span className="text-charcoal/80">{capability}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Partner Markets */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-center font-serif text-2xl text-charcoal mb-10">
            Target Modern Markets
          </h3>
          <p className="text-center text-charcoal/70 text-sm mb-8 max-w-xl mx-auto">
            AURÉLIA telah disiapkan untuk memenuhi standar dan kebutuhan modern market premium
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {markets.map((market, index) => (
              <motion.div
                key={market.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="group bg-nude rounded-xl p-6 hover:bg-white hover:shadow-xl transition-all duration-500 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gold/10 rounded-full flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-300">
                  <Building2 className="w-8 h-8 text-gold" />
                </div>
                <h4 className="font-serif text-lg text-charcoal mb-2">
                  {market.name}
                </h4>
                <p className="text-xs text-soft-brown">
                  {market.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
