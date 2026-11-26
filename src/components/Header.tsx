import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.jpg';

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
    { name: 'Accueil', href: '#about', description: 'Présentation et photos' },
    { name: 'Le gîte', href: '#gite', description: 'Chambres, capacité et équipements' },
    { name: 'Loisirs & événements', href: '#loisirs', description: 'Billard, baby-foot, karaoké, pétanque, fêtes' },
    { name: 'Stages & ateliers', href: '#stages', description: 'Yoga, méditation, peinture, écriture, mixologie' },
    { name: 'Découvrir le Berry', href: '#berry', description: 'Vignobles, gastronomie, patrimoine, randonnées' },
    { name: 'Galerie photos', href: '#gallery', description: 'Photos du gîte et de la région' },
    { name: 'Contact', href: '#contact', description: 'Booking.com et contact direct' },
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
            <img
              src={logo}
              alt="Gîte La Sinaise – Châteaumeillant"
              className="h-16 w-auto rounded-md bg-white p-1"
            />
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-6">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                title={link.description}
                className={`text-[15px] whitespace-nowrap transition-colors hover:text-[#69B53F] ${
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
              className="px-5 py-2 whitespace-nowrap bg-[#69B53F] text-white rounded-full hover:bg-[#1F3A1F] transition-colors"
            >
              Réserver maintenant
            </motion.a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`xl:hidden p-2 transition-colors ${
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
          className="xl:hidden bg-white border-t border-[#EAEAEA] max-h-[calc(100vh-5rem)] overflow-y-auto"
        >
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-[#1F3A1F] hover:text-[#69B53F] transition-colors"
              >
                <span className="block">{link.name}</span>
                <span className="block text-sm text-[#1F3A1F]/50">{link.description}</span>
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