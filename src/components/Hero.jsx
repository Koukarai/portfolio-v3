// src/components/Hero.jsx
import { motion } from 'framer-motion';

export default function Hero() {
  // These define the timing and feel of the animation
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, // Delay between each line appearing
        delayChildren: 0.2,
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 80 }, // Start invisible and pushed down
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } // Buttery smooth easing
    }
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center pt-20">
      
      {/* The Background Render - Fades in slowly */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] pointer-events-none grayscale"
      >
        <img src="/images/hero-bg.png" alt="" className="w-full h-full object-contain" />
      </motion.div>

      {/* The Content */}
      <div className="relative z-10">
        
        {/* Top Label */}
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-[10px] font-mono uppercase tracking-[0.4em] text-neutral-500 mb-6 block"
        >
          Master of CS / Kean University
        </motion.span>

        {/* The Animated Headline */}
        <motion.h1 
          variants={container}
          initial="hidden"
          animate="show"
          className="text-6xl md:text-[140px] font-black tracking-tighter leading-[0.85] uppercase mb-12 text-white"
        >
          {/* Line 1 */}
          <div className="overflow-hidden pb-2">
            <motion.div variants={item}>Design-Driven</motion.div>
          </div>
          {/* Line 2 */}
          <div className="overflow-hidden pb-4">
            <motion.div variants={item} className="text-neutral-400">Engineering.</motion.div>
          </div>
        </motion.h1>

        {/* Paragraph Description */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="max-w-2xl text-neutral-400 text-lg md:text-xl leading-relaxed"
        >
          I bridge the gap between Figma and React. Helping brands build high-performance 
          web applications that look as good as they code.
        </motion.p>
        
      </div>
      
    </section>
  );
}