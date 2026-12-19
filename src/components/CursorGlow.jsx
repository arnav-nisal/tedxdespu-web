import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const SPRING_CONFIG = { stiffness: 220, damping: 28, mass: 0.1 };

export default function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const glowRef = useRef(null);
  const visibleRef = useRef(false);
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const smoothX = useSpring(mouseX, SPRING_CONFIG);
  const smoothY = useSpring(mouseY, SPRING_CONFIG);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateEnabled = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    updateEnabled();
    finePointer.addEventListener('change', updateEnabled);
    reducedMotion.addEventListener('change', updateEnabled);

    return () => {
      finePointer.removeEventListener('change', updateEnabled);
      reducedMotion.removeEventListener('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handlePointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visibleRef.current && glowRef.current) {
        visibleRef.current = true;
        glowRef.current.style.opacity = '1';
      }
    };

    const handleMouseLeave = () => {
      if (visibleRef.current && glowRef.current) {
        visibleRef.current = false;
        glowRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      ref={glowRef}
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
        opacity: 0,
        willChange: 'transform, opacity',
        contain: 'strict',
      }}
      className="pointer-events-none fixed top-0 left-0 z-30 w-72 h-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(230,43,30,0.14)_0%,rgba(230,43,30,0.03)_50%,transparent_70%)] transition-opacity duration-500 hidden md:block"
    />
  );
}
