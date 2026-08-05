import React, { useState } from "react";
import { X, CheckCircle2, Loader2, Sparkles, Send } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    serviceType: "All-in-One Content Partner",
    brandLink: "",
    message: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setFormData({
      name: "",
      email: "",
      serviceType: "All-in-One Content Partner",
      brandLink: "",
      message: "",
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="glass-card w-full max-w-lg rounded-3xl p-6 sm:p-8 relative shadow-2xl space-y-6 text-white border border-white/20">

        {/* Close Button */}
        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-serif text-white">Message Received!</h3>
            <p className="text-sm text-zinc-300 leading-relaxed max-w-xs mx-auto font-sans">
              Thanks for reaching out! Subhash will review your project details and get back to you directly within 24 hours.
            </p>
            <button
              onClick={handleResetAndClose}
              className="bg-white hover:bg-zinc-200 text-black font-semibold px-6 py-2.5 rounded-full text-xs transition-all cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Modal Header */}
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/10 text-zinc-300 text-xs font-mono">
                <Sparkles className="w-3 h-3 text-emerald-400" />
                Direct Message
              </div>

              <h3 className="text-2xl font-serif text-white">Let's Talk About Your Content</h3>
              <p className="text-xs text-zinc-400 font-sans">
                Tell me what you're building — and what you need help with.
              </p>
            </div>

            {/* Form Fields */}
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-400 font-mono mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Rivera"
                  className="w-full bg-black/60 border border-white/15 focus:border-white rounded-xl px-4 py-3 text-white focus:outline-none font-sans"
                />
              </div>

              <div>
                <label className="block text-zinc-400 font-mono mb-1">Email / Preferred Contact</label>
                <input
                  type="text"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="alex@company.com or @alexrivera on X/IG"
                  className="w-full bg-black/60 border border-white/15 focus:border-white rounded-xl px-4 py-3 text-white focus:outline-none font-sans"
                />
              </div>

              <div>
                <label className="block text-zinc-400 font-mono mb-1">Primary Need</label>
                <select
                  value={formData.serviceType}
                  onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                  className="w-full bg-black/60 border border-white/15 focus:border-white rounded-xl px-4 py-3 text-white focus:outline-none font-sans"
                >
                  <option value="All-in-One Content Partner" className="bg-zinc-900 text-white">All-in-One Content Partner (End-to-End)</option>
                  <option value="Video Editing" className="bg-zinc-900 text-white">Video Editing (Reels, Shorts, YouTube)</option>
                  <option value="Script Writing" className="bg-zinc-900 text-white">Script Writing & Hook Optimization</option>
                  <option value="Graphic Design" className="bg-zinc-900 text-white">Graphic Design & Social Creatives</option>
                  <option value="Content Strategy" className="bg-zinc-900 text-white">Content Creation & Strategy</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-400 font-mono mb-1">Website / Channel / Social Link (Optional)</label>
                <input
                  type="text"
                  value={formData.brandLink}
                  onChange={(e) => setFormData({ ...formData, brandLink: e.target.value })}
                  placeholder="e.g. instagram.com/mybrand or mywebsite.com"
                  className="w-full bg-black/60 border border-white/15 focus:border-white rounded-xl px-4 py-3 text-white focus:outline-none font-sans"
                />
              </div>

              <div>
                <label className="block text-zinc-400 font-mono mb-1">Project Details / Goal</label>
                <textarea
                  rows={3}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me briefly about what content you're trying to produce and your target timeline..."
                  className="w-full bg-black/60 border border-white/15 focus:border-white rounded-xl p-3 text-white focus:outline-none resize-none font-sans"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white hover:bg-zinc-200 disabled:bg-zinc-800 text-black font-semibold py-3.5 rounded-full text-sm transition-all shadow-lg cursor-pointer flex items-center justify-center gap-2"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin text-black" />
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
