"use client";

import React from "react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full h-screen bg-black flex items-center justify-center overflow-hidden"
    >
      {/* 1. THE BACKGROUND LOGO CONTAINER */}
      <div className="absolute inset-0 z-0 flex items-center justify-center p-20">
        {/* BASE LOGO: Dimmed and Static */}
        <img
          src="/DerCode-logo.png"
          alt="Background Logo Base"
          className="w-full h-full object-contain opacity-10 grayscale-[0.5] select-none"
        />

        {/* SHIMMER LOGO: Layered directly on top */}
        <div className="absolute inset-0 flex items-center justify-center p-20">
          <img
            src="/DerCode-logo.png"
            alt="Logo Shimmer"
            className="w-full h-full object-contain opacity-40 select-none animate-shimmer-ray"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 35%, white 50%, transparent 65%)",
              maskSize: "200% 100%",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 35%, white 50%, transparent 65%)",
              WebkitMaskSize: "200% 100%",
            }}
          />
        </div>
      </div>

      {/* 2. FOREGROUND CONTENT */}
      <div className="relative z-10 text-center">
        <h1 className="text-white text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9]">
          Engineering <br />
          <span className="text-blue-500">Excellence.</span>
        </h1>
        <p className="text-white/40 font-mono text-[10px] tracking-[0.4em] mt-8 uppercase">
          High-End Digital Solutions / Est. 2026
        </p>
      </div>

      {/* 3. VIGNETTE: Softens the screen edges to keep focus on the center */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,black_85%)] z-[1]"></div>
    </section>
  );
}
