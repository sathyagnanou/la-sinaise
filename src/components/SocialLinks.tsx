import { motion } from 'motion/react';
import { Calendar, Mail, Phone, MapPin } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { WhatsAppIcon } from './WhatsAppIcon';

export function SocialLinks() {

const InstagramIcon = () => (
  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const platforms = [
  { name: 'Leboncoin', icon: Calendar, color: 'from-[#EC5A13] to-[#F78B3D]', url: 'https://www.leboncoin.fr/ad/locations_saisonnieres/2895306388', description: 'Réservez votre séjour.' },
  { name: 'Booking.com', icon: Calendar, color: 'from-[#003580] to-[#0071c2]', url: 'https://www.booking.com/hotel/fr/la-sinaise.fr.html?aid=311089&label=la-sinaise-_EPpR6FxHVtlvbCs1PV1PwS761297144797%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-2469640465919%3Alp9196488%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YVujEjbMrKBV7ahOy8HtCLg&sid=67131db3e28f07b36211e31569f3f7ff&dest_id=-1419088&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1778929251&srpvid=17e24c302ca60352&type=total&ucfs=1&', description: 'Réservez votre séjour.' },
  { name: 'Instagram', icon: InstagramIcon, color: 'from-[#833AB4] via-[#FD1D1D] to-[#F77737]', url: 'https://www.instagram.com/la.sinaise/', description: 'Découvrez La Sinaise en images.' },
  { name: 'Facebook', icon: FacebookIcon, color: 'from-[#1877F2] to-[#0C63D4]', url: 'https://www.facebook.com/people/La-sinaise/61568416358130/', description: 'Suivez nos actualités.' },
];

const contacts = [
  { icon: Mail, label: 'Email', links: [{ value: 'reservationslasinaise@gmail.com', href: 'mailto:reservationslasinaise@gmail.com' }] },
  {
    icon: Phone,
    label: 'Téléphone',
    links: [
      { value: '06 59 57 72 47', href: 'tel:+33659577247', whatsapp: 'https://wa.me/33659577247' },
      { value: '06 31 68 58 08', href: 'tel:+33631685808' },
    ],
  },
  {
    icon: MapPin,
    label: 'Adresse',
    links: [
      {
        value: '18 Rue Bazannerie, 18370 Châteaumeillant, France',
        href: 'https://www.google.com/maps/search/?api=1&query=8+Rue+Bazannerie+18370+Ch%C3%A2teaumeillant',
        external: true,
      },
    ],
  },
];

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow="Contact et réservation" title="Réservez votre séjour">
          <p className="text-[#1F3A1F]">Envie de découvrir La Sinaise ?</p>
          <p>
            Que ce soit pour des vacances en famille, un week-end entre amis, une célébration ou l'organisation d'un
            stage, nous serons heureux de vous accueillir.
          </p>
          <p>Contactez-nous pour connaître les disponibilités et organiser votre séjour.</p>
        </SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {contacts.map((contact, index) => (
            <motion.div
              key={contact.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center p-8 rounded-3xl bg-[#F7F6F2] hover:bg-[#8FAE7B]/10 transition-colors"
            >
              <div className="w-14 h-14 rounded-full bg-[#69B53F]/10 flex items-center justify-center mb-4">
                <contact.icon className="w-7 h-7 text-[#69B53F]" />
              </div>
              <div className="text-sm uppercase tracking-wider text-[#1F3A1F]/50 mb-1">{contact.label}</div>
              {contact.links.map((link) => (
                <div key={link.href} className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-0.5">
                  <a
                    href={link.href}
                    target={'external' in link ? '_blank' : undefined}
                    rel={'external' in link ? 'noopener noreferrer' : undefined}
                    className="text-[#1F3A1F] hover:text-[#69B53F] transition-colors"
                  >
                    {link.value}
                  </a>
                  {'whatsapp' in link && (
                    <a
                      href={link.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Écrire sur WhatsApp au ${link.value}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#25D366] text-white text-sm hover:bg-[#1DA851] transition-colors"
                    >
                      <WhatsAppIcon />
                      WhatsApp
                    </a>
                  )}
                </div>
              ))}
            </motion.div>
          ))}
        </div>

        <h3 className="text-3xl text-[#1F3A1F] text-center mb-10">Retrouvez-nous également sur les réseaux sociaux</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {platforms.map((platform, index) => (
            <motion.a
              key={index}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative p-8 rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${platform.color} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${platform.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <platform.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl text-[#1F3A1F] mb-2">{platform.name}</h3>
                <p className="text-sm text-[#1F3A1F]/60">{platform.description}</p>
              </div>
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-6 h-6 text-[#1F3A1F]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}