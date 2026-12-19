import { useRef } from 'react';
import CursorGlow from './components/CursorGlow.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Committee from './components/Committee.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const heroSlotRef = useRef(null);

  return (
    <div className="relative min-h-screen bg-[#050505] font-sans text-white antialiased overflow-x-hidden">
      <CursorGlow />
      <Header heroSlotRef={heroSlotRef} />
      <div className="relative z-10">
        <Hero heroSlotRef={heroSlotRef} />
        <About />
        <Committee />
        <Footer />
      </div>
    </div>
  );
}
