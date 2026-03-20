"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

const navTabs = [
  { name: "Core", id: "core" },
  { name: "Tools", id: "tools" },
  { name: "Testing", id: "testing" },
  { name: "Tech", id: "tech" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

export default function NavbarMobile() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.body.style.overflow = isOpen ? "hidden" : "unset";
  }, [isOpen, mounted]);

  if (!mounted) return null;

  const modal = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={() => setIsOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            backgroundColor: "rgba(0, 0, 0, 0.45)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* BORDERLESS MODAL — centered */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "2.5rem",
            }}
          >
            {navTabs.map((tab, i) => (
              <motion.div
                key={tab.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, ease: "easeOut" }}
              >
                <button
                  onClick={() => {
                    const el = document.getElementById(tab.id);
                    if (el) {
                      const offset = el.offsetTop - 60;
                      window.scrollTo({ top: offset, behavior: "smooth" });
                    }
                    setIsOpen(false);
                  }}
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: 300,
                    color: "rgba(255, 255, 255, 0.92)",
                    textTransform: "uppercase",
                    letterSpacing: "0.5em",
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    cursor: "pointer",
                  }}
                >
                  {tab.name}
                </button>
              </motion.div>
            ))}
          </motion.div>

          {/* FOOTER BRANDING */}
          <div
            style={{
              position: "absolute",
              bottom: "2.5rem",
              width: "100%",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontSize: "9px",
                fontWeight: 700,
                color: "rgba(255,255,255,0.22)",
                textTransform: "uppercase",
                letterSpacing: "0.8em",
                margin: 0,
              }}
            >
              DerCode Webworks
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {/* NAVBAR */}
      <header
        className="fixed top-0 left-0 w-full h-[50px] flex items-center justify-center"
        style={{
          zIndex: isOpen ? 99999 : 300,
          backgroundColor: isOpen ? "transparent" : "rgba(255, 255, 255, 0.6)",
          backdropFilter: isOpen ? "none" : "blur(12px)",
          WebkitBackdropFilter: isOpen ? "none" : "blur(12px)",
          transition: "background-color 0.3s ease",
        }}
      >
        <div className="relative w-[90%] h-full flex items-center">
          {/* HAMBURGER / CLOSE */}
          <div className="flex items-center h-full py-[2.5px]">
            {/* HAMBURGER */}
            <button
              onClick={() => setIsOpen(true)}
              className={`h-full aspect-square flex items-center justify-center bg-transparent border-none outline-none transition-all duration-300 ${
                isOpen
                  ? "opacity-0 pointer-events-none absolute"
                  : "opacity-100"
              }`}
            >
              <img
                src="/burger-list-menu-navigation-svgrepo-com.svg"
                alt="Menu"
                className="h-full w-auto object-contain"
              />
            </button>

            {/* CLOSE — red tint */}
            <button
              onClick={() => setIsOpen(false)}
              className={`h-full aspect-square flex items-center justify-center bg-transparent border-none outline-none transition-all duration-300 ${
                isOpen
                  ? "opacity-100"
                  : "opacity-0 pointer-events-none absolute"
              }`}
            >
              <img
                src="/close-svgrepo-com.svg"
                alt="Close"
                className="h-full w-auto object-contain"
                style={{
                  filter:
                    "invert(27%) sepia(90%) saturate(700%) hue-rotate(330deg) brightness(95%)",
                }}
              />
            </button>
          </div>

          {/* LOGO */}
          {!isOpen && (
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center h-full py-[2.5px]">
              <img
                src="/DerCode-logo.png"
                alt="Logo"
                className="h-full w-auto object-contain"
              />
            </div>
          )}
        </div>
      </header>

      {/* PORTAL — renders outside section stacking context */}
      {createPortal(modal, document.body)}
    </>
  );
}
