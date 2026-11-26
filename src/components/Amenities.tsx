import { motion } from 'motion/react';
import { Waves, TreePine, Armchair, Flame, Target, Car, CircleDot, Gamepad2, Mic, PartyPopper } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

type Item = { icon: LucideIcon; name: string; description: string };

function ItemList({ title, items }: { title: string; items: Item[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="p-8 rounded-3xl bg-[#F7F6F2]"
    >
      <h3 className="text-2xl text-[#1F3A1F] mb-6">{title}</h3>
      <ul className="space-y-5">
        {items.map((item) => (
          <li key={item.name} className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#69B53F] to-[#8FAE7B] flex items-center justify-center flex-shrink-0">
              <item.icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-[#1F3A1F]">{item.name}</div>
              <div className="text-sm text-[#1F3A1F]/60">{item.description}</div>
            </div>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function Amenities() {
  const outdoor: Item[] = [
    { icon: Waves, name: 'Piscine', description: 'Piscine extérieure saisonnière avec transats.' },
    { icon: TreePine, name: 'Jardin', description: 'Jardin paysager offrant une vue sur les pâturages.' },
    { icon: Armchair, name: 'Terrasse', description: 'Grande terrasse aménagée avec espace détente et salon de jardin.' },
    { icon: Flame, name: 'Barbecue', description: 'Espace barbecue pour vos repas en plein air.' },
    { icon: Target, name: 'Pétanque', description: 'Terrain de pétanque pour des parties conviviales.' },
    { icon: Car, name: 'Parking', description: 'Parking privé gratuit.' },
  ];

  const games: Item[] = [
    { icon: CircleDot, name: 'Billard', description: 'Pour des parties entre amis.' },
    { icon: Gamepad2, name: 'Baby-foot', description: "Pour retrouver l'esprit des jeux de café." },
    { icon: Mic, name: 'Karaoké', description: 'Pour des soirées musicales et festives.' },
  ];

  return (
    <section id="loisirs" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow="Loisirs & événements" title="Tout le confort pour profiter pleinement de votre séjour">
          <p>
            À La Sinaise, nous avons pensé aux équipements et aux loisirs pour que petits et grands puissent profiter de
            leur séjour.
          </p>
        </SectionHeading>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ItemList title="Détente et espaces extérieurs" items={outdoor} />
          <ItemList title="Jeux et divertissements" items={games} />
        </div>

        {/* Célébrations */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 p-8 sm:p-12 rounded-3xl bg-[#1F3A1F] text-white"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-[#69B53F] flex items-center justify-center flex-shrink-0">
              <PartyPopper className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-3xl">Célébrez les beaux moments de la vie à La Sinaise</h3>
          </div>
          <div className="space-y-4 text-lg text-white/80 leading-relaxed">
            <p>
              Pouvant accueillir jusqu'à 15 personnes, La Sinaise est un lieu idéal pour se retrouver et célébrer les
              occasions qui comptent.
            </p>
            <p>
              Anniversaires, baptêmes, cousinades, réunions de famille, enterrements de vie de jeune fille ou de garçon
              et retrouvailles entre amis : profitez d'un cadre chaleureux pour partager des moments inoubliables dans la
              maison comme dans le jardin.
            </p>
            <p>
              Le jardin, la terrasse, l'espace barbecue et les équipements de loisirs vous permettent de prolonger les
              festivités dans une ambiance conviviale.
            </p>
            <p>
              Après la fête, profitez de vos chambres pour passer la nuit sur place et prolonger le plaisir d'être
              ensemble.
            </p>
            <p>
              À La Sinaise, les plus beaux souvenirs se créent aussi autour d'une table, d'un barbecue, d'une partie de
              pétanque ou d'une soirée karaoké.
            </p>
          </div>
          <p className="mt-8 text-sm text-white/60 italic">
            Les événements et leur organisation sont soumis à un accord préalable, au respect des conditions d'accueil du
            gîte et à la tranquillité du voisinage.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
