import React from "react";
import { motion } from "motion/react";

export const BrandSection: React.FC = () => {
  const logos = [
    {
      id: "ipsum",
      render: () => (
        <div className="flex items-center gap-1 font-black tracking-tighter text-xl sm:text-2xl font-serif">
          <span>IPSUM</span>
          <span className="text-[10px] font-sans -mt-3 font-normal">®</span>
        </div>
      ),
    },
    {
      id: "loop",
      render: () => (
        <div className="flex items-center gap-2">
          <svg className="w-8 h-8 sm:w-10 sm:h-10 fill-current" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20C15.011 20 17.6163 18.3323 18.969 15.8647C18.1729 14.8872 17.6957 13.6288 17.6957 12.2609C17.6957 10.8929 18.1729 9.63459 18.969 8.65706C17.6163 6.18949 15.011 4 12 4ZM28 4C24.989 4 22.3837 6.18949 21.031 8.65706C21.8271 9.63459 22.3043 10.8929 22.3043 12.2609C22.3043 13.6288 21.8271 14.8872 21.031 15.8647C22.3837 18.3323 24.989 20 28 20C32.4183 20 36 16.4183 36 12C36 7.58172 32.4183 4 28 4Z" />
          </svg>
        </div>
      ),
    },
    {
      id: "logoipsum-sphere",
      render: () => (
        <div className="flex items-center gap-2.5">
          <svg className="w-6 h-6 sm:w-7 sm:h-7 fill-current" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.15" />
            <path d="M12 4a8 8 0 100 16 8 8 0 000-16zm0 2a6 6 0 110 12 6 6 0 010-12zm0 2a4 4 0 100 8 4 4 0 000-8zm0 2a2 2 0 110 4 2 2 0 010-4z" fill="currentColor" />
          </svg>
          <span className="font-bold text-lg sm:text-xl font-sans tracking-tight">Logoipsum</span>
        </div>
      ),
    },
    {
      id: "logo-block",
      render: () => (
        <div className="flex items-center gap-2">
          <div className="bg-zinc-100 sm:bg-zinc-900 text-zinc-900 sm:text-white px-2.5 py-1 rounded font-black text-sm tracking-wider font-mono">
            ロゴ
          </div>
        </div>
      ),
    },
    {
      id: "logoipsum-italic",
      render: () => (
        <div className="flex items-center font-black italic tracking-tight text-xl sm:text-2xl font-sans opacity-90">
          <span>logoipsum</span>
          <span className="text-xs -mt-2 ml-0.5">✦</span>
        </div>
      ),
    },
    {
      id: "vertex",
      render: () => (
        <div className="flex items-center gap-2 font-mono font-bold tracking-widest text-lg sm:text-xl">
          <span className="w-3 h-3 border-2 border-current rotate-45 inline-block" />
          <span>VERTEX</span>
        </div>
      ),
    },
    {
      id: "quantum",
      render: () => (
        <div className="flex items-center gap-2 font-sans font-extrabold text-lg sm:text-xl tracking-tight">
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
          <span>QUANTUM</span>
        </div>
      ),
    },
    {
      id: "nexus",
      render: () => (
        <div className="flex items-center gap-1.5 font-serif italic font-bold text-xl sm:text-2xl">
          <span className="text-emerald-500">N</span>EXUS
        </div>
      ),
    },
  ];

  // Quadruple logos array to ensure completely smooth, seamless infinite sliding loop
  const marqueeLogos = [...logos, ...logos, ...logos, ...logos];

  return (
    <div className="max-w-4xl mx-auto mt-8 sm:mt-12">
      {/* Container matching screenshot styling */}
      <div className="relative rounded-2xl sm:rounded-3xl bg-zinc-900/90 sm:bg-white text-zinc-100 sm:text-zinc-900 border border-white/20 sm:border-white/90 py-8 sm:py-10 px-4 sm:px-6 overflow-hidden shadow-2xl backdrop-blur-xl transition-all">
        {/* Subtle Dot Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.08] sm:opacity-[0.12] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
            backgroundSize: "16px 16px",
          }}
        />

        {/* Header Label */}
        <div className="relative z-10 text-center mb-6 sm:mb-8">
          <p className="text-xs sm:text-sm font-medium text-zinc-300 sm:text-zinc-600 font-sans tracking-tight">
            Trusted by 100+ teams
          </p>
        </div>

        {/* Sliding Marquee Track with CSS Mask Fade */}
        <div
          className="relative z-10 overflow-hidden w-full"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 48px, black calc(100% - 48px), transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 48px, black calc(100% - 48px), transparent 100%)",
          }}
        >
          <motion.div
            className="flex items-center gap-12 sm:gap-16 w-max whitespace-nowrap will-change-transform"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 45,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            }}
          >
            {marqueeLogos.map((logo, index) => (
              <div
                key={`${logo.id}-${index}`}
                className="flex items-center justify-center text-zinc-200 sm:text-zinc-800 opacity-80 hover:opacity-100 transition-opacity"
              >
                {logo.render()}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
