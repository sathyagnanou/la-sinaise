import { motion } from 'motion/react';
import { Waves, Wifi, UtensilsCrossed, Car, Snowflake } from 'lucide-react';
import photo14 from '../assets/photo14.jpeg';
import heroMobile from '../assets/hero.jpg';

export function Hero() {
  return (
    <div className="relative min-h-[100svh] md:min-h-0 md:h-[70vh] md:min-h-[600px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        {/* hero.jpg sur téléphone, photo14 sur tablette et ordinateur */}
        <picture>
          <source media="(min-width: 768px)" srcSet={photo14} />
          <img
            src={heroMobile}
            alt="Le gîte La Sinaise à Châteaumeillant"
            className="w-full h-full object-cover object-[72%_50%] md:object-center"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/5 to-black/20 md:from-[#1F3A1F]/30 md:via-transparent md:to-[#1F3A1F]/50"></div>
      </div>

      {/* Content */}
      <div className="relative min-h-[100svh] md:min-h-0 md:h-full flex flex-col items-center justify-center text-center px-5 sm:px-6 lg:px-8 pt-28 pb-12 md:pt-20 md:pb-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-4xl"
        >
          <h1
            className="text-4xl sm:text-6xl lg:text-7xl text-white mb-3 sm:mb-4 tracking-wide [text-shadow:0_1px_3px_rgb(0_0_0/0.8),0_2px_12px_rgb(0_0_0/0.6)]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            LA SINAISE
          </h1>
          <p className="text-xl sm:text-3xl text-white mb-3 sm:mb-4 [text-shadow:0_1px_3px_rgb(0_0_0/0.8),0_2px_12px_rgb(0_0_0/0.6)]">Votre maison de campagne au cœur du Berry</p>
          <p className="text-base sm:text-xl text-white mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed [text-shadow:0_1px_3px_rgb(0_0_0/0.8),0_2px_12px_rgb(0_0_0/0.6)]">
            Un lieu pour se retrouver, célébrer, partager et profiter de la douceur de vivre à la campagne.
          </p>

          {/* Booking Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10 sm:mb-16">
            <motion.a
              href="https://www.leboncoin.fr/ad/locations_saisonnieres/2895306388"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-[#69B53F] text-white rounded-full inline-flex items-center justify-center gap-2 transition-all shadow-xl hover:shadow-2xl"
            >
              <span className="text-lg">Réserver dès maintenant !</span>
            </motion.a>
          </div>

          {/* Amenity Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-wrap justify-center gap-x-5 gap-y-4 sm:gap-8"
          >
            {[
              { Icon: Waves, label: 'Piscine' },
              { Icon: Wifi, label: 'Wi-Fi' },
              { Icon: UtensilsCrossed, label: 'Barbecue' },
              { Icon: Car, label: 'Parking' },
              { Icon: Snowflake, label: 'Climatisation' },
            ].map(({ Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-2 text-white">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <span className="text-xs sm:text-sm [text-shadow:0_1px_3px_rgb(0_0_0/0.8),0_2px_12px_rgb(0_0_0/0.6)]">{label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="hidden md:block absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2"
        >
          <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
        </motion.div>
      </motion.div>
    </div>
  );
}