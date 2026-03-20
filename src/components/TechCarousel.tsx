"use client";

const techStack = [
  { name: "React", icon: "/icons/react.svg" },
  { name: "Next.js", icon: "/icons/nextjs.svg" },
  { name: "TypeScript", icon: "/icons/typescript.svg" },
  { name: "Node.js", icon: "/icons/nodejs.svg" },
  { name: "Tailwind", icon: "/icons/tailwind.svg" },
  { name: "Python", icon: "/icons/python.svg" },
  { name: "PostgreSQL", icon: "/icons/postgres.svg" },
  { name: "Framer Motion", icon: "/icons/framer.svg" },
  { name: "Three.js", icon: "/icons/threejs.svg" },
];

export default function TechCarousel() {
  return (
    <section
      id="tech"
      /* REMOVED 'light-section' to avoid the 100vh global CSS rule */
      className="w-full bg-[#f5f5f7] pt-[50px] pb-[50px] overflow-hidden"
    >
      {/* Header */}
      <div className="mb-[60px] text-center w-full">
        <h3 className="text-[#1d1d1f] font-mono text-3xl tracking-[0.4em] uppercase font-black opacity-30">
          Stack & Technologies
        </h3>
      </div>

      {/* Infinite Marquee Container */}
      <div className="relative flex w-full overflow-hidden py-4">
        {/* The images are small (60x60), so this container is naturally short */}
        <div className="flex animate-marquee whitespace-nowrap">
          {techStack.map((tech, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-6 mx-20 md:mx-40 min-w-[120px]"
            >
              <div className="w-[60px] h-[60px] flex items-center justify-center">
                <img
                  src={tech.icon}
                  alt={tech.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xl font-bold tracking-widest text-[#1d1d1f] uppercase">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        {/* Duplicate Row */}
        <div
          className="flex animate-marquee whitespace-nowrap"
          aria-hidden="true"
        >
          {techStack.map((tech, index) => (
            <div
              key={`dup-${index}`}
              className="flex flex-col items-center gap-6 mx-20 md:mx-40 min-w-[120px]"
            >
              <div className="w-[60px] h-[60px] flex items-center justify-center">
                <img
                  src={tech.icon}
                  alt={tech.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xl font-bold tracking-widest text-[#1d1d1f] uppercase">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
