import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { Wine, Mountain, Landmark, PartyPopper } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

function Block({ icon: Icon, title, children, delay = 0 }: { icon: LucideIcon; title: string; children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="p-8 rounded-3xl bg-[#F7F6F2]"
    >
      <div className="flex items-center gap-4 mb-5">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#69B53F] to-[#8FAE7B] flex items-center justify-center flex-shrink-0">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-2xl text-[#1F3A1F]">{title}</h3>
      </div>
      <div className="space-y-4 text-[#1F3A1F]/70 leading-relaxed">{children}</div>
    </motion.div>
  );
}

export function Berry() {
  const nature = [
    { name: 'Le lac de Sidiailles', text: 'une belle destination pour profiter de la nature et des activités de plein air.' },
    { name: 'Randonnées pédestres', text: 'découvrez les chemins de campagne, les forêts et les paysages vallonnés.' },
    { name: 'Balades à vélo', text: 'explorez les petits villages et les routes tranquilles du Berry.' },
  ];

  const heritage = [
    {
      name: 'Nohant et la Maison de George Sand',
      text: "découvrez la demeure de l'écrivaine George Sand et plongez dans son univers, au cœur du Berry.",
    },
    {
      name: "Le château d'Ainay-le-Vieil",
      text: 'admirez cette remarquable forteresse médiévale, ses jardins remarquables et son cadre romantique.',
    },
    {
      name: 'Le village potier des Archers',
      text: "découvrez ce petit hameau du Châtelet, connu pour sa tradition artisanale de la poterie et du travail de la terre. Rencontrez l'univers des artisans et découvrez leurs créations en céramique.",
    },
    {
      name: 'Sur les traces du Grand Meaulnes – Épineuil-le-Fleuriel',
      text: "visitez l'ancienne école d'Alain-Fournier, qui a inspiré son célèbre roman Le Grand Meaulnes. Une promenade pleine de charme sur les traces de l'écrivain et de son enfance.",
    },
  ];

  return (
    <section id="berry" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow="Découvrez le Berry" title="Une région authentique à découvrir">
          <p>
            Séjourner à La Sinaise, c'est aussi partir à la découverte du Berry, une région attachante où se mêlent
            nature, patrimoine, traditions et gastronomie.
          </p>
          <p>
            Entre villages de caractère, vignobles, chemins de randonnée et rencontres avec les producteurs locaux, la
            région offre de nombreuses possibilités d'escapades.
          </p>
        </SectionHeading>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Block icon={Wine} title="Vins et gastronomie berrichonne">
            <p>
              Découvrez les vignobles de Châteaumeillant et leurs vins AOC. Partez à la rencontre des vignerons, visitez
              les domaines et les caves et profitez de dégustations pour découvrir les saveurs du terroir.
            </p>
            <p>
              Laissez-vous également tenter par la cuisine traditionnelle berrichonne, sa charcuterie artisanale, ses
              fromages locaux et ses spécialités régionales.
            </p>
          </Block>

          <Block icon={Mountain} title="Nature, randonnées et balades à vélo" delay={0.1}>
            <ul className="space-y-3">
              {nature.map((item) => (
                <li key={item.name}>
                  <span className="text-[#1F3A1F]">{item.name}</span> : {item.text}
                </li>
              ))}
            </ul>
          </Block>

          <Block icon={Landmark} title="Patrimoine et culture">
            <ul className="space-y-3">
              {heritage.map((item) => (
                <li key={item.name}>
                  <span className="text-[#1F3A1F]">{item.name}</span> : {item.text}
                </li>
              ))}
            </ul>
          </Block>

          <Block icon={PartyPopper} title="Fêtes de village et brocantes" delay={0.1}>
            <p>
              Au fil des saisons, profitez des fêtes de village, des marchés locaux, des brocantes et des animations
              traditionnelles.
            </p>
            <p>
              Autant d'occasions de rencontrer les habitants, de découvrir les savoir-faire locaux et de goûter à la
              convivialité de la vie berrichonne.
            </p>
          </Block>
        </div>

        {/* La douceur de vivre */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 p-8 sm:p-14 rounded-3xl bg-[#1F3A1F] text-white text-center"
        >
          <h3 className="text-3xl sm:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            La douceur de vivre à La Sinaise
          </h3>
          <div className="space-y-4 text-lg text-white/80 leading-relaxed max-w-3xl mx-auto">
            <p>
              Admirer les vaches dans les pâturages, prendre son petit-déjeuner sur la terrasse, partager un barbecue,
              déguster un bon vin de Châteaumeillant, partir en balade ou simplement profiter du calme…
            </p>
            <p>À La Sinaise, on prend le temps de vivre et de savourer les plaisirs simples.</p>
          </div>
          <p className="mt-8 text-xl text-[#8FAE7B] italic">
            La Sinaise, le plaisir de se retrouver, de partager et de découvrir le Berry autrement.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
