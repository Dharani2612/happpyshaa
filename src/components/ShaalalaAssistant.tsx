import React, { useState, useEffect } from "react";
import { X, MessageCircle, Mic, Minimize2, Maximize2, Volume2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ShaalalaAssistantProps {
  currentMood: string;
  onNavigateToChat: () => void;
}

export const ShaalalaAssistant: React.FC<ShaalalaAssistantProps> = ({
  currentMood,
  onNavigateToChat,
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const [expression, setExpression] = useState<"happy" | "calm" | "concerned">("calm");
  const [showSpeechBubble, setShowSpeechBubble] = useState(true);
  const [speechText, setSpeechText] = useState("Hi! I’m Shaalala 🤍 How are you feeling today?");
  const [isWaving, setIsWaving] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  // Map mood changes to robot expression
  useEffect(() => {
    if (currentMood === "happy") {
      setExpression("happy");
      setSpeechText("Yay! Your happy energy is infectious! 🌸");
      setIsWaving(true);
    } else if (currentMood === "sad" || currentMood === "overwhelmed" || currentMood === "anxious") {
      setExpression("concerned");
      setSpeechText("I'm here for you. Take a deep breath. Let's talk 🤍");
      setIsWaving(false);
    } else {
      setExpression("calm");
      setSpeechText("Hi! I’m Shaalala 🤍 How are you feeling today?");
      setIsWaving(true);
    }
    
    // Wave on mood change
    const timer = setTimeout(() => setIsWaving(false), 3000);
    return () => clearTimeout(timer);
  }, [currentMood]);

  // Voice recognition mockup
  const handleVoiceInput = () => {
    setSpeechText("Listening closely to your voice... 🎙️");
    setExpression("calm");
    setTimeout(() => {
      setSpeechText("I hear you. Let's hop into the Chat to write this down! 💬");
      setExpression("happy");
    }, 2500);
  };

  const speakText = () => {
    setIsMuted(!isMuted);
    if (isMuted && "speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(speechText.replace(/🤍|🌸|🎙️|💬/g, ""));
      utterance.rate = 1.0;
      utterance.pitch = 1.2; // Robot-like high pitch
      window.speechSynthesis.speak(utterance);
    }
  };

  // Helper to get eyes based on expression
  const renderEyes = () => {
    switch (expression) {
      case "happy":
        return (
          <>
            {/* Left eye: curved arc */}
            <path d="M12 25 Q17 18 22 25" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
            {/* Right eye: curved arc */}
            <path d="M38 25 Q43 18 48 25" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
          </>
        );
      case "concerned":
        return (
          <>
            {/* Left eye: worried tilt */}
            <path d="M12 25 C14 22, 20 22, 22 25" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M11 18 L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            {/* Right eye: worried tilt */}
            <path d="M38 25 C40 22, 46 22, 48 25" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M49 18 L39 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </>
        );
      case "calm":
      default:
        return (
          <>
            {/* Left eye: round pulsing orb */}
            <circle cx="17" cy="24" r="3.5" fill="currentColor" className="animate-pulse" />
            {/* Right eye: round pulsing orb */}
            <circle cx="43" cy="24" r="3.5" fill="currentColor" className="animate-pulse" />
          </>
        );
    }
  };

  // Robot color based on expression
  const getRobotColor = () => {
    switch (expression) {
      case "happy":
        return "text-pink-400";
      case "concerned":
        return "text-blue-400";
      case "calm":
      default:
        return "text-purple-400";
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => {
          setIsOpen(true);
          setShowSpeechBubble(true);
        }}
        className="fixed bottom-20 right-4 z-40 w-14 h-14 rounded-full bg-gradient-to-r from-primary to-secondary text-white flex items-center justify-center shadow-lg border border-white/20 animate-float"
      >
        <Sparkles className="w-6 h-6 animate-pulse" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-[88px] right-4 z-40 max-w-[280px] flex flex-col items-end pointer-events-none">
      {/* Speech Bubble */}
      {showSpeechBubble && (
        <div className="mb-2 p-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl shadow-layered border border-white/30 dark:border-white/10 relative text-xs text-foreground pointer-events-auto transition-all animate-in fade-in slide-in-from-bottom-2 duration-300">
          <button
            onClick={() => setShowSpeechBubble(false)}
            className="absolute top-1 right-1 p-0.5 rounded-full hover:bg-muted text-muted-foreground"
          >
            <X className="w-3 h-3" />
          </button>
          
          <div className="pr-4 font-medium leading-relaxed font-sans">{speechText}</div>
          
          <div className="mt-2 pt-2 border-t border-muted/50 flex items-center justify-between gap-2">
            <div className="flex gap-1.5">
              <Button
                variant="ghost"
                size="icon"
                onClick={speakText}
                className="w-6 h-6 rounded-full hover:bg-muted text-primary"
              >
                <Volume2 className={`w-3.5 h-3.5 ${isMuted ? "opacity-40" : ""}`} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleVoiceInput}
                className="w-6 h-6 rounded-full hover:bg-muted text-primary"
              >
                <Mic className="w-3.5 h-3.5" />
              </Button>
            </div>
            <Button
              variant="link"
              onClick={onNavigateToChat}
              className="h-auto p-0 text-xs font-semibold text-primary hover:text-primary/80 flex items-center gap-0.5"
            >
              Talk to me <MessageCircle className="w-3 h-3" />
            </Button>
          </div>
          {/* Arrow */}
          <div className="absolute bottom-[-6px] right-6 w-3 h-3 bg-white dark:bg-slate-900 border-r border-b border-white/30 dark:border-white/10 rotate-45" />
        </div>
      )}

      {/* Robot Wrapper */}
      <div className="flex items-end gap-1.5 pointer-events-auto">
        <button
          onClick={() => setIsOpen(false)}
          className="p-1.5 rounded-full bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-muted-foreground transition-all self-center mb-4"
          title="Minimize Shaalala"
        >
          <Minimize2 className="w-3.5 h-3.5" />
        </button>

        {/* 3D Robot Figure */}
        <div className="relative group cursor-pointer" onClick={() => setShowSpeechBubble(!showSpeechBubble)}>
          {/* Glowing Aura */}
          <div className="absolute inset-[-10px] rounded-full bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 filter blur-md animate-pulse-glow" />

          {/* SVG 3D-styled Robot */}
          <svg
            className={`w-16 h-20 filter drop-shadow-md animate-float ${getRobotColor()}`}
            viewBox="0 0 60 75"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Robot Head Gradients */}
            <defs>
              <linearGradient id="headGrad" x1="30" y1="5" x2="30" y2="40" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f3e8ff" />
                <stop offset="100%" stopColor="#e9d5ff" />
              </linearGradient>
              <linearGradient id="bodyGrad" x1="30" y1="42" x2="30" y2="70" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f3e8ff" />
                <stop offset="100%" stopColor="#d8b4fe" />
              </linearGradient>
              <linearGradient id="faceScreen" x1="30" y1="12" x2="30" y2="34" gradientUnits="userSpaceOnUse">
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

            {/* Robot Head (Rounded Glassmorphic Cube) */}
            <rect x="8" y="12" width="44" height="24" rx="12" className="fill-white dark:fill-slate-800" stroke="#f3e8ff" strokeWidth="1.5" />

            {/* Face Screen */}
            <rect x="12" y="15" width="36" height="18" rx="8" fill="url(#faceScreen)" />

            {/* Digital Eyes */}
            {renderEyes()}

            {/* Rosy Cheeks */}
            <circle cx="15" cy="29" r="1.5" fill="#f472b6" opacity="0.6" />
            <circle cx="45" cy="29" r="1.5" fill="#f472b6" opacity="0.6" />

            {/* Robot Body */}
            <path d="M18 42 C18 42, 12 50, 12 63 C12 65, 14 67, 30 67 C46 67, 48 65, 48 63 C48 50, 42 42, 42 42 Z" fill="url(#bodyGrad)" />

            {/* Body Chest Panel (Heart / Pulse indicator) */}
            <path d="M30 48 Q28 45 25 48 T30 54 T35 48 Z" fill="#ec4899" className="animate-pulse" />

            {/* Left Arm (Resting or Waving) */}
            {isWaving ? (
              <path
                d="M14 46 C12 40, 4 33, 6 28 C8 23, 13 25, 12 33"
                stroke="#e9d5ff"
                strokeWidth="4"
                strokeLinecap="round"
                className="animate-wave-hand"
              />
            ) : (
              <path d="M13 46 Q6 52 10 58" stroke="#e9d5ff" strokeWidth="4" strokeLinecap="round" />
            )}

            {/* Right Arm (Resting) */}
            <path d="M47 46 Q54 52 50 58" stroke="#e9d5ff" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
};
