import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.jpg';
import { WhatsAppIcon } from './WhatsAppIcon';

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

          <div className="flex items-center gap-3 xl:gap-5">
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
              href="https://www.leboncoin.fr/ad/locations_saisonnieres/2895306388"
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

          {/* WhatsApp */}
          <motion.a
            href="https://wa.me/33659577247"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nous écrire sur WhatsApp"
            title="Nous écrire sur WhatsApp"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            whileHover={{ scale: 1.08 }}
            className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-md hover:bg-[#1DA851] transition-colors flex-shrink-0"
          >
            <WhatsAppIcon className="w-5 h-5" />
          </motion.a>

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
              href="https://www.leboncoin.fr/ad/locations_saisonnieres/2895306388"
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