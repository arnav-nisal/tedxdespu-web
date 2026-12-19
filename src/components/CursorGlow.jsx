import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorGlow() {
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const [visible, setVisible] = useState(false);

  const smoothX = useSpring(mouseX, { stiffness: 200, damping: 25, mass: 0.1 });
  const smoothY = useSpring(mouseY, { stiffness: 200, damping: 25, mass: 0.1 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY, visible]);

  return (
    <motion.div
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
        opacity: visible ? 1 : 0,
      }}
      className="pointer-events-none fixed top-0 left-0 z-30 w-72 h-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(230,43,30,0.14)_0%,rgba(230,43,30,0.03)_50%,transparent_70%)] transition-opacity duration-500 transform-gpu hidden md:block"
    />
  );
}
