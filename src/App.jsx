import { useRef } from 'react';
import { MotionConfig, useScroll } from 'framer-motion';
import CursorGlow from './components/CursorGlow.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Committee from './components/Committee.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const heroSlotRef = useRef(null);
  const { scrollY } = useScroll();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050505] font-sans text-white antialiased overflow-x-hidden">
        <CursorGlow />
        <Header heroSlotRef={heroSlotRef} scrollY={scrollY} />
        <main className="relative z-10">
          <Hero heroSlotRef={heroSlotRef} scrollY={scrollY} />
          <About />
          <Committee />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
