import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect } from 'react';
import { useAppStore } from '../../store/useAppStore';

export function CustomCursor() {
  const theme = useAppStore((state) => state.theme);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const x = useSpring(mouseX, { stiffness: 420, damping: 36, mass: 0.35 });
  const y = useSpring(mouseY, { stiffness: 420, damping: 36, mass: 0.35 });

  useEffect(() => {
    function handleMove(event) {
      mouseX.set(event.clientX - 14);
      mouseY.set(event.clientY - 14);
    }

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-7 w-7 rounded-full border md:block"
      style={{
        x,
        y,
        borderColor: theme === 'dark' ? '#F7F1E8' : '#7A4B2F',
        backgroundColor: theme === 'dark' ? 'rgba(247, 241, 232, 0.16)' : 'rgba(122, 75, 47, 0.12)',
        boxShadow: theme === 'dark' ? '0 0 0 10px rgba(247, 241, 232, 0.14)' : '0 0 0 10px rgba(122, 75, 47, 0.10)',
      }}
    />
  );
}
