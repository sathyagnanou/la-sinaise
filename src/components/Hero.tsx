import { motion } from 'motion/react';
import { Waves, Wifi, UtensilsCrossed, Car, Snowflake } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import photo14 from '../assets/photo14.jpeg';

export function Hero() {
  return (
    <div className="relative h-[70vh] min-h-[600px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={photo14}
          alt="Le gîte La Sinaise à Châteaumeillant"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1F3A1F]/30 via-transparent to-[#1F3A1F]/50"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-4xl"
        >
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl text-white mb-4 tracking-wide"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            LA SINAISE
          </h1>
          <p className="text-2xl sm:text-3xl text-white mb-4">Votre maison de campagne au cœur du Berry</p>
          <p className="text-lg sm:text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Un lieu pour se retrouver, célébrer, partager et profiter de la douceur de vivre à la campagne.
          </p>

          {/* Booking Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <motion.a
              href="https://www.booking.com/hotel/fr/la-sinaise.fr.html?aid=311089&label=la-sinaise-_EPpR6FxHVtlvbCs1PV1PwS761297144797%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-2469640465919%3Alp9196488%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YVujEjbMrKBV7ahOy8HtCLg&sid=67131db3e28f07b36211e31569f3f7ff&dest_id=-1419088&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1778929251&srpvid=17e24c302ca60352&type=total&ucfs=1&"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-[#69B53F] text-white rounded-full inline-flex items-center justify-center gap-2 transition-all shadow-xl hover:shadow-2xl"
            >
              <span className="text-lg">Réserver sur Booking.com</span>
            </motion.a>
          </div>

          {/* Amenity Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-wrap justify-center gap-6 sm:gap-8"
          >
            {[
              { Icon: Waves, label: 'Piscine' },
              { Icon: Wifi, label: 'Wi-Fi' },
              { Icon: UtensilsCrossed, label: 'Barbecue' },
              { Icon: Car, label: 'Parking' },
              { Icon: Snowflake, label: 'Climatisation' },
            ].map(({ Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-2 text-white">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-sm">{label}</span>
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
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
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