import { motion } from 'motion/react';
import { Waves, Car, Bath, Wifi, UtensilsCrossed, Users, Snowflake, Coffee, TreePine, Home } from 'lucide-react';

export function Amenities() {
  const amenities = [
    { icon: Waves, name: 'Piscine extérieure', description: 'Piscine saisonnière avec transats' },
    { icon: Car, name: 'Parking gratuit', description: 'Parking privé sur place' },
    { icon: Bath, name: 'Salle de bain privée', description: '3 salles de bain modernes' },
    { icon: Wifi, name: 'Wi-Fi', description: 'Internet à haut débit' },
    { icon: UtensilsCrossed, name: 'BBQ', description: 'Zone de grillage extérieure' },
    { icon: Users, name: 'Chambres familiales', description: 'Espaces familiaux spacieux' },
    { icon: Snowflake, name: 'Climatisation', description: 'Confort climatisé' },
    { icon: Coffee, name: 'Machine à café', description: 'Installation de café premium' },
    { icon: TreePine, name: 'Jardin', description: 'Terrains paysagers beaux' },
    { icon: Home, name: 'Terrasse', description: 'Grande terrasse extérieure' },
  ];

  return (
    <section id="amenities" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl sm:text-6xl text-[#1F3A1F] mb-6">Équipements haut de gamme</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#69B53F] to-[#8FAE7B] mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {amenities.map((amenity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center text-center p-6 rounded-3xl bg-white shadow-md hover:shadow-xl transition-all"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#69B53F] to-[#8FAE7B] flex items-center justify-center mb-4">
                <amenity.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg text-[#1F3A1F] mb-2">{amenity.name}</h3>
              <p className="text-sm text-[#1F3A1F]/60">{amenity.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}