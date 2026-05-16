import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { Accommodation } from './components/Accommodation';
import { Amenities } from './components/Amenities';
import { SocialLinks } from './components/SocialLinks';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F6F2]">
      <Header />
      <Hero />
      <About />
      <Gallery />
      <Accommodation />
      <Amenities />
      <SocialLinks />
      <Footer />
    </div>
  );
}