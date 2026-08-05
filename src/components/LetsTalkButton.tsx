import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

interface LetsTalkButtonProps {
  onClick?: () => void;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const LetsTalkButton: React.FC<LetsTalkButtonProps> = ({
  onClick,
  className = "",
  size = "md",
}) => {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (isClicked) return;

    setIsClicked(true);

    // Micro-delay so user sees the roll animation into primary color before navigating / opening modal
    setTimeout(() => {
      onClick?.();
      setIsClicked(false);
    }, 400);
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-xs gap-1.5",
    md: "px-5 py-2.5 text-xs gap-2",
    lg: "px-7 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base gap-2.5",
  }[size];

  const iconSizes = {
    sm: "w-3 h-3",
    md: "w-3.5 h-3.5",
    lg: "w-4 h-4",
  }[size];

  return (
    <motion.button
      onClick={handleClick}
      animate={
        isClicked
          ? { scale: [1, 0.96, 1.04, 1] }
          : {}
      }
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`relative group overflow-hidden bg-white text-black font-semibold rounded-full shadow-xl transition-all duration-300 hover:scale-[1.04] active:scale-95 flex items-center justify-center whitespace-nowrap cursor-pointer ${sizeClasses} ${className}`}
    >
      {/* Ultra Smooth Revolving Conic Glow Ring Background */}
      <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity">
        <motion.div
          className="absolute -inset-[150%] w-[400%] h-[400%] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0 280deg, rgba(16, 185, 129, 0.6) 320deg, transparent 360deg)",
          }}
          animate={{ rotate: 360 }}
          transition={{
            duration: isClicked ? 0.4 : 3.5,
            ease: "linear",
            repeat: Infinity,
          }}
        />
      </div>

      {/* Click Burst Wave Effect */}
      <AnimatePresence>
        {isClicked && (
          <motion.span
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 2.5, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="absolute inset-0 rounded-full bg-emerald-400/30 pointer-events-none z-0"
          />
        )}
      </AnimatePresence>

      {/* Inner Mask to preserve clean white background */}
      <div className="absolute inset-[1.5px] bg-white rounded-full pointer-events-none transition-colors group-hover:bg-zinc-50" />

      {/* Revolving Star / Sparkle Icon Inside Button */}
      <motion.div
        animate={isClicked ? { rotate: [0, 360] } : { rotate: 360 }}
        transition={{
          duration: isClicked ? 0.4 : 5,
          ease: isClicked ? "easeInOut" : "linear",
          repeat: isClicked ? 0 : Infinity,
        }}
        className="relative z-10 text-emerald-600 flex items-center justify-center shrink-0"
      >
        <Sparkles className={iconSizes} />
      </motion.div>

      {/* Revolving Text Roll Container (Guarantees Text Is 100% Always Visible) */}
      <div className="relative z-10 h-5 overflow-hidden leading-none font-sans">
        <div
          className={`flex flex-col transition-transform duration-300 ease-out ${
            isClicked ? "-translate-y-5" : "group-hover:-translate-y-5"
          }`}
        >
          {/* Front Default Text (Dark Neutral) */}
          <span className="h-5 flex items-center justify-center text-zinc-900 font-semibold tracking-tight whitespace-nowrap shrink-0">
            Let's Talk
          </span>

          {/* Primary Color Text (Primary Emerald on Hover & Click) */}
          <span className="h-5 flex items-center justify-center text-emerald-600 font-bold tracking-tight whitespace-nowrap shrink-0">
            Let's Talk
          </span>
        </div>
      </div>

      {/* Arrow Icon with Click Translate Action */}
      <motion.div
        animate={isClicked ? { x: [0, 5, 0] } : {}}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="relative z-10 flex items-center justify-center shrink-0"
      >
        <ArrowRight
          className={`${iconSizes} transition-colors duration-300 group-hover:translate-x-0.5 ${
            isClicked ? "text-emerald-600" : "text-black"
          }`}
        />
      </motion.div>
    </motion.button>
  );
};
