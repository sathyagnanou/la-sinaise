import { motion } from 'motion/react';
import Masonry from 'react-responsive-masonry';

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
  ];

  return (
    <section id="gallery" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl sm:text-6xl text-[#1F3A1F] mb-6">
            Découvrez La Sinaise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#69B53F] to-[#8FAE7B] mx-auto"></div>
        </motion.div>

        <Masonry columnsCount={3} gutter="16px">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-shadow cursor-pointer"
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
      </div>
    </section>
  );
}