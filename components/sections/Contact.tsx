'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, Instagram, Facebook, Map } from 'lucide-react';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission - would connect to backend
    console.log('Form submitted:', formData);
    alert('Terima kasih atas pesan Anda! Kami akan segera merespon.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-32 bg-cream overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-sm font-medium text-gold tracking-widest uppercase mb-4">
            Get in Touch
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6">
            Let's Connect
          </h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto">
            Punya pertanyaan tentang produk kami atau peluang kemitraan?
            Kami senang mendengar dari Anda. Hubungi kami dan mari mulai percakapan.
          </p>
        </motion.div>

        {/* Grid Utama untuk Kotak Informasi dan Form */}
        <div className="grid lg:grid-cols-2 gap-16 items-stretch mb-16">
          {/* Contact Info (KOLOM KIRI) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="h-full"
          >
            {/* PERBAIKAN: Menggunakan h-full dan flex agar tinggi kartu sejajar dengan form kanan */}
            <div className="bg-nude rounded-2xl p-8 md:p-10 h-full flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-2xl text-charcoal mb-6">
                  Contact Information
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <h4 className="font-medium text-charcoal mb-1">Email</h4>
                      <a
                        href="mailto:hello@aurelia.id"
                        className="text-soft-brown hover:text-gold transition-colors duration-300"
                      >
                        hello@aurelia.id
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <h4 className="font-medium text-charcoal mb-1">Phone / WhatsApp</h4>
                      <a
                        href="tel:+6282241003741"
                        className="text-soft-brown hover:text-gold transition-colors duration-300"
                      >
                        +62 822-4100-3741
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <h4 className="font-medium text-charcoal mb-1">Office</h4>
                      <p className="text-soft-brown">
                        Jakarta, Indonesia<br />
                        Premium Beauty District
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social Media */}
                <div className="mt-8 pt-8 border-t border-gold/20">
                  <h4 className="font-medium text-charcoal mb-4">Follow Us</h4>
                  <div className="flex gap-4">
                    <a
                      href="https://instagram.com/aurelia.beauty"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-charcoal text-cream flex items-center justify-center hover:bg-gold transition-colors duration-300"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a
                      href="https://facebook.com/aurelia.beauty"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-charcoal text-cream flex items-center justify-center hover:bg-gold transition-colors duration-300"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* PERBAIKAN: Tombol WhatsApp sekarang menetap rapi di dalam bagian paling bawah kartu krem */}
              <div className="mt-8">
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="https://wa.me/6281234567890?text=Hi%20AUR%C3%89LIA!%20Saya%20tertarik%20dengan%20produk%20Anda."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full px-8 py-4 bg-[#25D366] text-white rounded-2xl font-medium hover:bg-[#22c55e] transition-colors duration-300 shadow-lg"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Chat on WhatsApp
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form (KOLOM KANAN) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="h-full"
          >
            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-xl h-full">
              <h3 className="font-serif text-2xl text-charcoal mb-6">
                Send Us a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-charcoal mb-2"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gold/20 bg-nude/50 text-charcoal placeholder-soft-brown focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all duration-300"
                    placeholder="Masukkan nama lengkap"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-charcoal mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gold/20 bg-nude/50 text-charcoal placeholder-soft-brown focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all duration-300"
                    placeholder="email@contoh.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-medium text-charcoal mb-2"
                  >
                    Perusahaan (Opsional)
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gold/20 bg-nude/50 text-charcoal placeholder-soft-brown focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all duration-300"
                    placeholder="Nama perusahaan Anda"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-charcoal mb-2"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-gold/20 bg-nude/50 text-charcoal placeholder-soft-brown focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all duration-300 resize-none"
                    placeholder="Ceritakan kebutuhan atau pertanyaan Anda..."
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full px-8 py-4 bg-charcoal text-cream rounded-xl font-medium hover:bg-soft-brown transition-colors duration-300 flex items-center justify-center gap-2 shadow-lg"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* PERBAIKAN UTAMA: MENAMBAHKAN SATU KOLOM BARU DI BAWAH UTK GOOGLE MAPS (FULL WIDTH) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="w-full"
        >
          <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-2xl relative border border-gold/10 group">
            <iframe
              title="AURÉLIA Office Google Maps Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2574828114497!2d106.8052601!3d-6.2297465!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f150493019d3%3A0x9a8501e5ef6860d!2sSudirman%20Central%20Business%20District!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
              className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Tombol Melayang untuk Buka Google Maps Langsung (Redirect Tab Baru) */}
            <a
              href="https://maps.google.com/?q=Sudirman+Central+Business+District"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-5 right-5 px-5 py-3 bg-charcoal/95 text-cream text-sm font-medium rounded-xl flex items-center gap-2 hover:bg-gold hover:text-charcoal transition-all duration-300 shadow-xl backdrop-blur-sm"
            >
              <Map className="w-4 h-4" />
              Buka di Google Maps
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}