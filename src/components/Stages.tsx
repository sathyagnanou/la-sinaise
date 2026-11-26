import { motion } from 'motion/react';
import { Flower2, BookOpen, Palette, Martini } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

export function Stages() {
  const activities = [
    { icon: Flower2, name: 'Bien-être', description: 'Yoga, méditation, relaxation et retraites bien-être.' },
    { icon: BookOpen, name: 'Littérature', description: "Ateliers d'écriture, cercles de lecture et rencontres littéraires." },
    { icon: Palette, name: 'Arts créatifs', description: 'Dessin, peinture et activités artistiques.' },
    { icon: Martini, name: 'Art de vivre', description: 'Ateliers de mixologie, création de cocktails et découvertes gustatives.' },
  ];

  return (
    <section id="stages" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow="Stages, ateliers & séjours" title="Un lieu pour se retrouver, apprendre, créer et se ressourcer">
          <p>
            Vous êtes professeur de yoga, artiste, écrivain, animateur d'ateliers ou professionnel dans un domaine
            créatif, culturel ou du bien-être ?
          </p>
          <p>
            La Sinaise vous accueille pour organiser vos stages, ateliers et séjours thématiques au cœur de la campagne
            berrichonne.
          </p>
          <p>
            Dans un environnement calme et verdoyant, profitez d'un cadre propice à la détente, à la créativité, à la
            découverte et au partage.
          </p>
        </SectionHeading>

        <h3 className="text-3xl text-[#1F3A1F] text-center mb-10">
          Les activités que vous pouvez organiser dans le gîte ou dans le jardin
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-white shadow-md hover:shadow-xl transition-all text-center"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#69B53F] to-[#8FAE7B] flex items-center justify-center mb-4 mx-auto">
                <activity.icon className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl text-[#1F3A1F] mb-2">{activity.name}</h4>
              <p className="text-sm text-[#1F3A1F]/60">{activity.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 max-w-3xl mx-auto text-center"
        >
          <h3 className="text-3xl text-[#1F3A1F] mb-6">Organisez votre séjour à La Sinaise</h3>
          <div className="space-y-4 text-lg text-[#1F3A1F]/70 leading-relaxed">
            <p>
              Avec ses cinq chambres et sa capacité d'accueil de 15 personnes, notre gîte permet aux intervenants et aux
              participants de séjourner ensemble pendant plusieurs jours.
            </p>
            <p>
              Entre les activités, chacun pourra profiter du jardin, de la terrasse, de la piscine en saison et des
              espaces de détente.
            </p>
            <p className="text-[#1F3A1F]">
              Vous recherchez un lieu pour organiser votre prochain stage ou atelier ?<br />
              Contactez-nous pour nous présenter votre projet et étudier ensemble les possibilités d'accueil.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-block mt-8 px-8 py-3 bg-[#69B53F] text-white rounded-full hover:bg-[#1F3A1F] transition-colors"
          >
            Nous contacter
          </a>
          <p className="mt-6 text-sm text-[#1F3A1F]/50 italic">
            Les espaces de pratique sont à organiser en fonction de la nature de l'activité et des conditions
            météorologiques.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
