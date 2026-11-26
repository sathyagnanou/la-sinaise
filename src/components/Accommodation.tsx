import { motion } from 'motion/react';
import { Bed, Sofa, Users, Tv, Snowflake, Wifi, ChefHat, Coffee, WashingMachine, Microwave, CookingPot, UtensilsCrossed } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

export function Accommodation() {
  const rooms = [
    { name: 'Chambre 1', description: '1 grand lit double', icon: Bed },
    { name: 'Chambre 2', description: '1 lit double', icon: Bed },
    { name: 'Chambre 3', description: '1 lit double', icon: Bed },
    { name: 'Chambre 4', description: '1 lit double et 1 lit superposé', icon: Bed },
    { name: 'Chambre 5', description: '4 lits doubles + 1 canapé-lit', icon: Bed },
    { name: 'Salon', description: '1 canapé-lit', icon: Sofa },
  ];

  const comfort = [
    { icon: Tv, name: 'Télévision' },
    { icon: Snowflake, name: 'Climatisation' },
    { icon: Wifi, name: 'Wi-Fi gratuit' },
    { icon: ChefHat, name: 'Cuisine entièrement équipée' },
    { icon: Coffee, name: 'Machine à café' },
    { icon: WashingMachine, name: 'Machine à laver' },
    { icon: UtensilsCrossed, name: 'Lave-vaisselle' },
    { icon: Microwave, name: 'Micro-ondes' },
    { icon: CookingPot, name: 'Four' },
  ];

  return (
    <section id="gite" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow="Le gîte" title="Un espace généreux pour accueillir vos proches">
          <p>
            La Sinaise est une maison indépendante de 200 m² répartie sur trois niveaux, pensée pour accueillir
            confortablement familles et groupes d'amis.
          </p>
          <p>
            Elle dispose de cinq chambres, de trois salles de bains (une par étage), d'un salon avec canapé-lit et
            télévision ainsi que d'une cuisine entièrement équipée.
          </p>
          <p>
            Chacun peut profiter de son espace tout en partageant de beaux moments dans les pièces de vie et les espaces
            extérieurs.
          </p>
        </SectionHeading>

        {/* Capacité et couchages */}
        <h3 className="text-3xl text-[#1F3A1F] text-center mb-10">Capacité et couchages</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room, index) => (
            <motion.div
              key={room.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-white border border-[#EAEAEA] shadow-lg hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 rounded-full bg-[#8FAE7B]/10 flex items-center justify-center mb-4">
                <room.icon className="w-7 h-7 text-[#8FAE7B]" />
              </div>
              <h4 className="text-2xl text-[#1F3A1F] mb-2">{room.name}</h4>
              <p className="text-[#1F3A1F]/60">{room.description}</p>
            </motion.div>
          ))}
        </div>
        <div className="flex justify-center mt-10">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#69B53F] text-white">
            <Users className="w-5 h-5" />
            <span>Capacité maximale : 15 voyageurs</span>
          </div>
        </div>

        {/* Confort intérieur */}
        <h3 className="text-3xl text-[#1F3A1F] text-center mt-20 mb-10">Confort intérieur</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {comfort.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center p-6 rounded-3xl bg-white shadow-md"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#69B53F] to-[#8FAE7B] flex items-center justify-center mb-3">
                <item.icon className="w-7 h-7 text-white" />
              </div>
              <span className="text-[#1F3A1F]">{item.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
