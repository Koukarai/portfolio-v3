// src/components/TechMarquee.jsx

const techs = [
  { name: "React", slug: "react" },
  { name: "Tailwind", slug: "tailwindcss" },
  { name: "Figma", slug: "figma" },
  { name: "Maya", slug: "autodeskmaya" },
  { name: "JavaScript", slug: "javascript" },
  { name: "Vite", slug: "vite" },
  { name: "Astro", slug: "astro" },
  { name: "Python", slug: "python" }
];

export default function TechMarquee() {
  return (
    <div className="w-full overflow-hidden whitespace-nowrap border-y border-white/10 py-6 mt-12 mb-32 relative bg-black/50 backdrop-blur-sm">
      
      {/* Subtle gradient fades on the edges */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>

      {/* The scrolling track */}
      <div className="flex animate-marquee w-max items-center">
        {/* We map through the array multiple times for a seamless loop */}
        {[...techs, ...techs, ...techs, ...techs].map((tech, i) => (
          <div 
            key={i} 
            className="group flex items-center gap-4 mx-8 cursor-default"
          >
            {/* The Logo (pulled directly from SimpleIcons) */}
            <img 
              src={`https://cdn.simpleicons.org/${tech.slug}/white`} 
              alt={`${tech.name} logo`}
              className="w-8 h-8 opacity-30 group-hover:opacity-100 transition-opacity duration-300"
            />
            
            {/* The Text - THIS IS THE LINE WE FIXED! Changed {tech} to {tech.name} */}
            <span className="text-xl md:text-2xl font-bold uppercase tracking-widest text-neutral-600 group-hover:text-white transition-colors duration-300">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}