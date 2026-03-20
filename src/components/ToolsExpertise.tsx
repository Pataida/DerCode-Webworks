"use client";

export default function ToolsExpertise() {
  return (
    /* pt-[50px] provides the exact gap from the top border/edge to the header */
    <section
      id="tools"
      className="w-full bg-[#0D0D0D] pb-32 pt-[50px] flex flex-col items-center"
    >
      {/* Container restricted to 90% width = 5% margin on each side */}
      <div className="w-[90%] flex flex-col items-center">
        {/* Header - mb-[80px] provides the exact gap to the first division */}
        <div className="mb-[80px] text-center">
          <h3 className="text-blue-500 font-mono text-3xl tracking-[0.4em] uppercase font-black opacity-60">
            Tools of Expertise
          </h3>
        </div>

        {/* Content Stack */}
        <div className="w-full flex flex-col gap-[100px]">
          {/* --- DIV 1: VS CODE --- */}
          <div className="flex flex-row items-center justify-between w-full">
            {/* Left Box (45%) */}
            <div className="w-[45%] overflow-hidden">
              <img
                src="/vscode-open.jpeg"
                className="w-full h-auto block"
                alt="VS Code Interface"
              />
            </div>

            {/* Right Box (45%) */}
            <div className="w-[45%] flex flex-col items-center justify-center text-center">
              <h4 className="text-4xl md:text-6xl font-bold tracking-tighter leading-[0.85] mb-8 bg-gradient-to-b from-[#27a8f2] to-[#ffffff] bg-clip-text text-transparent uppercase">
                Visual Studio Code
              </h4>
              <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-xl">
                Visual Studio Code is our primary hub for full-stack
                engineering. We choose VS Code for its unparalleled
                customizability and the ability to integrate deep debugging
                tools directly into our workflow. By leveraging its intelligent
                code completion and real-time error checking, we ensure that
                every line of code is not only functional but architecturally
                sound, allowing us to build scalable digital solutions with
                surgical precision.
              </p>
            </div>
          </div>

          {/* --- DIV 2: AFFINITY --- */}
          <div className="flex flex-row items-center justify-between w-full">
            {/* Left Box (45%) */}
            <div className="w-[45%] flex flex-col items-center justify-center text-center">
              <h4 className="text-4xl md:text-6xl font-bold tracking-tighter leading-[0.85] mb-8 bg-gradient-to-b from-[#a7f174] to-[#ffffff] bg-clip-text text-transparent uppercase">
                Affinity Design V2
              </h4>
              <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-xl">
                Affinity Design is our core tool for vector graphics and
                prestige branding. We utilize Affinity because it offers a
                lag-free experience even when handling massive, complex vector
                files. This allows us to push the boundaries of detail in our
                iconography and UI elements. By using its advanced grid systems
                and pixel-perfect export settings, we guarantee that your
                brand’s visual identity remains crisp and high-end across every
                possible screen resolution.
              </p>
            </div>

            {/* Right Box (45%) */}
            <div className="w-[45%] overflow-hidden">
              <img
                src="/affinity-open.jpeg"
                className="w-full h-auto block"
                alt="Affinity Interface"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
