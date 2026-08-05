import React from "react";
import { ArrowUpRight } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] text-zinc-400 text-xs pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto space-y-12">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">

          {/* Subhash Brand Info */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black font-serif text-sm font-bold">
                S
              </div>
              <span className="text-xl font-serif tracking-wider text-white">
                Subhash <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block ml-0.5"></span>
              </span>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed max-w-md font-sans">
              Content Partner — Strategy, Scripts, Edits, Design. One person, every piece.
            </p>

            <div className="flex items-center gap-3 pt-2 font-mono text-xs">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:border-white transition-colors flex items-center gap-1"
              >
                <span>Instagram</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:border-white transition-colors flex items-center gap-1"
              >
                <span>Twitter / X</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:border-white transition-colors flex items-center gap-1"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Nav Links Column */}
          <div className="md:col-span-3 space-y-3 font-mono">
            <span className="text-white font-bold uppercase tracking-widest text-[11px] block">Navigation</span>
            <ul className="space-y-2 text-zinc-400 font-sans">
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#process" className="hover:text-white transition-colors">How I Work</a></li>
              <li><a href="#advantage" className="hover:text-white transition-colors">Why One Person</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Quick Contact Info */}
          <div className="md:col-span-3 space-y-3 font-mono">
            <span className="text-white font-bold uppercase tracking-widest text-[11px] block">Get in Touch</span>
            <p className="text-zinc-400 font-sans text-xs leading-relaxed">
              Have a script, video, or content pipeline that needs executing? Message me directly.
            </p>
            <a
              href="#contact"
              className="inline-block text-emerald-400 hover:text-emerald-300 font-mono text-xs underline underline-offset-4"
            >
              Start a project →
            </a>
          </div>

        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500 font-mono">
          <span>© {new Date().getFullYear()} Subhash. All rights reserved.</span>
          <span className="text-zinc-400">One Person. Every Piece of Content Your Brand Needs.</span>
        </div>

      </div>
    </footer>
  );
};
