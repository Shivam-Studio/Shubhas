import React from "react";
import { PROCESS_STEPS } from "../data";
import { Workflow, CheckCircle2 } from "lucide-react";

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="bg-[#0a0a0a] text-white py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10">
      <div className="max-w-7xl mx-auto space-y-16">

        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-400">
            <Workflow className="w-3.5 h-3.5 text-zinc-200" /> Methodology
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif tracking-tight text-zinc-100">
            How I <span className="text-zinc-500 italic font-serif">Work</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg font-sans">
            A structured, reliable workflow from initial idea to high-converting publish.
          </p>
        </div>

        {/* Process Steps Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="glass-card glass-card-hover rounded-3xl p-8 space-y-6 border border-white/10 flex flex-col justify-between relative group transition-all duration-300"
            >
              <div className="space-y-4">
                {/* Number Badge */}
                <div className="flex items-center justify-between">
                  <span className="text-3xl sm:text-4xl font-serif font-bold text-zinc-600 group-hover:text-emerald-400 transition-colors">
                    {step.number}
                  </span>
                  <CheckCircle2 className="w-5 h-5 text-zinc-700 group-hover:text-emerald-400 transition-colors" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-serif text-white group-hover:text-emerald-300 transition-colors">
                  {step.title}
                </h3>

                {/* Main Description */}
                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-sans font-normal">
                  {step.description}
                </p>
              </div>

              {/* Extra detail note */}
              <div className="pt-4 border-t border-white/10">
                <p className="text-[11px] font-mono text-zinc-400 leading-normal">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
