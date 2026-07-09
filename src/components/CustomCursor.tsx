import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useCursor } from '../context/CursorContext';

export const CustomCursor = () => {
  const { cursorVariant, cursorText } = useCursor();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 8,
      y: mousePosition.y - 8,
      backgroundColor: 'transparent',
      border: '1px solid #F2B8C6',
      width: 16,
      height: 16,
    },
    link: {
      x: mousePosition.x - 24,
      y: mousePosition.y - 24,
      backgroundColor: 'rgba(242, 184, 198, 0.2)',
      border: '1px solid #F2B8C6',
      width: 48,
      height: 48,
    },
    project: {
      x: mousePosition.x - 40,
      y: mousePosition.y - 40,
      backgroundColor: '#F2B8C6',
      border: 'none',
      width: 80,
      height: 80,
    }
  };

  const dotVariants = {
    default: {
      x: mousePosition.x - 2,
      y: mousePosition.y - 2,
      opacity: 1,
    },
    link: {
      x: mousePosition.x - 2,
      y: mousePosition.y - 2,
      opacity: 0,
    },
    project: {
      x: mousePosition.x - 2,
      y: mousePosition.y - 2,
      opacity: 0,
    }
  };

  return (
    <>
      <motion.div
        className="hidden md:flex fixed top-0 left-0 rounded-full pointer-events-none z-[100] items-center justify-center text-white text-xs font-medium text-center shadow-lg mix-blend-difference"
        variants={variants}
        animate={cursorVariant}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
      >
        {cursorVariant === 'project' && <span className="opacity-100 mix-blend-normal">{cursorText || 'View'}</span>}
      </motion.div>
      <motion.div
        className="hidden md:block fixed top-0 left-0 w-1 h-1 bg-theme-coral rounded-full pointer-events-none z-[101] mix-blend-difference"
        variants={dotVariants}
        animate={cursorVariant}
        transition={{ type: 'spring', stiffness: 1000, damping: 50 }}
      />
    </>
  );
};
