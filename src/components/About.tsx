import { motion } from 'motion/react';
import { House, Users, Bed, Bath, Waves } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

export function About() {
  const stats = [
    { icon: House, value: '200 m²', label: 'de surface' },
    { icon: Users, value: '15', label: 'voyageurs' },
    { icon: Bed, value: '5', label: 'chambres' },
    { icon: Bath, value: '3', label: 'salles de bains' },
    { icon: Waves, value: 'Piscine', label: 'chauffée saisonnière' },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow="Accueil" title="Votre maison de campagne au cœur du Berry">
          <p>
            Nichée au cœur du Berry, dans le charmant village de Châteaumeillant, La Sinaise vous accueille dans un gîte
            indépendant de 200 m², entièrement équipé et pouvant héberger jusqu'à 15 personnes.
          </p>
          <p>
            Que vous souhaitiez organiser des retrouvailles familiales, célébrer un événement, profiter d'un séjour entre
            amis ou organiser un stage thématique, La Sinaise vous offre un cadre chaleureux et paisible.
          </p>
          <p>
            Avec sa vue sur les pâturages où paissent les vaches, son jardin paysager et son environnement naturel au bord
            de la Sinaise, le gîte invite à ralentir et à profiter des plaisirs simples de la campagne.
          </p>
        </SectionHeading>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-[#F7F6F2] last:col-span-2 sm:last:col-span-1"
            >
              <div className="w-14 h-14 rounded-full bg-[#69B53F]/10 flex items-center justify-center mb-3">
                <stat.icon className="w-7 h-7 text-[#69B53F]" />
              </div>
              <div className="text-2xl text-[#1F3A1F]">{stat.value}</div>
              <div className="text-sm text-[#1F3A1F]/60">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
