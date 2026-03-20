"use client";
import { useLayoutEffect, useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

export default function BusinessCore() {
  const [displayText, setDisplayText] = useState("");
  const mainRef = useRef(null);
  const triggerRef = useRef(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const fullMessage =
    "We don't just build websites. We engineer digital assets that move with precision, scale with ease, and reflect the prestige of your business core. From seamless animations to robust architectural foundations, every line of code we write is a step toward your growth. We transform complexity into clarity, ensuring your digital presence is as powerful as your vision.";

  // Force Autoplay on mount
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.log(
          "Autoplay prevented by browser. Interaction required.",
          error,
        );
      });
    }
  }, []);

  useLayoutEffect(() => {
    document.body.style.overflowY = "auto";
    gsap.registerPlugin(ScrollTrigger);

    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: triggerRef.current,
        start: "top top",
        end: "+=1800",
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const charCount = Math.floor(self.progress * fullMessage.length);
          setDisplayText(fullMessage.slice(0, charCount));
        },
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const isComplete = displayText.length === fullMessage.length;

  return (
    <div ref={mainRef} className="relative z-30">
      <section
        ref={triggerRef}
        id="core"
        className="light-section h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-white"
      >
        {/* --- BACKGROUND VIDEO LAYER --- */}
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            disablePictureInPicture
            className="w-full h-full object-cover opacity-20 grayscale pointer-events-none"
          >
            <source src="/core-bg-video.mp4" type="video/mp4" />
          </video>

          {/* WHITE HUE OVERLAY 
              - bg-white/90: Very heavy white tint
              - backdrop-blur: Softens the video further
          */}
          <div className="absolute inset-0 bg-white/90 backdrop-blur-[6px]"></div>
        </div>

        {/* --- CENTERED CONTENT --- */}
        <div className="relative z-10 w-[90%] md:w-[60%] text-center">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold leading-[1.4] tracking-tight text-[#1D1D1F]">
            {displayText}
            <span
              className={`inline-block w-[3px] h-[1em] bg-blue-600 ml-1 translate-y-1 ${
                isComplete ? "opacity-0" : "animate-pulse opacity-100"
              }`}
            />
          </h2>
        </div>

        {/* SCROLL INDICATOR */}
        <div
          className={`absolute bottom-[50px] left-1/2 -translate-x-1/2 flex flex-col items-center transition-all duration-700 z-40 ${
            isComplete ? "opacity-0 translate-y-10" : "opacity-100"
          }`}
        >
          <p className="text-[10px] tracking-[0.6em] uppercase font-black text-black/30 mb-3 select-none">
            Keep Scrolling
          </p>
          <div className="w-5 h-9 border-2 border-black/10 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-blue-600 rounded-full animate-bounce" />
          </div>
        </div>
      </section>
    </div>
  );
}
