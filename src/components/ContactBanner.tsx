import React from "react";
import { MessageSquare, ArrowRight, Sparkles } from "lucide-react";

interface ContactBannerProps {
  onOpenContact: () => void;
}

export const ContactBanner: React.FC<ContactBannerProps> = ({ onOpenContact }) => {
  return (
    <section id="contact" className="bg-[#0a0a0a] py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10">
      <div className="max-w-5xl mx-auto relative glass-card rounded-3xl p-10 sm:p-16 text-center overflow-hidden shadow-2xl border border-white/15">

        {/* Subtle Ambient Radial Glow */}
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[600px] h-[220px] bg-gradient-to-t from-zinc-500/15 via-zinc-400/5 to-transparent blur-3xl rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-300">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Start A Conversation
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif tracking-tight text-zinc-100 leading-tight">
            Got Content That Needs to <span className="text-zinc-500 italic font-serif">Actually Work?</span>
          </h2>

          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-sans">
            Let's talk about what you're building — and how I can help you tell it right.
          </p>

          <div className="pt-4 flex items-center justify-center">
            <button
              onClick={onOpenContact}
              className="bg-white hover:bg-zinc-200 text-black font-semibold px-9 py-4 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-2 cursor-pointer text-sm sm:text-base"
            >
              <MessageSquare className="w-4 h-4 text-black" />
              <span>Message Me</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
