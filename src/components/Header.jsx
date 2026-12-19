import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Committee', href: '#committee' },
];

export default function Header({ heroSlotRef }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerSlotRef = useRef(null);
  const logoRef = useRef(null);

  const { scrollY } = useScroll();
  const scrollProgress = useTransform(scrollY, [0, 140], [0, 1], { clamp: true });
  const smoothProgress = useSpring(scrollProgress, { stiffness: 180, damping: 24, mass: 0.1 });

  const [heroTransform, setHeroTransform] = useState({ x: 0, y: 0, scale: 2.6 });

  const computeTransform = useCallback(() => {
    if (heroSlotRef?.current && headerSlotRef?.current) {
      const heroRect = heroSlotRef.current.getBoundingClientRect();
      const headerRect = headerSlotRef.current.getBoundingClientRect();
      const heroCenterX = heroRect.left + heroRect.width / 2;
      const heroCenterY = heroRect.top + window.scrollY + heroRect.height / 2;
      const logoWidth = logoRef.current ? logoRef.current.offsetWidth : 150;
      const headerCenterX = headerRect.left + logoWidth / 2;
      const headerCenterY = headerRect.top + headerRect.height / 2;
      const deltaX = heroCenterX - headerCenterX;
      const deltaY = heroCenterY - headerCenterY;
      const width = window.innerWidth;
      let scale = 2.8;
      if (width < 640) {
        scale = 1.8;
      } else if (width < 1024) {
        scale = 2.3;
      }
      setHeroTransform({ x: deltaX, y: deltaY, scale });
    }
  }, [heroSlotRef]);

  useEffect(() => {
    computeTransform();
    window.addEventListener('resize', computeTransform, { passive: true });
    window.addEventListener('orientationchange', computeTransform, { passive: true });
    const t1 = setTimeout(computeTransform, 100);
    const t2 = setTimeout(computeTransform, 500);
    let observer = null;
    if (heroSlotRef?.current && headerSlotRef?.current) {
      observer = new ResizeObserver(() => computeTransform());
      observer.observe(heroSlotRef.current);
      observer.observe(headerSlotRef.current);
    }
    return () => {
      window.removeEventListener('resize', computeTransform);
      window.removeEventListener('orientationchange', computeTransform);
      clearTimeout(t1);
      clearTimeout(t2);
      if (observer) observer.disconnect();
    };
  }, [computeTransform, heroSlotRef]);

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setIsScrolled(window.scrollY > 80);
    const unsubscribe = scrollY.on('change', (latest) => {
      setIsScrolled(latest > 80);
    });
    return () => unsubscribe();
  }, [scrollY]);

  const handleLogoClick = (e) => {
    if (isScrolled) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const x = useTransform(smoothProgress, (v) => (1 - v) * heroTransform.x);
  const y = useTransform(smoothProgress, (v) => (1 - v) * heroTransform.y);
  const scale = useTransform(smoothProgress, (v) => 1 + (1 - v) * (heroTransform.scale - 1));
  const bgOpacity = useTransform(smoothProgress, [0.1, 0.8], [0, 1]);
  const borderOpacity = useTransform(smoothProgress, [0.2, 0.8], [0, 1]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 py-3 pointer-events-none">
        <motion.div
          style={{ opacity: bgOpacity }}
          className="absolute inset-0 bg-[#050505]/80 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-shadow"
        />
        <motion.div
          style={{ opacity: borderOpacity }}
          className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />
        <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 pointer-events-auto min-h-[44px]">
          <div
            ref={headerSlotRef}
            className="w-[180px] sm:w-[220px] h-[40px] flex items-center relative z-20"
          >
            <motion.div
              ref={logoRef}
              onClick={handleLogoClick}
              style={{
                x,
                y,
                scale,
                transformOrigin: 'center center',
                willChange: 'transform',
              }}
              className={`relative inline-flex items-center gap-1 select-none transform-gpu ${
                isScrolled ? 'group cursor-pointer' : ''
              }`}
            >
              <span className="relative z-10 font-black tracking-tight text-2xl sm:text-3xl flex items-center whitespace-nowrap">
                <a
                  href={isScrolled ? '#hero' : 'https://www.ted.com/tedx'}
                  target={isScrolled ? undefined : '_blank'}
                  rel={isScrolled ? undefined : 'noopener noreferrer'}
                  onClick={handleLogoClick}
                  className={`text-[#E62B1E] drop-shadow-[0_0_20px_rgba(230,43,30,0.85)] transition-all duration-300 focus:outline-none cursor-pointer ${
                    isScrolled
                      ? 'group-hover:drop-shadow-[0_0_30px_rgba(230,43,30,1)] group-hover:brightness-110'
                      : 'hover:drop-shadow-[0_0_30px_rgba(230,43,30,1)] hover:brightness-125'
                  }`}
                  title={isScrolled ? 'TEDxDESPU - Home' : 'TEDx'}
                >
                  TEDx
                </a>
                <a
                  href={isScrolled ? '#hero' : 'https://despu.edu.in/'}
                  target={isScrolled ? undefined : '_blank'}
                  rel={isScrolled ? undefined : 'noopener noreferrer'}
                  onClick={handleLogoClick}
                  className={`text-white tracking-tight ml-0.5 drop-shadow-[0_0_12px_rgba(255,255,255,0.15)] transition-all duration-300 focus:outline-none cursor-pointer ${
                    isScrolled
                      ? 'group-hover:text-gray-100 group-hover:drop-shadow-[0_0_18px_rgba(255,255,255,0.6)]'
                      : 'hover:text-gray-100 hover:drop-shadow-[0_0_18px_rgba(255,255,255,0.7)]'
                  }`}
                  title={isScrolled ? 'TEDxDESPU - Home' : 'DES Pune University'}
                >
                  DESPU
                </a>
              </span>
            </motion.div>
          </div>

          <nav className="hidden md:flex items-center gap-8 relative z-20">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <button
            className="md:hidden relative z-20 p-2 -mr-2 text-gray-300 hover:text-white active:scale-95 transition-all duration-300 rounded-lg hover:bg-white/5"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[60px] z-40 md:hidden bg-[#050505]/95 backdrop-blur-2xl border-b border-white/10 px-6 py-8 shadow-2xl transform-gpu"
          >
            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xl font-medium text-white active:scale-95 transition-transform origin-left block"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
