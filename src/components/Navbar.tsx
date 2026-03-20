"use client";

import React, { useState, useEffect } from "react";

const navTabs = [
  { name: "Core", id: "core" },
  { name: "Tools", id: "tools" },
  { name: "Testing", id: "testing" },
  { name: "Tech", id: "tech" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observerOptions = {
      root: null,
      // rootMargin: '-20% 0px -70% 0px' makes the 'active' trigger
      // when the section is near the top of the viewport
      rootMargin: "-100px 0px -60% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    navTabs.forEach((tab) => {
      const el = document.getElementById(tab.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      // Offset calculation if you want to stop a bit before the section
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;

      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-5 left-0 w-full z-[100] flex justify-center pointer-events-none">
      <nav
        className="pointer-events-auto w-auto min-w-[500px] h-[50px] rounded-full shadow-2xl flex items-center justify-center gap-10 px-10 transition-all duration-300"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.7)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
        }}
      >
        {/* Logo - Scrolls to Top */}
        <div
          className="flex items-center cursor-pointer flex-shrink-0"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <img
            src="/DerCode-logo.png"
            alt="DerCode Logo"
            className="w-[45px] h-[45px] object-contain"
          />
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-8">
          {navTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => scrollToSection(tab.id)}
              className={`text-[13px] transition-colors duration-300 bg-transparent border-none p-0 cursor-pointer font-bold uppercase tracking-wider whitespace-nowrap ${
                activeSection === tab.id
                  ? "text-blue-600"
                  : "text-black/60 hover:text-black"
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}
