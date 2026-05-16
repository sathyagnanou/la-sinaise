import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Experience() {
  const attractions = [
    { name: 'Golf de Dryades', distance: '5 km' },
    { name: 'Centre de Congrès Athanor', distance: '8 km' },
    { name: 'National Golf', distance: '12 km' },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl sm:text-6xl text-[#1F3A1F] mb-6">The Experience</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#69B53F] to-[#8FAE7B] mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl text-[#1F3A1F] mb-6">Countryside Serenity</h3>
            <p className="text-lg text-[#1F3A1F]/70 mb-6 leading-relaxed">
              Immerse yourself in the tranquil beauty of the French countryside. La Sinaise offers the perfect setting for relaxing family vacations, where time slows down and nature takes center stage.
            </p>
            <p className="text-lg text-[#1F3A1F]/70 mb-6 leading-relaxed">
              Enjoy lazy afternoons by the pool, barbecue evenings under the stars, and peaceful mornings surrounded by lush greenery. Create lasting memories in a space designed for connection and calm.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden shadow-2xl"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1758966392408-f321b025e73b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmcmVuY2glMjBjb3VudHJ5c2lkZSUyMHZpbGxhJTIwcG9vbCUyMHN1bnNldHxlbnwxfHx8fDE3Nzg2NjA2NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="French countryside vineyard"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Nearby Attractions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-3xl text-[#1F3A1F] text-center mb-12">Nearby Attractions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {attractions.map((attraction, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-[#F7F6F2] border border-[#EAEAEA] hover:border-[#8FAE7B] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#69B53F]" />
                  <div>
                    <div className="text-[#1F3A1F]">{attraction.name}</div>
                    <div className="text-sm text-[#1F3A1F]/60">{attraction.distance}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}