'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Building2, Users, ShoppingBag, PhoneCall, ArrowRight } from 'lucide-react';

const partnershipTypes = [
  {
    icon: Building2,
    title: 'Distributor Partnership',
    description: 'Menjadi distributor resmi untuk wilayah eksklusif dengan dukungan penuh dan margin kompetitif.',
    benefits: ['Wilayah Eksklusif', 'Marketing Support', 'Training Programs', 'Priority Supply'],
  },
  {
    icon: Users,
    title: 'Reseller Program',
    description: 'Bergabung dengan jaringan reseller AURÉLIA dengan harga grosir menarik dan opsi pemesanan fleksibel.',
    benefits: ['Wholesale Pricing', 'Small MOQ', 'Promotional Materials', 'Easy Reordering'],
  },
  {
    icon: ShoppingBag,
    title: 'Retail Collaboration',
    description: 'Berkolaborasi dengan kami untuk penempatan rak premium dan promosi eksklusif di toko.',
    benefits: ['Premium Display', 'In-store Training', 'Promotional Events', 'Customer Support'],
  },
];

export default function Partnership() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="partnership"
      ref={ref}
      className="relative py-32 bg-nude overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/2588099/pexels-photo-2588099.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt=""
          className="w-full h-full object-cover opacity-10"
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
            Partner With Us
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6">
            Grow With AURÉLIA
          </h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto">
            Bergabung dengan jaringan mitra terpercaya kami dan hadirkan perawatan rambut premium
            untuk pelanggan Anda. Kami menyediakan dukungan komprehensif untuk distributor, reseller,
            dan mitra retail.
          </p>
        </motion.div>

        {/* Partnership Types */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {partnershipTypes.map((type, index) => (
            <motion.div
              key={type.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              className="group relative bg-cream rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              {/* Icon */}
              <div className="w-16 h-16 mb-6 bg-gold/10 rounded-2xl flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-300">
                <type.icon className="w-8 h-8 text-gold" />
              </div>

              {/* Content */}
              <h3 className="font-serif text-2xl text-charcoal mb-4">
                {type.title}
              </h3>
              <p className="text-charcoal/70 text-sm mb-6">
                {type.description}
              </p>

              {/* Benefits */}
              <ul className="space-y-2 mb-8">
                {type.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2 text-sm text-charcoal/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                    {benefit}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-soft-brown transition-colors duration-300"
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Highlight CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="relative bg-charcoal rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20">
            <img
              src="https://images.pexels.com/photos/6937904/pexels-photo-6937904.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative p-12 md:p-16 text-center">
            <h3 className="font-serif text-3xl md:text-4xl text-cream mb-4">
              Ready to Partner With Us?
            </h3>
            <p className="text-cream/80 max-w-xl mx-auto mb-8">
              Mari diskusikan bagaimana AURÉLIA dapat membantu mengembangkan bisnis Anda.
              Tim partnership kami siap menciptakan solusi yang disesuaikan untuk kebutuhan Anda.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-gold text-charcoal rounded-full font-medium hover:bg-cream transition-all duration-500"
              >
                <PhoneCall className="w-4 h-4" />
                Contact Partnership Team
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-cream/30 text-cream rounded-full font-medium hover:bg-cream/10 transition-all duration-500 flex items-center gap-2"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
