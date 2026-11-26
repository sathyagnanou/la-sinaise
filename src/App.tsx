import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { Accommodation } from './components/Accommodation';
import { Amenities } from './components/Amenities';
import { Stages } from './components/Stages';
import { Berry } from './components/Berry';
import { SocialLinks } from './components/SocialLinks';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F6F2]">
      <Header />
      <Hero />
      <About />
      <Accommodation />
      <Amenities />
      <Stages />
      <Berry />
      <Gallery />
      <SocialLinks />
      <Footer />
    </div>
  );
}