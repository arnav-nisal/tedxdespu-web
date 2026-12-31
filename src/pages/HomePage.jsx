import { useRef } from 'react';
import { useScroll } from 'framer-motion';
import Header from '../components/Header.jsx';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Committee from '../components/Committee.jsx';
import Footer from '../components/Footer.jsx';

export default function HomePage() {
  const heroSlotRef = useRef(null);
  const { scrollY } = useScroll();

  return (
    <>
      <Header heroSlotRef={heroSlotRef} scrollY={scrollY} />
      <main className="relative z-10">
        <Hero heroSlotRef={heroSlotRef} scrollY={scrollY} />
        <About />
        <Committee />
      </main>
      <Footer />
    </>
  );
}
