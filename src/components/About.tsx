import { motion } from 'motion/react';
import { Home, Users, Droplets, TreePine, UtensilsCrossed, Wifi, Car, ChefHat } from 'lucide-react';

export function About() {
  const highlights = [
    { icon: Home, text: 'Hébergement privé entier' },
    { icon: Users, text: 'Villa de 200 m²' },
    { icon: Droplets, text: 'Piscine extérieure saisonnière' },
    { icon: TreePine, text: 'Garden and terrace' },
    { icon: UtensilsCrossed, text: 'Espace barbecue' },
    { icon: Users, text: 'Adapté aux familles' },
    { icon: Wifi, text: 'Wi-Fi gratuit' },
    { icon: ChefHat, text: 'Cuisine entièrement équipée' },
    { icon: Car, text: 'Parking privé' },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl sm:text-6xl text-[#1F3A1F] mb-6">
           Votre refuge à la campagne
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#69B53F] to-[#8FAE7B] mx-auto mb-8"></div>
          <p className="text-lg sm:text-xl text-[#1F3A1F]/70 max-w-3xl mx-auto leading-relaxed">
            Nichée au cœur de la campagne française, La Sinaise offre un parfait équilibre entre luxe et nature. Notre villa de 200 m² peut accueillir jusqu’à 15 voyageurs pour des réunions familiales inoubliables, des célébrations ou des séjours paisibles.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {highlights.map((highlight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 p-6 rounded-2xl bg-[#F7F6F2] hover:bg-[#8FAE7B]/10 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-[#69B53F]/10 flex items-center justify-center flex-shrink-0">
                <highlight.icon className="w-6 h-6 text-[#69B53F]" />
              </div>
              <span className="text-[#1F3A1F]">{highlight.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}