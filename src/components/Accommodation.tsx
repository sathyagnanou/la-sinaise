import { motion } from 'motion/react';
import { Bed, Users, Bath } from 'lucide-react';

export function Accommodation() {
  const rooms = [
    { name: 'Chambre 1', description: '1 grand lit double', icon: Bed },
    { name: 'Chambre 2', description: '1 lit double', icon: Bed },
    { name: 'Chambre 3', description: '1 lit double', icon: Bed },
    { name: 'Chambre 4', description: '1 lit double + 1 lit superposé', icon: Bed },
    { name: 'Chambre 5', description: '4 lits doubles', icon: Bed },
    { name: 'Salle de séjour', description: 'Lit sofa', icon: Bed },
  ];

  return (
    <section id="accommodation" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl sm:text-6xl text-[#1F3A1F] mb-6">Hébergement</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#69B53F] to-[#8FAE7B] mx-auto mb-8"></div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-12 mb-16">
            {[
              { Icon: Users, value: '15', label: 'Voyageurs' },
              { Icon: Bed, value: '5', label: 'Chambres' },
              { Icon: Bath, value: '3', label: 'Salle de bain' },
            ].map(({ Icon, value, label }) => (
              <div key={label} className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-[#69B53F]/10 flex items-center justify-center mb-3">
                  <Icon className="w-8 h-8 text-[#69B53F]" />
                </div>
                <div className="text-3xl text-[#1F3A1F] mb-1">{value}</div>
                <div className="text-sm text-[#1F3A1F]/60">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-gradient-to-br from-white to-[#F7F6F2] border border-[#EAEAEA] shadow-lg hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 rounded-full bg-[#8FAE7B]/10 flex items-center justify-center mb-4">
                <room.icon className="w-7 h-7 text-[#8FAE7B]" />
              </div>
              <h3 className="text-2xl text-[#1F3A1F] mb-2">{room.name}</h3>
              <p className="text-[#1F3A1F]/60">{room.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}