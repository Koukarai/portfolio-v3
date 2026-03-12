// src/components/Projects.jsx
import { motion } from 'framer-motion';
import { projects } from '../data/projects.js'; // Pulling from your master data file!

export default function Projects() {
  return (
    <section id="work" className="py-32">
      
      <div className="mb-20">
        <h2 className="text-sm font-mono text-neutral-500 uppercase tracking-[0.3em] mb-4 border-b border-white/10 pb-4">
          Selected Works
        </h2>
      </div>

      {/* .slice(0, 3) ensures only the top 3 projects ever show on the homepage */}
      <div className="flex flex-col gap-32">
        {projects.slice(0, 3).map((p, index) => (
          <motion.div 
            key={p.slug}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="group block"
          >
            {/* The Massive Image Window */}
            <a href={`/work/${p.slug}`} className="block relative aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-neutral-900 mb-8 rounded-sm cursor-none">
              
              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
              
              <img 
                src={p.heroImage} 
                alt={p.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
              />
              
              {/* Floating "View Workflow" Pill on Hover */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none tracking-widest text-[10px] md:text-xs font-bold uppercase bg-white text-black px-6 py-3 rounded-full shadow-2xl">
                View Workflow
              </div>
            </a>

            {/* Project Details */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white group-hover:text-neutral-400 transition-colors duration-300">
                {p.title}
              </h3>
              <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
                0{index + 1} / {p.tags}
              </span>
            </div>
            
          </motion.div>
        ))}
      </div>
      
      {/* The View Full Archive Button */}
      <div className="mt-32 text-center border-t border-white/10 pt-20">
        <a 
          href="/work" 
          className="inline-block text-sm font-bold uppercase tracking-widest border-b-2 border-white pb-2 hover:text-neutral-500 hover:border-neutral-500 transition-colors cursor-none"
        >
          View Full Archive ↗
        </a>
      </div>

    </section>
  );
}