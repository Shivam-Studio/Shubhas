import React from "react";
import { Sparkles, CheckCircle2 } from "lucide-react";
import { InteractiveNodeHub } from "./InteractiveNodeHub";
import { BrandSection } from "./BrandSection";
import { LetsTalkButton } from "./LetsTalkButton";
import { ExploreButton } from "./ExploreButton";

interface HeroProps {
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact }) => {
  return (
    <section className="relative bg-[#0a0a0a] text-white pt-12 sm:pt-20 pb-24 px-4 sm:px-6 lg:px-8 border-b border-white/10 overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] sm:w-[900px] h-[350px] sm:h-[450px] bg-gradient-to-tr from-zinc-800/20 via-zinc-500/10 to-transparent blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16 relative z-10">

        {/* Hero Header Block */}
        <div className="max-w-4xl mx-auto text-center space-y-6">

          {/* Tag above headline */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 text-xs sm:text-sm font-mono text-zinc-300 backdrop-blur-md shadow-sm">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Content Partner for Creators & Founders</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif tracking-tight text-zinc-100 leading-[1.1]">
            One Person. <br className="hidden sm:block" />
            <span className="text-zinc-400 italic font-serif">Every Piece of Content</span> Your Brand Needs.
          </h1>

          {/* Subheadline */}
          <p className="text-zinc-300 text-base sm:text-xl font-sans max-w-2xl mx-auto leading-relaxed font-normal">
            Strategy, scripts, edits, design — I handle it all, so you don't have to manage five different people.
          </p>

          {/* CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <LetsTalkButton
              onClick={onOpenContact}
              size="lg"
              className="w-full sm:w-auto"
            />

            <ExploreButton className="w-full sm:w-auto" />
          </div>

          {/* Feature Highlights Bar */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-zinc-400 font-mono">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Zero Middlemen</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-zinc-700 hidden sm:block" />
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>End-to-End Execution</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-zinc-700 hidden sm:block" />
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Direct Fast Turnaround</span>
            </div>
          </div>

        </div>

        {/* Native Interactive Content Hub Matching Card Style & Animated Nodes */}
        <InteractiveNodeHub />

        {/* Trusted By Brands Section */}
        <BrandSection />

      </div>
    </section>
  );
};

