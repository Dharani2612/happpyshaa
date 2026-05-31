import React, { useEffect, useState } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SplashScreenProps {
  onEnter: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onEnter }) => {
  const [visible, setVisible] = useState(false);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; delay: number }[]>([]);

  useEffect(() => {
    setVisible(true);
    // Generate random glowing particles
    const list = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 8 + 4,
      delay: Math.random() * 5,
    }));
    setParticles(list);
  }, []);

  return (
    <div
      className={`relative w-full h-full min-h-[700px] flex flex-col items-center justify-between p-8 overflow-hidden bg-gradient-to-tr from-[#ede9fe] via-[#fce7f3] to-[#e0f2fe] dark:from-[#1e1b4b] dark:via-[#4c0519] dark:to-[#0c4a6e] transition-opacity duration-1000 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Floating Glowing Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-white/40 dark:bg-white/20 filter blur-[2px] animate-pulse"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${3 + p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Decorative Blob */}
      <div className="absolute top-[20%] left-[-20%] w-[60%] h-[40%] rounded-full bg-primary/20 filter blur-[80px] animate-float" />
      <div className="absolute bottom-[20%] right-[-20%] w-[60%] h-[40%] rounded-full bg-secondary/20 filter blur-[80px] animate-float" style={{ animationDelay: "2s" }} />

      {/* Header (Top Spacing) */}
      <div className="h-10" />

      {/* Center 3D Robot Mascot */}
      <div className="flex flex-col items-center justify-center flex-grow z-10">
        <div className="relative mb-6">
          {/* Glowing Aura behind Robot */}
          <div className="absolute inset-[-20px] rounded-full bg-gradient-to-r from-primary/30 to-secondary/30 filter blur-xl animate-pulse-glow" />

          {/* Large Animated Robot */}
          <svg
            className="w-36 h-40 filter drop-shadow-xl animate-float text-primary"
            viewBox="0 0 60 75"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="splashHeadGrad" x1="30" y1="5" x2="30" y2="40" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f3e8ff" />
                <stop offset="100%" stopColor="#d8b4fe" />
              </linearGradient>
              <linearGradient id="splashBodyGrad" x1="30" y1="42" x2="30" y2="70" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f3e8ff" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>
              <linearGradient id="splashFaceScreen" x1="30" y1="12" x2="30" y2="34" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1e1b4b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>

            {/* Glowing Antenna */}
            <circle cx="30" cy="6" r="3.5" className="fill-secondary animate-pulse" />
            <line x1="30" y1="9" x2="30" y2="14" stroke="#d8b4fe" strokeWidth="2.5" />

            {/* Ear Caps */}
            <rect x="5" y="19" width="4" height="10" rx="2" className="fill-primary" />
            <rect x="51" y="19" width="4" height="10" rx="2" className="fill-primary" />

            {/* Head */}
            <rect x="8" y="12" width="44" height="24" rx="12" className="fill-white dark:fill-slate-800" stroke="#f3e8ff" strokeWidth="1.5" />
            
            {/* Screen */}
            <rect x="12" y="15" width="36" height="18" rx="8" fill="url(#splashFaceScreen)" />

            {/* Glowing Blue Eyes */}
            <path d="M12 25 Q17 18 22 25" stroke="#f472b6" strokeWidth="4" strokeLinecap="round" fill="none" className="animate-pulse" />
            <path d="M38 25 Q43 18 48 25" stroke="#f472b6" strokeWidth="4" strokeLinecap="round" fill="none" className="animate-pulse" />

            {/* Cheeks */}
            <circle cx="15" cy="29" r="1.5" fill="#f472b6" opacity="0.8" />
            <circle cx="45" cy="29" r="1.5" fill="#f472b6" opacity="0.8" />

            {/* Body */}
            <path d="M18 42 C18 42, 12 50, 12 63 C12 65, 14 67, 30 67 C46 67, 48 65, 48 63 C48 50, 42 42, 42 42 Z" fill="url(#splashBodyGrad)" />

            {/* Heart */}
            <path d="M30 48 Q28 45 25 48 T30 54 T35 48 Z" fill="#ec4899" className="animate-pulse" />

            {/* Waving Hand */}
            <path
              d="M14 46 C12 40, 4 33, 6 28 C8 23, 13 25, 12 33"
              stroke="#e9d5ff"
              strokeWidth="4"
              strokeLinecap="round"
              className="animate-wave-hand"
            />
            {/* Right Arm */}
            <path d="M47 46 Q54 52 50 58" stroke="#e9d5ff" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>

        {/* Logo and Tagline */}
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground text-center font-sans mb-2 drop-shadow-sm">
          Happyshaa
        </h1>
        <p className="text-sm font-semibold tracking-wider text-muted-foreground text-center max-w-[240px]">
          Your AI Emotional Health Companion
        </p>
      </div>

      {/* Bottom CTA / Enter Button */}
      <div className="w-full flex flex-col items-center justify-center gap-4 z-10 mb-6">
        <Button
          onClick={onEnter}
          className="w-full py-6 rounded-[24px] bg-gradient-to-r from-primary via-[#d8b4fe] to-[#ec4899] text-white font-bold text-base shadow-layered hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 border-none"
        >
          Begin Journey <ArrowRight className="w-5 h-5" />
        </Button>
        <span className="text-[10px] text-muted-foreground tracking-widest uppercase font-semibold">
          100% Safe • Professional • Friendly
        </span>
      </div>
    </div>
  );
};
