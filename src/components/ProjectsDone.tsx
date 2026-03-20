"use client";

const projects = [
  {
    title: "Hurudza Butcheries",
    titleColor: "text-[#E31E24]",
    description:
      "A premium farm-to-table retail experience, focusing on high-quality meat sourcing and streamlined inventory management for local communities in Zimbabwe.",
    image: "/projects/hurudza.png",
  },
  {
    title: "The Gentleman’s Corner",
    titleColor: "text-[#5B195B]",
    description:
      "An upscale barbershop brand identity and digital booking platform, blending traditional grooming values with a modern, sleek user experience.",
    image: "/projects/gentlemans-corner.png",
  },
  {
    title: "Liquid Coating",
    titleColor: "text-[#005DAA]",
    description:
      "Specialized industrial-grade protection solutions. We developed a robust digital presence to showcase their high-performance engineered coating solutions.",
    image: "/projects/liquid-coating.png",
  },
];

export default function ProjectsDone() {
  return (
    /* Changed pb-32 to pb-[50px] and added id="projects" */
    <section
      id="projects"
      className="light-section w-full bg-white overflow-x-hidden flex flex-col items-start pt-[50px] pb-[50px]"
    >
      {/* Header - Aligned to 5% margin */}
      <div className="ml-[5vw] mb-[80px]">
        <h3 className="text-[#1d1d1f] font-mono text-3xl tracking-[0.4em] uppercase font-black opacity-30">
          Selected Projects
        </h3>
      </div>

      {/* Projects Stack */}
      <div className="w-full flex flex-col gap-[120px]">
        {" "}
        {/* Reduced gap slightly for tighter flow */}
        {projects.map((project, index) => (
          <div
            key={index}
            className={`w-[90vw] mx-auto flex items-center gap-[5vw] ${
              index === 1 ? "flex-row-reverse" : "flex-row"
            }`}
          >
            {/* FLEX BOX 1: MacBook Side */}
            <div className="flex-1 relative">
              <div className="relative w-full flex items-center justify-center">
                <div
                  className="absolute z-0"
                  style={{
                    top: "10.5%",
                    left: "10%",
                    width: "80%",
                    height: "79%",
                  }}
                >
                  <img
                    src={project.image}
                    className="w-full h-full object-fill"
                    alt={project.title}
                  />
                </div>

                <img
                  src="/macbook-frame.png"
                  className="relative z-10 w-full h-auto pointer-events-none"
                  alt="MacBook Frame"
                />
              </div>
            </div>

            {/* FLEX BOX 2: Text Side */}
            <div className="flex-1 flex flex-col items-start text-left px-4">
              <h4
                className={`text-4xl md:text-5xl font-black tracking-tighter leading-tight mb-6 uppercase ${project.titleColor}`}
              >
                {project.title}
              </h4>
              <div className="w-12 h-1.5 bg-blue-600 mb-8"></div>
              <p className="text-gray-500 text-lg md:text-xl leading-relaxed font-medium max-w-lg">
                {project.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
