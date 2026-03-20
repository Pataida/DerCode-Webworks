"use client";

export default function PerformanceTesting() {
  return (
    /* pb-[50px] creates the specific gap between the images and the bottom section border. */
    <section
      id="testing"
      className="w-full bg-[#0D0D0D] pt-[50px] pb-[50px] overflow-hidden flex flex-col items-center justify-center"
    >
      <div className="w-full px-[5%]">
        {/* Header Container */}
        <div className="text-center flex flex-col items-center">
          {/* h3: 3x Size, 3x Weight, and 50px gap from h4 below */}
          <h3 className="text-blue-500 font-mono text-3xl tracking-[0.4em] uppercase font-black opacity-60 mb-[50px]">
            Performance Testing
          </h3>

          {/* h4: 80px gap from the images below */}
          <h4 className="text-2xl md:text-4xl font-bold tracking-tighter leading-[1.3] bg-gradient-to-b from-[#b4cbd9] to-[#8ca7b9] bg-clip-text text-transparent uppercase max-w-[50%] mx-auto mb-[80px]">
            We design and optimize for different screen sizes, to make sure all
            your website visitors learn all they need to know about your
            products or services.
          </h4>
        </div>

        {/* Centered Flex Row Container */}
        <div className="flex flex-row items-end justify-center w-full max-w-5xl mx-auto perspective-2000">
          {/* 1. iPhone (z-index: 3) */}
          <div className="relative z-[3] w-[12%] group transition-transform duration-500 hover:-translate-y-2">
            <img
              src="/iphone-performance.png"
              className="w-full h-auto transition-all duration-700"
              alt="iPhone View"
            />
          </div>

          {/* 2. iPad (z-index: 2) */}
          <div className="relative z-[2] w-[25%] -ml-[4%] group transition-transform duration-500 hover:-translate-y-2">
            <img
              src="/ipad-performance.png"
              className="w-full h-auto transition-all duration-700"
              alt="iPad View"
            />
          </div>

          {/* 3. MacBook (z-index: 1) */}
          <div className="relative z-[1] w-[45%] -ml-[8%] group transition-transform duration-500 hover:-translate-y-2">
            <div className="relative w-full">
              <div
                className="absolute overflow-hidden bg-black"
                style={{
                  top: "11.2%",
                  left: "-2%",
                  width: "100%",
                  height: "78%",
                  zIndex: 0,
                }}
              >
                <img
                  src="/web-screenshot.png"
                  className="w-full h-full object-contain transition-all duration-700"
                  alt="Desktop View"
                />
              </div>

              {/* MacBook Frame */}
              <img
                src="/macbook-frame.png"
                className="relative z-10 w-full h-auto pointer-events-none"
                alt="MacBook Pro"
              />
            </div>

            {/* Stat Tag removed from here for a cleaner look */}
          </div>
        </div>
      </div>
    </section>
  );
}
