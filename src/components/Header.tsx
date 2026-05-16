import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'À propos', href: '#about' },
    { name: 'Galerie', href: '#gallery' },
    { name: 'Hébergement', href: '#accommodation' },
    { name: 'Équipements', href: '#amenities' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.a
            href="#"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3"
          >
            <div className="relative">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 8L32 18V20H8V18L20 8Z" fill="#1F3A1F" />
                <path
                  d="M8 24C10 22 12 22 14 24C16 26 18 26 20 24C22 22 24 22 26 24C28 26 30 26 32 24V28C30 30 28 30 26 28C24 26 22 26 20 28C18 30 16 30 14 28C12 26 10 26 8 28V24Z"
                  fill="#69B53F"
                />
                <path
                  d="M8 30C10 28 12 28 14 30C16 32 18 32 20 30C22 28 24 28 26 30C28 32 30 32 32 30V34C30 36 28 36 26 34C24 32 22 32 20 34C18 36 16 36 14 34C12 32 10 32 8 34V30Z"
                  fill="#8FAE7B"
                  opacity="0.7"
                />
              </svg>
            </div>
            <div>
              <h1
                className={`text-2xl tracking-tight transition-colors ${
                  isScrolled ? 'text-[#1F3A1F]' : 'text-white'
                }`}
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                La Sinaise
              </h1>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`transition-colors hover:text-[#69B53F] ${
                  isScrolled ? 'text-[#1F3A1F]' : 'text-white'
                }`}
              >
                {link.name}
              </motion.a>
            ))}
            <motion.a
              href="https://www.booking.com/hotel/fr/la-sinaise.fr.html?aid=311089&label=la-sinaise-_EPpR6FxHVtlvbCs1PV1PwS761297144797%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-2469640465919%3Alp9196488%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YVujEjbMrKBV7ahOy8HtCLg&sid=67131db3e28f07b36211e31569f3f7ff&dest_id=-1419088&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1778929251&srpvid=17e24c302ca60352&type=total&ucfs=1&"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="px-6 py-2 bg-[#69B53F] text-white rounded-full hover:bg-[#1F3A1F] transition-colors"
            >
              Réserver maintenant
            </motion.a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 transition-colors ${
              isScrolled ? 'text-[#1F3A1F]' : 'text-white'
            }`}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white border-t border-[#EAEAEA]"
        >
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-[#1F3A1F] hover:text-[#69B53F] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://www.booking.com/hotel/fr/la-sinaise.fr.html?aid=311089&label=la-sinaise-_EPpR6FxHVtlvbCs1PV1PwS761297144797%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-2469640465919%3Alp9196488%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YVujEjbMrKBV7ahOy8HtCLg&sid=67131db3e28f07b36211e31569f3f7ff&dest_id=-1419088&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1778929251&srpvid=17e24c302ca60352&type=total&ucfs=1&"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-6 py-2 bg-[#69B53F] text-white rounded-full text-center hover:bg-[#1F3A1F] transition-colors"
            >
              Réserver maintenant
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}