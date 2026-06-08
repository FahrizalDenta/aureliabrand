'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { X } from 'lucide-react';

const galleryImages = [
  {
    id: 1,
    src: 'images/gallery1.jpeg',
    alt: 'Premium haircare product',
    category: 'Product',
    span: 'col-span-2 row-span-2',
  },
  {
    id: 2,
    src: 'images/gallery2.jpeg',
    alt: 'Elegant beauty lifestyle',
    category: 'Lifestyle',
    span: 'col-span-1',
  },
  {
    id: 3,
    src: 'images/gallery3.jpeg',
    alt: 'Natural ingredients',
    category: 'Ingredients',
    span: 'col-span-1',
  },
  {
    id: 4,
    src: 'images/gallery4.jpeg',
    alt: 'Beauty campaign',
    category: 'Campaign',
    span: 'col-span-1',
  },
  {
    id: 5,
    src: 'images/gallery5.jpeg',
    alt: 'Product detail',
    category: 'Product',
    span: 'col-span-1',
  },
  {
    id: 6,
    src: 'images/homesection.jpeg',
    alt: 'Beauty essentials',
    category: 'Lifestyle',
    span: 'col-span-2',
  },
  {
    id: 7,
    src: 'images/gallery7.jpeg',
    alt: 'Beauty essentials',
    category: 'Lifestyle',
    span: 'col-span-2',
  }
];

export default function BeautyGallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section
      id="gallery"
      ref={ref}
      className="relative py-32 bg-nude overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-medium text-gold tracking-widest uppercase mb-4">
            Visual Story
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6">
            Beauty Gallery
          </h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto">
            Jelajahi momen-momen yang tertangkap dalam elegansi. Visual campaign dan lifestyle photography
            kami menampilkan pengalaman premium dari AURÉLIA.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className={`${image.span} group relative rounded-2xl overflow-hidden cursor-pointer`}
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white uppercase tracking-wider">
                  {image.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 backdrop-blur-sm p-6"
          onClick={() => setSelectedImage(null)}
        >
          <button className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors">
            <X className="w-8 h-8" />
          </button>
          <motion.img
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={selectedImage}
            alt="Gallery image"
            className="max-w-full max-h-[90vh] rounded-lg shadow-2xl"
          />
        </motion.div>
      )}
    </section>
  );
}
