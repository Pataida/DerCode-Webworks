"use client";

import React from "react";
import Image from "next/image";

const skills = [
  "Next.js",
  "TypeScript",
  "Tailwind",
  "React",
  "PHP",
  "C#",
  "MySQL",
  "Bootstrap",
];

const education = [
  {
    title: "Level 5 Diploma in Computing",
    institution: "NCC Education",
    date: "JUL 2024",
  },
  {
    title: "Level 4 Diploma in Computing",
    institution: "NCC Education",
    date: "JUN 2023",
  },
];

export default function ContactMobile() {
  const whatsappUrl = `https://wa.me/263778761205?text=${encodeURIComponent(
    "Hi Pataida, I've seen your portfolio and I'd like to discuss a project.",
  )}`;

  return (
    <section className="relative w-full h-[100dvh] bg-[#030303] flex items-center justify-center overflow-hidden">
      {/* 1. BACKGROUND LOGO */}
      <div className="absolute inset-0 z-0 flex items-center justify-center p-6">
        <Image
          src="/DerCode-logo.png"
          alt="DerCode Logo"
          width={2000}
          height={1333}
          className="w-full h-auto object-contain scale-110 opacity-40 select-none"
          priority
        />
      </div>

      {/* 2. THE CARD (Border Removed) */}
      <div
        className="relative z-10 w-[90vw] h-[80%] rounded-[32px] overflow-hidden"
        style={{
          background: "rgba(255, 255, 255, 0.02)",
          backdropFilter: "blur(12px) saturate(120%)",
          WebkitBackdropFilter: "blur(12px) saturate(120%)",
          // Removed: border: "1px solid rgba(255, 255, 255, 0.1)",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.8)", // Increased shadow to define edges without a border
        }}
      >
        {/* 3. INNER CONTENT */}
        <div className="w-full h-full flex flex-col px-7 py-10 overflow-y-auto scrollbar-hide">
          {/* HEADER */}
          <div className="text-center mb-8">
            <h2 className="text-[28px] font-black text-white uppercase tracking-tighter leading-tight">
              Pataida Deron Chida
            </h2>
            <p className="text-white/40 font-mono text-[10px] uppercase tracking-[0.3em] mt-3">
              Website Designer & Developer
            </p>
          </div>

          {/* BODY CONTENT */}
          <div className="flex flex-col gap-8">
            {/* STACK */}
            <div>
              <p className="text-white/30 font-mono text-[9px] uppercase tracking-widest mb-3">
                Stack
              </p>
              <p className="text-white text-[13px] leading-relaxed font-medium">
                Expertise in {skills.join(", ")}.
              </p>
            </div>

            {/* EDUCATION */}
            <div>
              <p className="text-white/30 font-mono text-[9px] uppercase tracking-widest mb-4">
                Education
              </p>
              <div className="flex flex-col gap-5">
                {education.map((edu, i) => (
                  <div key={i}>
                    <p className="text-white text-[12px] font-bold leading-tight">
                      {edu.title}
                    </p>
                    <p className="text-white/40 text-[9px] uppercase mt-1">
                      {edu.institution} <span className="mx-1">·</span>{" "}
                      {edu.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* CONTACT SECTION */}
            <div className="flex flex-col gap-4 mt-2 pt-4 border-t border-white/5">
              <p className="text-white/30 font-mono text-[9px] uppercase tracking-widest mb-1">
                Direct Contact
              </p>

              <div className="flex items-center gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-underline active:scale-90 transition-transform flex-shrink-0"
                >
                  <Image
                    src="/WhatsApp-logo.svg"
                    alt="WhatsApp"
                    width={20}
                    height={20}
                    className="w-5 h-5 block"
                  />
                </a>
                <p
                  suppressHydrationWarning
                  className="text-[13px] font-medium text-white/90 tracking-tight"
                >
                  <span className="text-blue-500 font-bold mr-2">WhatsApp</span>{" "}
                  +263 77 876 1205
                </p>
              </div>

              <div className="flex items-center gap-4">
                <a
                  href="mailto:pataidachida@gmail.com"
                  className="no-underline active:scale-90 transition-transform flex-shrink-0"
                >
                  <Image
                    src="/gmail-logo.svg"
                    alt="Email"
                    width={20}
                    height={20}
                    className="w-5 h-5 block"
                  />
                </a>
                <p className="text-[13px] font-medium text-white/90 tracking-tight whitespace-nowrap">
                  <span className="text-blue-500 font-bold mr-2">Email</span>{" "}
                  pataidachida@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
