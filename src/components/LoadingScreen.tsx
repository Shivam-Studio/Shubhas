import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoadingScreenProps {
  onComplete: () => void;
}

const PHRASES = [
  "Crafting Experiences",
  "Building Interfaces",
  "Designing Stories",
  "Loading Creativity",
  "Preparing Portfolio",
  "Almost Ready",
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  // Steps: 'silence' (0-0.5s) -> 'logo' (0.5s-1.3s) -> 'loading' (1.3s-3.5s) -> 'finish' -> 'transition'
  const [step, setStep] = useState<"silence" | "logo" | "loading" | "finish" | "transition">("silence");
  const [progress, setProgress] = useState<number>(0);
  const [phraseIndex, setPhraseIndex] = useState<number>(0);

  // Step 1: 0.5s Black Screen Silence
  useEffect(() => {
    const timer1 = setTimeout(() => {
      setStep("logo");
    }, 500);

    return () => clearTimeout(timer1);
  }, []);

  // Step 2 & 3: Logo Reveal & Progress Animation
  useEffect(() => {
    if (step !== "logo" && step !== "loading") return;

    const timer2 = setTimeout(() => {
      setStep("loading");
    }, 800);

    return () => clearTimeout(timer2);
  }, [step]);

  // Dynamic progress counter animation
  useEffect(() => {
    if (step !== "loading") return;

    let startTime: number | null = null;
    const duration = 2200; // 2.2s loading duration

    let animId: number;

    const updateProgress = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const raw = Math.min(1, elapsed / duration);

      // Smooth custom ease-out cubic curve
      const eased = Math.floor((1 - Math.pow(1 - raw, 3)) * 100);
      const val = Math.min(100, Math.max(1, eased));

      setProgress(val);

      if (raw < 1) {
        animId = requestAnimationFrame(updateProgress);
      } else {
        setProgress(100);
        setStep("finish");
      }
    };

    animId = requestAnimationFrame(updateProgress);

    return () => cancelAnimationFrame(animId);
  }, [step]);

  // Phrase rotation every 700ms during loading
  useEffect(() => {
    if (step !== "loading") return;

    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % PHRASES.length);
    }, 700);

    return () => clearInterval(interval);
  }, [step]);

  // Step 7 & 8: Finish & Circular Reveal Transition
  useEffect(() => {
    if (step !== "finish") return;

    // 200ms pause at 100% with intensified glow before circular reveal transition
    const timer = setTimeout(() => {
      setStep("transition");
      setTimeout(() => {
        onComplete();
      }, 900); // Duration of circular mask expand
    }, 200);

    return () => clearTimeout(timer);
  }, [step, onComplete]);

  // Format double digits (e.g. 01%, 09%, 100%)
  const formattedProgress = progress < 10 ? `0${progress}` : `${progress}`;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#050505] text-white flex flex-col items-center justify-center overflow-hidden select-none pointer-events-auto transition-all duration-700 ${
        step === "transition" ? "pointer-events-none opacity-0 scale-105 filter blur-sm" : "opacity-100"
      }`}
    >
      {/* Background Animated Grain & Noise */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Ambient Floating Dust Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] animate-pulse" style={{ animationDuration: "4s" }} />
      </div>

      {/* Step 1: Complete Silence when step === 'silence' */}
      {step !== "silence" && (
        <div className="relative z-10 flex flex-col items-center justify-center space-y-8">
          
          {/* Logo Container with Circular Energy Ring */}
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center">
            
            {/* SVG Energy Ring Animation */}
            <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 100 100">
              {/* Subtle background track circle */}
              <circle
                cx="50"
                cy="50"
                r="44"
                className="stroke-white/10 fill-none"
                strokeWidth="1.5"
              />
              {/* Drawing Glowing Energy Stroke */}
              <motion.circle
                cx="50"
                cy="50"
                r="44"
                className="stroke-white fill-none"
                strokeWidth="2"
                strokeLinecap="round"
                style={{
                  filter: step === "finish" 
                    ? "drop-shadow(0 0 12px rgba(255,255,255,0.9)) drop-shadow(0 0 25px rgba(52,211,153,0.8))" 
                    : "drop-shadow(0 0 8px rgba(255,255,255,0.6))",
                }}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: progress / 100 }}
                transition={{ ease: "easeInOut", duration: 0.1 }}
              />
            </svg>

            {/* Logo Center Monogram Reveal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-black/60 border border-white/20 backdrop-blur-2xl flex items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.1)] relative z-10"
            >
              <span className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-widest drop-shadow-md">
                S
              </span>
            </motion.div>
          </div>

          {/* Dynamic Percentage Display */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col items-center gap-1"
          >
            <div className="flex items-baseline font-mono text-4xl sm:text-5xl font-extralight tracking-tight text-white">
              <span className="tabular-nums">{formattedProgress}</span>
              <span className="text-emerald-400 text-xl font-sans ml-1 font-light">%</span>
            </div>

            {/* Cycling Status Text Reveal */}
            <div className="h-6 flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={phraseIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="text-xs font-mono text-zinc-400 tracking-[0.2em] uppercase"
                >
                  {PHRASES[phraseIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}

      {/* Circular Iris Reveal Mask overlay during exit transition */}
      {step === "transition" && (
        <motion.div
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 35, opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="absolute w-32 h-32 rounded-full bg-transparent border-[120px] border-black z-50 pointer-events-none"
        />
      )}
    </div>
  );
};
