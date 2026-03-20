"use client";

import React from "react";

const skills = [
  {
    name: "Next.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  {
    name: "TypeScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
    name: "Tailwind CSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "PHP",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  },
  {
    name: "C#",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
  },
  {
    name: "MySQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  {
    name: "Bootstrap 5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  },
];

const education = [
  {
    title: "Level 5 Diploma in Computing",
    institution: "NCC Education",
    date: "July 2024",
  },
  {
    title: "Level 4 Diploma in Computing",
    institution: "NCC Education",
    date: "June 2023",
  },
];

export default function Contact() {
  const whatsappUrl = `https://wa.me/263778761205?text=${encodeURIComponent("Hi Pataida, I've seen your portfolio and I'd like to discuss a project.")}`;

  return (
    <section
      id="contact"
      className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center"
    >
      {/* 1. BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
        <img
          src="/contact-bg.jpg"
          alt="Contact Background"
          className="w-full h-full object-cover select-none"
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"></div>
      </div>

      {/* 2. THE GLASSMORPHIC CARD */}
      <div className="relative z-10 w-[60vw] mx-[15vw] h-[75vh] rounded-[40px] overflow-hidden flex flex-col py-[50px] px-12 backdrop-blur-[40px] bg-white/[0.07] shadow-2xl">
        <div className="w-full flex-grow flex items-stretch gap-[10%]">
          {/* LEFT SIDE: PORTRAIT */}
          <div className="flex-[0.4] flex items-end justify-center bg-white/5 rounded-3xl overflow-visible relative">
            <img
              src="/me.png"
              alt="Pataida Deron Chida"
              className="w-full h-auto object-contain max-h-[110%] scale-110 origin-bottom select-none z-20"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 z-10"></div>
          </div>

          {/* RIGHT SIDE: DETAILS */}
          <div className="flex-[0.6] flex flex-col justify-between bg-white/5 rounded-3xl p-10 relative">
            {/* Header: Identity */}
            <div>
              <h2 className="text-4xl font-black text-white uppercase tracking-tighter leading-none mb-1">
                Pataida Deron Chida
              </h2>
              <p className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.2em] mb-4">
                Website Designer and Developer
              </p>
              <p className="text-white/60 text-xs leading-relaxed max-w-sm">
                Designing visually stimulating websites and business systems.
              </p>
            </div>

            {/* Middle Section: Skills & Education */}
            <div className="grid grid-cols-1 gap-8">
              {/* Stack & Tools */}
              <div>
                <h3 className="text-white/30 font-mono text-[9px] uppercase tracking-widest mb-4">
                  Stack & Tools
                </h3>
                <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                  {skills.map((skill, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className="w-[20px] h-[20px]"
                      />
                      <span className="text-white/70 text-[9px] uppercase font-medium tracking-wide">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <h3 className="text-white/30 font-mono text-[9px] uppercase tracking-widest mb-3">
                  Education
                </h3>
                {education.map((edu, i) => (
                  <div key={i} className="mb-2 last:mb-0">
                    <p className="text-white text-[10px] font-bold leading-tight">
                      {edu.title}
                    </p>
                    <p className="text-white/40 text-[8px] uppercase">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer: Contacts - 30px gap applied here */}
            <div className="flex flex-col gap-8 pt-8 border-t border-white/10">
              {/* WhatsApp */}
              <div className="flex items-center gap-[30px]">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:scale-110 transition-transform"
                >
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                    className="w-[20px] h-[20px]"
                    alt="WhatsApp"
                  />
                </a>
                <div className="flex flex-col leading-tight">
                  <span className="text-white text-[11px] font-bold">
                    +263 77 876 1205
                  </span>
                </div>
              </div>

              {/* Gmail */}
              <div className="flex items-center gap-[30px]">
                <a
                  href="mailto:pataidachida@gmail.com"
                  className="hover:scale-110 transition-transform"
                >
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg"
                    className="w-[20px] h-[20px]"
                    alt="Gmail"
                  />
                </a>
                <div className="flex flex-col leading-tight">
                  <span className="text-white text-[11px] font-bold">
                    pataidachida@gmail.com
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
