import React, { useState, useEffect } from "react";
import { MessageSquare, Menu, X, ArrowRight } from "lucide-react";
import { LetsTalkButton } from "./LetsTalkButton";

interface HeaderProps {
  onOpenContact: () => void;
  onNavigateHome?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenContact, onNavigateHome }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 280);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleBrandClick = () => {
    if (onNavigateHome) onNavigateHome();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Top Main Header */}
      <header
        className={`bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/10 sticky top-0 z-40 transition-all duration-300 transform ${
          scrolled ? "-translate-y-full opacity-0 pointer-events-none" : "translate-y-0 opacity-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <button onClick={handleBrandClick} className="flex items-center gap-3 group text-left cursor-pointer">
            <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-black font-serif font-bold text-lg group-hover:scale-105 transition-transform shadow-md">
              S
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-serif tracking-tight font-medium text-white flex items-center gap-1.5">
                Subhash <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"></span>
              </span>
              <span className="text-[10px] tracking-[0.15em] text-zinc-400 font-mono uppercase -mt-0.5">
                Content Partner
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#gallery" className="hover:text-white transition-colors">
              Gallery
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center">
            <LetsTalkButton onClick={onOpenContact} size="sm" />
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-zinc-300 hover:text-white p-2"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0c0c0e] border-b border-white/10 px-6 pt-4 pb-6 space-y-4 animate-fade-in">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-zinc-200 hover:text-white font-medium py-1"
            >
              Services
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-zinc-200 hover:text-white font-medium py-1"
            >
              Gallery
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-zinc-200 hover:text-white font-medium py-1"
            >
              FAQ
            </a>

            <div className="pt-4 border-t border-white/10">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full text-center text-black bg-white py-3 rounded-full text-sm font-semibold shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Message Me</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Floating Pill Navigation Bar */}
      <div
        className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ease-out transform ${
          scrolled ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-8 pointer-events-none"
        }`}
      >
        <div className="bg-black/90 backdrop-blur-2xl border border-white/20 rounded-full px-4 sm:px-5 py-2 shadow-2xl flex items-center gap-3.5 sm:gap-5 text-xs font-medium text-zinc-300">
          <button onClick={handleBrandClick} className="flex items-center gap-2 group cursor-pointer shrink-0">
            <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center font-serif font-bold text-xs">
              S
            </div>
            <span className="text-white font-serif font-medium text-sm hidden sm:inline">
              Subhash
            </span>
          </button>

          <div className="h-4 w-px bg-white/15 shrink-0" />

          <nav className="flex items-center gap-3 sm:gap-4 text-zinc-300 text-xs font-sans">
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#gallery" className="hover:text-white transition-colors">
              Gallery
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
          </nav>

          <LetsTalkButton onClick={onOpenContact} size="sm" className="ml-1 shrink-0" />
        </div>
      </div>
    </>
  );
};
