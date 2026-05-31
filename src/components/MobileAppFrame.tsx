import React, { useEffect, useState } from "react";
import { Moon, Sun, Monitor, Smartphone, Wifi, Battery, Signal } from "lucide-react";

interface MobileAppFrameProps {
  children: React.ReactNode;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  moodTheme: string; // e.g. 'calm' | 'happy' | 'sad' | 'focus' | 'sleep'
}

export const MobileAppFrame: React.FC<MobileAppFrameProps> = ({
  children,
  darkMode,
  setDarkMode,
  moodTheme,
}) => {
  const [currentTime, setCurrentTime] = useState("");
  const [showFrame, setShowFrame] = useState(true);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12 || 12;
      setCurrentTime(`${hours}:${minutes} ${ampm}`);
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  // Map mood theme to background pastel blobs
  const getBlobColors = () => {
    switch (moodTheme) {
      case "happy":
        return {
          blob1: "bg-pink-300 dark:bg-rose-950",
          blob2: "bg-amber-200 dark:bg-amber-950",
          blob3: "bg-red-200 dark:bg-red-950",
        };
      case "sad":
        return {
          blob1: "bg-blue-300 dark:bg-sky-950",
          blob2: "bg-indigo-200 dark:bg-indigo-950",
          blob3: "bg-purple-200 dark:bg-purple-950",
        };
      case "focus":
        return {
          blob1: "bg-teal-200 dark:bg-teal-950",
          blob2: "bg-emerald-200 dark:bg-emerald-950",
          blob3: "bg-cyan-200 dark:bg-cyan-950",
        };
      case "sleep":
        return {
          blob1: "bg-violet-300 dark:bg-violet-950",
          blob2: "bg-indigo-300 dark:bg-indigo-950",
          blob3: "bg-slate-300 dark:bg-slate-900",
        };
      case "calm":
      default:
        return {
          blob1: "bg-purple-200 dark:bg-purple-950",
          blob2: "bg-pink-200 dark:bg-rose-950",
          blob3: "bg-blue-200 dark:bg-blue-950",
        };
    }
  };

  const blobs = getBlobColors();

  return (
    <div className={`min-h-screen w-full transition-all duration-700 flex flex-col items-center justify-center p-0 md:p-6 overflow-hidden bg-background text-foreground`}>
      {/* Background Animated Blobs for Desktop */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none hidden md:block">
        <div className={`absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full filter blur-[120px] opacity-40 animate-spin-slow transition-all duration-700 ${blobs.blob1}`}></div>
        <div className={`absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full filter blur-[120px] opacity-40 animate-spin-slow transition-all duration-700 ${blobs.blob2}`}></div>
        <div className={`absolute top-[30%] right-[20%] w-[35%] h-[35%] rounded-full filter blur-[100px] opacity-30 animate-float transition-all duration-700 ${blobs.blob3}`}></div>
      </div>

      {/* Top control bar for Desktop view */}
      <div className="hidden md:flex items-center justify-between w-full max-w-md mb-4 px-4 z-20">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase font-sans">
            Happyshaa Simulator
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full glass-card hover:bg-primary/20 transition-all border-none"
            title="Toggle Light/Dark Mode"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>
          <button
            onClick={() => setShowFrame(!showFrame)}
            className="p-2 rounded-full glass-card hover:bg-primary/20 transition-all border-none"
            title="Toggle Device Frame"
          >
            {showFrame ? <Monitor className="w-4 h-4 text-primary" /> : <Smartphone className="w-4 h-4 text-primary" />}
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div
        className={`relative z-10 transition-all duration-500 ${
          showFrame
            ? "md:w-[390px] md:h-[844px] md:rounded-[55px] md:border-[10px] md:border-slate-800 dark:md:border-slate-900 md:shadow-2xl md:ring-8 md:ring-slate-700/10 md:bg-background overflow-hidden"
            : "w-full min-h-screen"
        }`}
      >
        {/* Physical Button Details on Phone Frame */}
        {showFrame && (
          <div className="hidden md:block pointer-events-none">
            {/* Volume Up */}
            <div className="absolute left-[-13px] top-[140px] w-[3px] h-[45px] bg-slate-800 dark:bg-slate-900 rounded-l" />
            {/* Volume Down */}
            <div className="absolute left-[-13px] top-[195px] w-[3px] h-[45px] bg-slate-800 dark:bg-slate-900 rounded-l" />
            {/* Side Key */}
            <div className="absolute right-[-13px] top-[165px] w-[3px] h-[65px] bg-slate-800 dark:bg-slate-900 rounded-r" />
          </div>
        )}

        {/* Mobile Phone Mock Status Bar (WiFi, Battery, Time) */}
        {showFrame && (
          <div className="hidden md:flex absolute top-0 left-0 right-0 h-10 px-8 items-center justify-between z-50 pointer-events-none font-sans text-xs font-medium text-foreground/80">
            <span>{currentTime}</span>
            {/* Dynamic Island */}
            <div className="w-[110px] h-[25px] bg-slate-950 dark:bg-black rounded-full flex items-center justify-end px-3 gap-1.5 shadow-inner">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800" />
            </div>
            <div className="flex items-center gap-1.5">
              <Signal className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-4 h-4 ml-0.5" />
            </div>
          </div>
        )}

        {/* Main Content Pane */}
        <div
          className={`w-full h-full flex flex-col ${
            showFrame ? "pt-10 pb-6" : ""
          } bg-background overflow-y-auto overflow-x-hidden`}
        >
          {children}
        </div>

        {/* Home Indicator Bar for iPhone style */}
        {showFrame && (
          <div className="hidden md:block absolute bottom-1 left-1/2 transform -translate-x-1/2 w-[120px] h-[4px] bg-foreground/30 rounded-full z-50 pointer-events-none" />
        )}
      </div>
    </div>
  );
};
