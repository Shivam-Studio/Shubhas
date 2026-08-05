import React from "react";
import { Video, PenTool, Sparkles, Layout, ArrowRight, Check } from "lucide-react";
import { SERVICES } from "../data";

interface ServicesSectionProps {
  onOpenContact: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenContact }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Video":
        return <Video className="w-6 h-6 text-emerald-400" />;
      case "PenTool":
        return <PenTool className="w-6 h-6 text-emerald-400" />;
      case "Sparkles":
        return <Sparkles className="w-6 h-6 text-emerald-400" />;
      case "Layout":
        return <Layout className="w-6 h-6 text-emerald-400" />;
      default:
        return <Sparkles className="w-6 h-6 text-emerald-400" />;
    }
  };

  return (
    <section id="services" className="bg-[#0a0a0a] text-white py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10">
      <div className="max-w-7xl mx-auto space-y-16">

        {/* Header Block */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-400">
            <Sparkles className="w-3.5 h-3.5 text-zinc-200" /> Capabilities
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif tracking-tight text-zinc-100">
            What I <span className="text-zinc-500 italic font-serif">Do</span>
          </h2>

          <p className="text-zinc-400 text-base sm:text-lg font-sans">
            One person. Everything your content needs — no team, no middlemen, no confusion.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="glass-card glass-card-hover rounded-3xl p-8 space-y-6 flex flex-col justify-between relative group border border-white/10 transition-all duration-300 hover:border-white/25"
            >
              <div className="space-y-5">
                {/* Number & Icon header */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="text-xs font-mono text-zinc-500 font-bold tracking-widest">
                    SERVICE {service.number}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-serif text-white group-hover:text-emerald-300 transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-zinc-300 text-sm leading-relaxed font-sans font-normal">
                  {service.description}
                </p>

                {/* Highlights List */}
                <div className="pt-4 border-t border-white/10 space-y-2.5">
                  <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">Key Deliverables:</span>
                  <ul className="space-y-2">
                    {service.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-xs text-zinc-300 font-mono">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4">
                <button
                  onClick={onOpenContact}
                  className="w-full py-3 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white font-mono text-xs transition-all flex items-center justify-center gap-2 cursor-pointer group-hover:border-white/30"
                >
                  <span>Request {service.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
