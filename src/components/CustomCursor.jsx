// src/components/CustomCursor.jsx
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0
  });

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener("mousemove", updateMousePosition);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
    };
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 16, // Offset by half the width to center it
      y: mousePosition.y - 16, // Offset by half the height to center it
    }
  };

  return (
    <motion.div
      variants={variants}
      animate="default"
      transition={{ 
        type: "spring", 
        stiffness: 500, 
        damping: 28, 
        mass: 0.5 
      }}
      className="fixed top-0 left-0 w-8 h-8 bg-white rounded-full pointer-events-none z-[999] mix-blend-difference hidden md:block"
    />
  );
}