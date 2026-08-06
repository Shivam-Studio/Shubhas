import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, X, Sparkles } from "lucide-react";
import { getImageUrl } from "../lib/images";

export interface PosterItem {
  id: string;
  title: string;
  image: string;
  aspect?: string;
}

const POSTER_ITEMS: PosterItem[] = [
  {
    id: "poster-1",
    title: "Cybernetic Horizon",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "poster-2",
    title: "Aura Fine Art Graphic",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "poster-3",
    title: "Vibrant Fluid Abstraction",
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "poster-4",
    title: "PayPulse Neon 3D",
    image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "poster-5",
    title: "Architectural Geometry",
    image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "poster-6",
    title: "Cinematic Cyberpunk",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "poster-7",
    title: "Subtle Noise Gradient",
    image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "poster-8",
    title: "Manga Aesthetic Illustration",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop",
  },
];

export const VelocityGallery: React.FC<{ onOpenContact?: () => void }> = () => {
  const [activeImage, setActiveImage] = useState<PosterItem | null>(null);
  const [posters, setPosters] = useState<PosterItem[]>(POSTER_ITEMS);

  useEffect(() => {
    async function fetchPostersFromCode() {
      try {
        const [projRes, mediaRes] = await Promise.allSettled([
          fetch("/api/projects").then(async (r) => {
            if (!r.ok || !r.headers.get("content-type")?.includes("application/json")) return [];
            return r.json();
          }),
          fetch("/api/media").then(async (r) => {
            if (!r.ok || !r.headers.get("content-type")?.includes("application/json")) return [];
            return r.json();
          }),
        ]);

        const fetched: PosterItem[] = [];

        if (projRes.status === "fulfilled" && Array.isArray(projRes.value)) {
          projRes.value.forEach((p: any) => {
            if (p.imageUrl) {
              fetched.push({
                id: p.id,
                title: p.title || "Poster Artwork",
                image: p.imageUrl,
              });
            }
          });
        }

        if (mediaRes.status === "fulfilled" && Array.isArray(mediaRes.value)) {
          mediaRes.value.forEach((m: any) => {
            if (m.url && (m.type === "image" || m.mimeType?.startsWith("image/"))) {
              fetched.push({
                id: m.id,
                title: m.name || "Uploaded Poster",
                image: m.url,
              });
            }
          });
        }

        if (fetched.length > 0) {
          const combined = [...fetched, ...POSTER_ITEMS];
          const unique = combined.filter(
            (item, idx, self) =>
              idx === self.findIndex((t) => t.image === item.image || t.id === item.id)
          );
          setPosters(unique);
        }
      } catch (err) {
        console.error("Error fetching poster images from code:", err);
      }
    }

    fetchPostersFromCode();
  }, []);

  // Triple items to ensure seamless infinite continuous marquee motion
  const row1 = [...posters, ...posters, ...posters];
  const row2 = [...posters].reverse();
  const row2Repeated = [...row2, ...row2, ...row2];

  return (
    <section className="py-20 sm:py-28 bg-[#08080a] text-white border-b border-white/10 relative overflow-hidden">
      {/* Soft Ambient Background Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
        {/* Header */}
        <div className="text-center space-y-3.5 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-emerald-400">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Velocity Gallery</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif tracking-tight text-zinc-100">
            Selected <span className="text-zinc-500 italic font-serif">Poster Work</span>
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base font-sans">
            Continuous dual-speed poster showcase. Click any artwork to view full screen.
          </p>
        </div>

        {/* Dual Velocity Vertical Poster Carousel with CSS Mask Fade */}
        <div
          className="space-y-6 sm:space-y-8 pt-4 relative"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 40px, black calc(100% - 40px), transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 40px, black calc(100% - 40px), transparent 100%)",
          }}
        >
          {/* ROW 1: Leftward Slowmatic Continuous Motion */}
          <div className="overflow-hidden w-full py-1">
            <motion.div
              className="flex items-center gap-6 sm:gap-8 w-max whitespace-nowrap will-change-transform"
              animate={{ x: ["0%", "-33.333%"] }}
              transition={{
                duration: 50,
                ease: "linear",
                repeat: Infinity,
                repeatType: "loop",
              }}
            >
              {row1.map((item, idx) => (
                <div
                  key={`row1-${item.id}-${idx}`}
                  onClick={() => setActiveImage(item)}
                  className="w-[200px] sm:w-[260px] flex-shrink-0 group cursor-pointer rounded-2xl overflow-hidden bg-zinc-950 border border-white/10 hover:border-emerald-500/60 transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(16,185,129,0.2)]"
                >
                  {/* Authentic Vertical Poster Aspect Ratio (3:4 ratio) */}
                  <div className="relative aspect-[3/4] w-full bg-zinc-900 overflow-hidden">
                    <img
                      src={getImageUrl(item.image)}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out filter brightness-95 group-hover:brightness-100"
                    />

                    {/* Gradient Overlay & Hover Expand Icon */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-11 h-11 rounded-full bg-black/80 text-white border border-white/20 backdrop-blur-md flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-transform duration-300">
                        <Maximize2 className="w-4 h-4 text-emerald-400" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ROW 2: Rightward Slowmatic Continuous Motion */}
          <div className="overflow-hidden w-full py-1">
            <motion.div
              className="flex items-center gap-6 sm:gap-8 w-max whitespace-nowrap will-change-transform"
              animate={{ x: ["-33.333%", "0%"] }}
              transition={{
                duration: 55,
                ease: "linear",
                repeat: Infinity,
                repeatType: "loop",
              }}
            >
              {row2Repeated.map((item, idx) => (
                <div
                  key={`row2-${item.id}-${idx}`}
                  onClick={() => setActiveImage(item)}
                  className="w-[200px] sm:w-[260px] flex-shrink-0 group cursor-pointer rounded-2xl overflow-hidden bg-zinc-950 border border-white/10 hover:border-emerald-500/60 transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(16,185,129,0.2)]"
                >
                  {/* Authentic Vertical Poster Aspect Ratio (3:4 ratio) */}
                  <div className="relative aspect-[3/4] w-full bg-zinc-900 overflow-hidden">
                    <img
                      src={getImageUrl(item.image)}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out filter brightness-95 group-hover:brightness-100"
                    />

                    {/* Gradient Overlay & Hover Expand Icon */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-11 h-11 rounded-full bg-black/80 text-white border border-white/20 backdrop-blur-md flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-transform duration-300">
                        <Maximize2 className="w-4 h-4 text-emerald-400" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Pure Full-Screen Poster Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center p-4 sm:p-8 cursor-zoom-out"
            onClick={() => setActiveImage(null)}
          >
            {/* Close Button */}
            <div
              className="absolute top-4 sm:top-6 right-4 sm:right-8 z-10 pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveImage(null)}
                className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer border border-white/15 backdrop-blur-md shadow-2xl"
                title="Close Full Screen"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Pure Full Resolution Vertical Poster Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[88vh] w-full h-full flex items-center justify-center p-2"
            >
              <img
                src={getImageUrl(activeImage.image)}
                alt={activeImage.title}
                className="max-w-full max-h-full object-contain rounded-2xl border border-white/15 shadow-[0_0_50px_rgba(0,0,0,0.9)]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
