import React, { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { Box, Sparkles, CheckCircle2, Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react";
import { getImageUrl } from "../lib/images";

interface NodeItem {
  id: string;
  name: string;
  type: string;
  icon: React.ReactNode;
  position: { x: number; y: number };
  pathD: string;
  status: string;
  metric: string;
}

export const InteractiveNodeHub: React.FC = () => {
  // Candidate video sources to try in order
  const videoCandidates = [
    getImageUrl("/uploads/workflow-hub.mp4"),
    getImageUrl("/workflow-hub.mp4"),
    getImageUrl("/uploads/video.mp4"),
  ];
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [hasVideo, setHasVideo] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleVideoError = () => {
    if (candidateIndex < videoCandidates.length - 1) {
      setCandidateIndex((prev) => prev + 1);
    } else {
      setHasVideo(false);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        videoRef.current.requestFullscreen();
      }
    }
  };

  // Interactive Hub Nodes Definition
  const nodes: NodeItem[] = [
    {
      id: "notion",
      name: "Notion",
      type: "Content Briefs",
      status: "Auto-Syncing",
      metric: "Pulls briefs & script drafts",
      icon: (
        <svg className="w-5 h-5 text-white filter drop-shadow" viewBox="0 0 24 24" fill="currentColor">
          <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l11.314-.84c.28-.023.373-.186.28-.373l-1.306-2.1c-.513-.817-1.353-.98-2.38-.887L3.06 1.38c-.373.023-.49.186-.35.42zm.84 3.733v13.626c0 .77.35 1.12 1.19 1.05l12.713-.863c.84-.07 1.19-.537 1.19-1.307V6.52c0-.77-.35-1.12-1.19-1.05L6.488 6.333c-.84.07-1.19.537-1.19 1.307zm11.383.84c.093.42 0 .84-.373.887l-1.003.117v9.006c-.746.42-1.446.653-2.123.653-.98 0-1.283-.35-2.006-1.19l-3.36-4.573v4.62l1.307.28c.093.42 0 .84-.373.887l-2.427.187c-.093-.42 0-.84.373-.887l1.003-.117V9.753l-1.307-.093c-.093-.42 0-.84.373-.887l2.846-.21 3.524 4.876V9.006l-1.284-.117c-.093-.42 0-.84.373-.887z" />
        </svg>
      ),
      position: { x: 22, y: 24 },
      pathD: "M 176 96 C 280 96, 300 200, 400 200",
    },
    {
      id: "google",
      name: "Google Drive",
      type: "4K Cloud Vault",
      status: "Connected",
      metric: "Raw video footage & assets",
      icon: (
        <svg className="w-5 h-5 text-white filter drop-shadow" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.01 1.485c-2.08 0-3.95.84-5.3 2.19l3.52 6.1h10.59c-.83-4.82-5.02-8.29-8.81-8.29zm-6.79 3.68c-1.35 1.35-2.19 3.22-2.19 5.3 0 3.79 3.47 7.98 8.29 8.81l3.52-6.1-6.1-10.59zm13.58 3.52l-6.1 10.59h6.1c2.08 0 3.95-.84 5.3-2.19l-5.3-8.4z" />
        </svg>
      ),
      position: { x: 20, y: 50 },
      pathD: "M 160 200 C 260 200, 300 200, 400 200",
    },
    {
      id: "slack",
      name: "Slack",
      type: "Live Hub",
      status: "Realtime Alerts",
      metric: "Instant client approvals & feedback",
      icon: (
        <svg className="w-5 h-5 text-white filter drop-shadow" viewBox="0 0 24 24" fill="currentColor">
          <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.521A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.527 2.527 0 0 1 2.52-2.52h6.313A2.528 2.528 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" />
        </svg>
      ),
      position: { x: 22, y: 76 },
      pathD: "M 176 304 C 280 304, 300 200, 400 200",
    },
    {
      id: "github",
      name: "GitHub",
      type: "Repository",
      status: "Version Controlled",
      metric: "Code, web & design assets",
      icon: (
        <svg className="w-5 h-5 text-white filter drop-shadow" viewBox="0 0 24 24" fill="currentColor">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      ),
      position: { x: 37, y: 82 },
      pathD: "M 296 328 C 340 328, 360 200, 400 200",
    },
    {
      id: "linear",
      name: "Linear",
      type: "Sprint Tasks",
      status: "Timeline Active",
      metric: "Structured delivery deadlines",
      icon: (
        <svg className="w-5 h-5 text-white filter drop-shadow" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm0 21.6A9.6 9.6 0 1121.6 12 9.61 9.61 0 0112 21.6z" />
        </svg>
      ),
      position: { x: 63, y: 82 },
      pathD: "M 504 328 C 460 328, 440 200, 400 200",
    },
    {
      id: "sheets",
      name: "Google Sheets",
      type: "Growth Metrics",
      status: "Automated Log",
      metric: "Tracks retention & view metrics",
      icon: (
        <svg className="w-5 h-5 text-white filter drop-shadow" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zM7 7h10v2H7V7zm0 4h10v2H7v-2zm0 4h7v2H7v-2z" />
        </svg>
      ),
      position: { x: 78, y: 76 },
      pathD: "M 624 304 C 520 304, 500 200, 400 200",
    },
    {
      id: "openai",
      name: "OpenAI / Gemini",
      type: "AI Augmentation",
      status: "Smart Engine",
      metric: "Hook research & script optimization",
      icon: (
        <svg className="w-5 h-5 text-white filter drop-shadow" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729z" />
        </svg>
      ),
      position: { x: 80, y: 50 },
      pathD: "M 640 200 C 540 200, 500 200, 400 200",
    },
    {
      id: "react",
      name: "React / Motion",
      type: "Interactive UI",
      status: "60FPS Motion",
      metric: "High-conversion web pages",
      icon: (
        <svg className="w-5 h-5 text-white filter drop-shadow" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 18a6 6 0 110-12 6 6 0 010 12z" />
        </svg>
      ),
      position: { x: 78, y: 24 },
      pathD: "M 624 96 C 520 96, 500 200, 400 200",
    },
  ];

  const getTooltipPositionClass = (x: number, y: number) => {
    let vertical = "bottom-full mb-3";
    if (y < 35) vertical = "top-full mt-3";
    let horizontal = "left-1/2 -translate-x-1/2";
    if (x < 28) horizontal = "left-0 translate-x-0";
    else if (x > 72) horizontal = "right-0 translate-x-0";
    return `${vertical} ${horizontal}`;
  };

  return (
    <div className="max-w-4xl mx-auto glass-card rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 border border-white/15 relative overflow-hidden shadow-2xl bg-zinc-950/90 backdrop-blur-xl">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-white/10 gap-3 px-1">
        <div className="space-y-0.5">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Integrated Workflow Engine</span>
          </div>
          <h3 className="text-sm sm:text-xl font-serif text-white tracking-tight">
            End-to-End Content & Automation Hub
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-300">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Live Interactive</span>
          </div>
        </div>
      </div>

      {/* Main Display Frame: Plays HTML5 Video if available, or renders interactive Canvas Hub */}
      {hasVideo ? (
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[440px] my-3 sm:my-4 rounded-xl sm:rounded-2xl overflow-hidden bg-[#09090b] border border-white/10 shadow-2xl flex items-center justify-center">
          <video
            ref={videoRef}
            src={videoCandidates[candidateIndex]}
            autoPlay
            loop
            muted
            playsInline
            onError={handleVideoError}
            className="w-full h-full object-cover rounded-xl sm:rounded-2xl"
          />
        </div>
      ) : (
        /* Fallback / Native Animated Canvas Hub (No technical error text, pure 60FPS motion canvas) */
        <div className="relative w-full h-[310px] sm:h-[350px] my-3 sm:my-4 flex items-center justify-center overflow-hidden rounded-xl sm:rounded-2xl bg-[#09090b] border border-white/10 shadow-2xl">
          {/* Radial Grid & Aura Rings */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute w-[160px] h-[160px] rounded-full border border-white/5 animate-ping opacity-20 pointer-events-none" />
          <div className="absolute w-[280px] h-[280px] rounded-full border border-white/5 pointer-events-none" />
          <div className="absolute w-[420px] h-[420px] rounded-full border border-white/5 pointer-events-none" />

          {/* SVG Animated Curves */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 800 400"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
                <stop offset="50%" stopColor="#10b981" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {nodes.map((node) => {
              const isHovered = activeNode === node.id;
              return (
                <g key={`path-${node.id}`}>
                  <path
                    d={node.pathD}
                    fill="none"
                    stroke={isHovered ? "#10b981" : "rgba(255, 255, 255, 0.12)"}
                    strokeWidth={isHovered ? "2.5" : "1.5"}
                    className="transition-all duration-300"
                  />
                  <path
                    d={node.pathD}
                    fill="none"
                    stroke="url(#pathGradient)"
                    strokeWidth="2.5"
                    strokeDasharray="10 140"
                    filter="url(#glow)"
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      from="150"
                      to="0"
                      dur={isHovered ? "1.2s" : "2.8s"}
                      repeatCount="indefinite"
                    />
                  </path>
                </g>
              );
            })}
          </svg>

          {/* Central Hub */}
          <div className="absolute z-20 flex flex-col items-center justify-center pointer-events-auto">
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                boxShadow: [
                  "0 0 15px rgba(255,255,255,0.1)",
                  "0 0 35px rgba(16,185,129,0.35)",
                  "0 0 15px rgba(255,255,255,0.1)",
                ],
              }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-black border-2 border-white/30 flex items-center justify-center shadow-2xl relative cursor-pointer group"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-zinc-900 flex items-center justify-center border border-white/20 group-hover:bg-zinc-800 transition-colors">
                <Box className="w-5 h-5 sm:w-6 sm:h-6 text-white stroke-[1.8] group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <div className="absolute -inset-1 rounded-full border border-emerald-500/40 opacity-70 animate-pulse pointer-events-none" />
            </motion.div>
            <span className="mt-1.5 text-[11px] font-mono font-semibold text-white tracking-wider bg-black/90 px-2.5 py-0.5 rounded-full border border-white/15 shadow-md">
              Subhash Hub
            </span>
          </div>

          {/* Floating Nodes */}
          {nodes.map((node) => {
            const isHovered = activeNode === node.id;
            const tooltipPosClass = getTooltipPositionClass(node.position.x, node.position.y);

            return (
              <div
                key={node.id}
                onMouseEnter={() => setActiveNode(node.id)}
                onMouseLeave={() => setActiveNode(null)}
                className="absolute z-30 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer pointer-events-auto"
                style={{
                  left: `${node.position.x}%`,
                  top: `${node.position.y}%`,
                }}
              >
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  className={`relative group p-2.5 rounded-2xl border transition-all duration-300 ${
                    isHovered
                      ? "bg-zinc-900 border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.45)]"
                      : "bg-black/85 border-white/20 hover:border-white/50 shadow-lg"
                  }`}
                >
                  <div className="flex items-center justify-center">{node.icon}</div>

                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: node.position.y < 35 ? -5 : 5 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.15 }}
                      className={`absolute ${tooltipPosClass} w-44 bg-zinc-950/95 border border-emerald-500/40 p-2.5 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] backdrop-blur-md z-50 pointer-events-none text-left`}
                    >
                      <div className="flex items-center justify-between pb-1 border-b border-white/10">
                        <span className="text-[11px] font-bold text-white font-serif">{node.name}</span>
                        <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                          {node.type}
                        </span>
                      </div>
                      <p className="text-[10px] text-zinc-300 font-sans mt-1 leading-snug">
                        {node.metric}
                      </p>
                      <div className="mt-1 flex items-center gap-1 text-[9px] font-mono text-emerald-400">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>{node.status}</span>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              </div>
            );
          })}
        </div>
      )}

      {/* Footer bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 pt-3 border-t border-white/10 text-[10px] sm:text-xs font-mono text-zinc-400 px-1">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>Unified Content Hub</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>Automated Workflows</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>Seamless Integration</span>
        </div>
      </div>
    </div>
  );
};
