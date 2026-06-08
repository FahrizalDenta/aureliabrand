'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation'; // Untuk mendeteksi halaman aktif
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'About', href: '/#about' }, 
  { name: 'Products', href: '/#products' },
  { name: 'Gallery', href: '/#gallery' },
  { name: 'Partnership', href: '/#partnership' },
  { name: 'Contact', href: '/#contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname(); // Mendapatkan alamat URL aktif saat ini

  // Memeriksa apakah user sedang berada di halaman beranda utama (/)
  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    // Hanya jalankan fungsi scroll listener jika berada di halaman beranda
    if (isHomePage) {
      window.addEventListener('scroll', handleScroll);
    } else {
      setScrolled(true); // Jika di halaman lain, paksa navigasi langsung ke mode gelap
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled || !isHomePage
            ? 'bg-cream/95 glass shadow-sm py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo - SEKARANG MENJADI PUTIH DI HEROSECTION, DAN CHARCOAL SAAT DI-SCROLL */}
            <Link href="/" className="relative z-50">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex flex-col"
              >
                {/* PERBAIKAN: Teks AURÉLIA akan berwarna putih saat di hero section, dan menjadi charcoal di halaman lain/saat di-scroll */}
                <span className={`font-serif text-3xl md:text-4xl font-medium tracking-wide transition-colors duration-500 ${
                  isHomePage && !scrolled 
                    ? 'text-white drop-shadow-sm' 
                    : 'text-charcoal'
                }`}>
                  AURÉLIA
                </span>
                
                {/* PERBAIKAN: Sub-teks Premium Haircare akan memutih transparan saat di hero section */}
                <span className={`text-[10px] tracking-[0.35em] uppercase transition-colors duration-500 ${
                  isHomePage && !scrolled 
                    ? 'text-white/80 drop-shadow-sm' 
                    : 'text-soft-brown'
                }`}>
                  Premium Haircare
                </span>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="relative group"
                >
                  {/* Hanya putih jika di Beranda DAN belum di-scroll. Selain itu, berwarna hitam (charcoal) */}
                  <span className={`text-sm font-medium transition-colors duration-500 ${
                    isHomePage && !scrolled 
                      ? 'text-white group-hover:text-white drop-shadow-sm' 
                      : 'text-charcoal/70 group-hover:text-charcoal'
                  }`}>
                    {link.name}
                  </span>
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
              
              {/* Tombol Get in Touch Adaptif */}
              <Link
                href="/#contact"
                className={`px-6 py-2.5 text-sm font-medium rounded-full transition-all duration-500 shadow-md hover:shadow-lg ${
                  isHomePage && !scrolled
                    ? 'bg-white/20 text-white border border-white/30 backdrop-blur-sm hover:bg-white hover:text-charcoal'
                    : 'bg-charcoal text-cream hover:bg-soft-brown'
                }`}
              >
                Get in Touch
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden relative z-50 p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-6 h-6 text-charcoal" />
              ) : (
                /* PERBAIKAN: Tombol hamburger mobile ikut memutih saat di hero section agar kontras */
                <Menu className={`w-6 h-6 transition-colors duration-500 ${
                  isHomePage && !scrolled ? 'text-white drop-shadow-sm' : 'text-charcoal'
                }`} />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 lg:hidden"
          >
            <div className="absolute inset-0 bg-cream/98 glass-strong" />
            <motion.nav
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="relative flex flex-col items-center justify-center h-full gap-8"
            >
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-2xl font-serif text-charcoal hover:text-gold transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Link
                  href="/#contact"
                  onClick={() => setIsOpen(false)}
                  className="px-8 py-3 bg-charcoal text-cream rounded-full hover:bg-soft-brown transition-all duration-300"
                >
                  Get in Touch
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}