import { motion } from 'motion/react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  return (
    <footer className="bg-[#1F3A1F] text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-12 mb-12">
          {/* Logo & Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              La Sinaise
            </h3>
            <div className="flex gap-2 mb-4">
              <div className="w-12 h-1 bg-[#69B53F] rounded-full"></div>
              <div className="w-8 h-1 bg-[#8FAE7B] rounded-full"></div>
              <div className="w-4 h-1 bg-[#8FAE7B]/50 rounded-full"></div>
            </div>
            <p className="text-white/70 leading-relaxed">
              La Sinaise, le plaisir de se retrouver, de partager et de découvrir le Berry autrement.
            </p>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl mb-6">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#69B53F] flex-shrink-0 mt-0.5" />
                <a href="mailto:reservationslasinaise@gmail.com" className="text-white/70 hover:text-white transition-colors break-all">
                  reservationslasinaise@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#69B53F] flex-shrink-0 mt-0.5" />
                <span className="text-white/70">
                  <span className="flex items-center gap-2">
                    <a href="tel:+33659577247" className="hover:text-white transition-colors">06 59 57 72 47</a>
                    <a
                      href="https://wa.me/33659577247"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Écrire sur WhatsApp au 06 59 57 72 47"
                      className="text-[#25D366] hover:text-white transition-colors"
                    >
                      <WhatsAppIcon />
                    </a>
                  </span>
                  <a href="tel:+33631685808" className="block hover:text-white transition-colors">06 31 68 58 08</a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#69B53F] flex-shrink-0 mt-0.5" />
                <span className="text-white/70">18 Rue Bazannerie, 18370 Châteaumeillant, France</span>
              </li>
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl mb-6">Suivez-nous</h4>
            <div className="flex gap-4">
                <a href="https://www.instagram.com/la.sinaise/" target="_blank" rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/10 hover:bg-[#69B53F] flex items-center justify-center transition-all hover:scale-110">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                </a>
                <a href="https://www.facebook.com/people/La-sinaise/61568416358130/" target="_blank" rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/10 hover:bg-[#69B53F] flex items-center justify-center transition-all hover:scale-110">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                </a>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}