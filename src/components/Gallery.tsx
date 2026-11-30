import { motion } from 'motion/react';
import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry';
import { SectionHeading } from './SectionHeading';

// 👇 Import each of your images here (rename to match your actual filenames)
import photo1 from '../assets/photo1.jpg';
import photo2 from '../assets/photo2.jpg';
import photo3 from '../assets/photo3.jpg';
import photo4 from '../assets/photo4.jpg';
import photo5 from '../assets/photo5.jpg';
import photo6 from '../assets/photo6.jpg';
import photo7 from '../assets/photo7.jpg';
import photo8 from '../assets/photo8.jpg';
import photo9 from '../assets/photo9.jpg';
import photo10 from '../assets/photo10.jpg';
import photo11 from '../assets/photo11.jpg';
import photo12 from '../assets/photo12.jpg';
import photo13 from '../assets/photo13.jpg';
import photo15 from '../assets/photo15.jpg';
import photo16 from '../assets/photo16.jpeg';
import photo17 from '../assets/photo17.jpeg';
import photo18 from '../assets/photo18.png';

export function Gallery() {
  const images = [
    { src: photo1, alt: 'La Sinaise' },
    { src: photo2, alt: 'La Sinaise' },
    { src: photo3, alt: 'La Sinaise' },
    { src: photo4, alt: 'La Sinaise' },
    { src: photo5, alt: 'La Sinaise' },
    { src: photo6, alt: 'La Sinaise' },
    { src: photo7, alt: 'La Sinaise' },
    { src: photo8, alt: 'La Sinaise' },
    { src: photo9, alt: 'La Sinaise' },
    { src: photo10, alt: 'La Sinaise' },
    { src: photo11, alt: 'La Sinaise' },
    { src: photo12, alt: 'La Sinaise' },
    { src: photo13, alt: 'La Sinaise' },
    { src: photo15, alt: 'La Sinaise' },
    { src: photo16, alt: 'La Sinaise' },
    { src: photo17, alt: 'La Sinaise' },
    { src: photo18, alt: 'La Sinaise' },
  ];

  return (
    <section id="gallery" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow="Galerie photo" title="Découvrez La Sinaise en images">
          <p>
            Retrouvez toutes les photos du gîte, de ses chambres, de ses équipements et de son environnement pour
            préparer votre prochain séjour.
          </p>
        </SectionHeading>

        <ResponsiveMasonry
          columnsCountBreakPoints={{ 0: 2, 1024: 3 }}
          gutterBreakPoints={{ 0: 10, 640: 16 }}
        >
        <Masonry>
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl transition-shadow cursor-pointer"
              whileHover={{ y: -5 }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-auto object-cover"
              />
            </motion.div>
          ))}
        </Masonry>
        </ResponsiveMasonry>
      </div>
    </section>
  );
}