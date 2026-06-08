'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Instagram, Facebook, Mail, Heart } from 'lucide-react';

const footerLinks = {
  products: [
    { name: 'Shampoo Collection', href: '#products' },
    { name: 'Conditioner Series', href: '#products' },
    { name: 'Hair Treatment', href: '#products' },
    { name: 'Styling Products', href: '#products' },
  ],
  company: [
    { name: 'About Us', href: '#about' },
    { name: 'Our Story', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Partnership', href: '#partnership' },
  ],
  support: [
    { name: 'Contact Us', href: '#contact' },
    { name: 'FAQ', href: '#contact' },
    { name: 'Distributor Inquiry', href: '#partnership' },
    { name: 'Retail Partnership', href: '#partnership' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-charcoal text-cream overflow-hidden">
      {/* Decorative Top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <div className="flex flex-col">
                <span className="font-serif text-3xl text-cream tracking-wide">
                  AURÉLIA
                </span>
                <span className="text-[10px] tracking-[0.3em] text-cream/50 uppercase">
                  Premium Haircare
                </span>
              </div>
            </Link>
            <p className="text-cream/70 leading-relaxed mb-6 max-w-sm">
              AURÉLIA menghadirkan perawatan rambut premium dengan bahan alami terbaik dan inovasi modern
              untuk hasil rambut sehat dan berkilau setiap hari.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/aurelia.beauty"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-gold/20 transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com/aurelia.beauty"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-gold/20 transition-colors duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="mailto:hello@aurelia.id"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-gold/20 transition-colors duration-300"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-medium text-cream mb-4">Products</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-cream/60 hover:text-gold transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-cream mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-cream/60 hover:text-gold transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-cream mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-cream/60 hover:text-gold transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-cream/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-cream/50 text-sm text-center md:text-left">
              © 2026 AURÉLIA. All rights reserved.
            </p>
            <p className="text-cream/50 text-sm flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-gold fill-gold" /> in Indonesia
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
