import React from "react";
import { motion } from "motion/react";
import { Compass, ArrowDown, Sparkles } from "lucide-react";

interface ExploreButtonProps {
  href?: string;
  className?: string;
}

export const ExploreButton: React.FC<ExploreButtonProps> = ({
  href = "#services",
  className = "",
}) => {
  return (
    <a
      href={href}
      className={`relative group overflow-hidden rounded-full p-[1px] transition-all duration-300 hover:scale-[1.04] active:scale-95 flex items-center justify-center cursor-pointer ${className}`}
    >
      {/* Moving Ambient Border Light Beam */}
      <motion.div
        className="absolute -inset-[100%] w-[300%] h-[300%] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0 240deg, rgba(52, 211, 153, 0.8) 300deg, rgba(255, 255, 255, 0.9) 330deg, transparent 360deg)",
        }}
        animate={{ rotate: 360 }}
        transition={{
          duration: 4,
          ease: "linear",
          repeat: Infinity,
        }}
      />

      {/* Main Glassmorphic Inner Button Container */}
      <div className="relative z-10 w-full h-full bg-zinc-950/80 hover:bg-zinc-900/90 text-white font-medium px-7 py-3.5 sm:px-8 sm:py-4 rounded-full border border-white/15 group-hover:border-emerald-500/50 text-sm sm:text-base backdrop-blur-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-2xl">
        
        {/* Revolving Compass/Target Icon with Pulsing Ambient Ring */}
        <div className="relative flex items-center justify-center shrink-0">
          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 12,
              ease: "linear",
              repeat: Infinity,
            }}
            className="text-emerald-400 group-hover:text-emerald-300 transition-colors"
          >
            <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
          </motion.div>
          {/* Subtle Radar Pulse Circle */}
          <span className="absolute inset-0 rounded-full bg-emerald-400/20 animate-ping pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        {/* Text with 3D Elevating Hover Motion */}
        <span className="relative font-sans tracking-tight text-zinc-100 group-hover:text-white transition-colors">
          Explore What I Do
        </span>

        {/* Hover Pill Tag ("Services") */}
        <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 group-hover:bg-emerald-500/25 transition-all">
          <Sparkles className="w-2.5 h-2.5" />
          <span>Services</span>
        </span>

        {/* Down Arrow with Smooth Bobbing/Translating Motion */}
        <motion.div
          animate={{ y: [0, 3, 0] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-zinc-400 group-hover:text-emerald-400 transition-colors shrink-0"
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </div>
    </a>
  );
};
