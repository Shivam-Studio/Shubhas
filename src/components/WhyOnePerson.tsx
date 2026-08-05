import React from "react";
import { UserCheck, Users, Zap, ShieldCheck, MessageSquare, ArrowRight } from "lucide-react";
import { COMPARISON_POINTS } from "../data";

interface WhyOnePersonProps {
  onOpenContact: () => void;
}

export const WhyOnePerson: React.FC<WhyOnePersonProps> = ({ onOpenContact }) => {
  return (
    <section id="advantage" className="bg-[#0a0a0a] text-white py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10">
      <div className="max-w-7xl mx-auto space-y-16">

        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-400">
            <UserCheck className="w-3.5 h-3.5 text-zinc-200" /> The Solo Advantage
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif tracking-tight text-zinc-100">
            Why One Dedicated <span className="text-zinc-500 italic font-serif">Content Partner?</span>
          </h2>

          <p className="text-zinc-400 text-base sm:text-lg font-sans">
            No bloated agency fees. No lost context in multi-person slack channels. Just sharp execution.
          </p>
        </div>

        {/* Comparison Table / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Subhash Solo Column */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-emerald-500/30 bg-emerald-950/10 space-y-6 relative overflow-hidden shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold shrink-0">
                <UserCheck className="w-3.5 h-3.5 shrink-0" /> Working With Subhash
              </div>
              <span className="text-xs font-mono text-emerald-400 shrink-0">100% Focused</span>
            </div>

            <h3 className="text-2xl font-serif text-white">Direct Execution & Fast Iteration</h3>

            <ul className="space-y-4 text-xs sm:text-sm font-sans text-zinc-200">
              {COMPARISON_POINTS.map((pt, i) => (
                <li key={i} className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-1">
                  <span className="font-mono text-xs text-emerald-400 font-semibold block uppercase tracking-wider">{pt.feature}</span>
                  <p className="text-zinc-100 font-medium">{pt.solo}</p>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <button
                onClick={onOpenContact}
                className="w-full bg-white hover:bg-zinc-200 text-black font-semibold py-3.5 rounded-full text-xs sm:text-sm transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Partner With Subhash</span>
              </button>
            </div>
          </div>

          {/* Traditional Agency Column */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6 opacity-80">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 text-zinc-400 border border-white/10 text-xs font-mono shrink-0">
                <Users className="w-3.5 h-3.5 shrink-0" /> Traditional Agency / 5 Freelancers
              </div>
              <span className="text-xs font-mono text-zinc-500 shrink-0">High Overhead</span>
            </div>

            <h3 className="text-2xl font-serif text-zinc-300">Middlemen, Delays & Bloat</h3>

            <ul className="space-y-4 text-xs sm:text-sm font-sans text-zinc-400">
              {COMPARISON_POINTS.map((pt, i) => (
                <li key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                  <span className="font-mono text-xs text-zinc-500 font-semibold block uppercase tracking-wider">{pt.feature}</span>
                  <p className="text-zinc-400">{pt.agency}</p>
                </li>
              ))}
            </ul>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center text-xs text-zinc-500 font-mono">
              Result: You spend more time managing people than releasing content.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
