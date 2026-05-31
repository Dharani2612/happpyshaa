import React, { useState } from "react";
import { Sparkles, Calendar, Heart, ShieldAlert, ChevronRight, Stethoscope, Award, X, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface HomeDashboardProps {
  onStartBooking: () => void;
  onNavigateToTab: (tab: "home" | "chat" | "music" | "games" | "journal") => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  onStartBooking,
  onNavigateToTab,
}) => {
  const [showHelpline, setShowHelpline] = useState(false);
  const [affirmationIdx, setAffirmationIdx] = useState(0);
  const { toast } = useToast();

  const affirmations = [
    "You are worthy of care, kindness, and understanding—especially from yourself. 🤍",
    "You do not have to be perfect to be loved or to find peace. You are enough.",
    "Breathe. You have survived every single difficult day so far. You will make it through.",
    "Your mistakes do not define your journey. You are growing and learning at your own pace.",
    "It is completely okay to feel overwhelmed. Give yourself permission to pause. 🌸",
  ];

  const handleNextAffirmation = () => {
    setAffirmationIdx((prev) => (prev + 1) % affirmations.length);
  };

  const handleCall988 = () => {
    toast({
      title: "Calling Helpline...",
      description: "Dialing 988 emergency crisis counseling line. You are not alone 🤍",
    });
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-4 bg-background font-sans relative overflow-y-auto">
      
      {/* Welcome Greeting & Streak */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-xl font-bold text-foreground">Hello, Friend 🤍</h2>
          <p className="text-[10px] text-muted-foreground font-medium mt-0.5">
            Your safe space is ready for you today
          </p>
        </div>

        {/* 5-Day Calm Streak Card */}
        <div className="bg-gradient-to-r from-pink-100 to-purple-100 dark:from-rose-950/40 dark:to-purple-950/40 px-3 py-2 rounded-2xl flex items-center gap-1.5 border border-primary/10 shadow-sm animate-pulse">
          <span className="text-base">🌸</span>
          <div className="text-left">
            <p className="text-[9px] font-bold text-foreground leading-tight">5-Day Calm Streak</p>
            <p className="text-[7px] text-muted-foreground font-semibold">Active & Mindful</p>
          </div>
        </div>
      </div>

      {/* Daily Affirmation Card */}
      <div className="glass-card p-5 rounded-[28px] bg-gradient-to-br from-[#ede9fe]/40 via-[#fce7f3]/40 to-[#e0f2fe]/40 border-white/40 dark:border-white/5 shadow-layered relative mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[9px] font-extrabold uppercase tracking-widest text-primary flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Daily Affirmation
          </span>
          <button
            onClick={handleNextAffirmation}
            className="text-[9px] font-bold text-muted-foreground hover:text-primary transition-all border-none"
          >
            Next Affirmation
          </button>
        </div>
        <p className="text-xs text-foreground font-medium leading-relaxed italic">
          "{affirmations[affirmationIdx]}"
        </p>
      </div>

      {/* AI Insights Dashboard */}
      <div className="space-y-3 mb-4">
        <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
          <Award className="w-4 h-4 text-primary" /> AI Insights
        </h3>
        
        <div className="grid grid-cols-1 gap-2.5">
          <div className="p-3 bg-white/50 dark:bg-slate-900/50 rounded-2xl border border-white/20 dark:border-white/5 text-[10px] leading-relaxed">
            <p className="font-bold text-foreground">💡 Activity Suggestion</p>
            <p className="text-muted-foreground mt-0.5">
              You felt most calm on Tuesday after completing your **Guided Breathing** game. Try a quick session today to sustain your calm streak!
            </p>
          </div>
          <div className="p-3 bg-white/50 dark:bg-slate-900/50 rounded-2xl border border-white/20 dark:border-white/5 text-[10px] leading-relaxed">
            <p className="font-bold text-foreground">📝 Journal Summary</p>
            <p className="text-muted-foreground mt-0.5">
              Your journal logs highlight themes of feeling *overwhelmed* towards evening hours. Releasing screen time by 9 PM might support better sleep cycles.
            </p>
          </div>
        </div>
      </div>

      {/* Medical Appointments & Helpline actions */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
          <Heart className="w-4 h-4 text-primary" /> Healthcare Support
        </h3>

        {/* Doctor Booking Button */}
        <button
          onClick={onStartBooking}
          className="w-full glass-card p-4 rounded-[24px] hover:scale-[1.01] transition-all flex items-center justify-between border-white/20 dark:border-white/5 text-left group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-foreground">Consult Professionals</h4>
              <p className="text-[9px] text-muted-foreground mt-0.5">Schedule clinic & online appointments</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-0.5 transition-all" />
        </button>

        {/* Emergency Helpline Trigger */}
        <button
          onClick={() => setShowHelpline(true)}
          className="w-full p-4 rounded-[24px] bg-red-500/10 dark:bg-red-950/20 border border-red-500/20 hover:bg-red-500/15 transition-all flex items-center justify-between text-left group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-500/20 text-red-500 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-red-500">Emergency Support</h4>
              <p className="text-[9px] text-red-500/80 mt-0.5">Speak with a professional counselor instantly</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-red-500 group-hover:translate-x-0.5 transition-all" />
        </button>
      </div>

      {/* Helpline Actionsheet Modal Overlay */}
      {showHelpline && (
        <div className="absolute inset-0 bg-black/60 dark:bg-black/80 z-50 flex flex-col justify-end animate-in fade-in duration-300">
          {/* Glassmorphic Sheet */}
          <div className="glass-card w-full rounded-t-[30px] p-6 space-y-4 border-b-0 animate-in slide-in-from-bottom duration-300">
            <div className="flex items-center justify-between border-b border-muted/50 pb-2">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                <ShieldAlert className="w-4.5 h-4.5 text-red-500 animate-pulse" /> Immediate Support
              </h3>
              <button
                onClick={() => setShowHelpline(false)}
                className="p-1 rounded-full hover:bg-muted text-muted-foreground border-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[11px] text-muted-foreground leading-relaxed">
              If you or a loved one is in crisis or distress, please contact the resources below. Support is free, confidential, and available 24/7.
            </p>

            <div className="space-y-2">
              {/* Call 988 */}
              <button
                onClick={handleCall988}
                className="w-full p-3.5 rounded-2xl bg-gradient-to-r from-red-500 to-rose-600 text-white font-bold text-xs flex items-center justify-center gap-2 border-none shadow-md"
              >
                <PhoneCall className="w-4.5 h-4.5" /> Call 988 Support Line
              </button>

              {/* Text 988 */}
              <button
                onClick={() =>
                  toast({
                    title: "SMS Client Initialized",
                    description: "Texting 'HOME' to 988. Free 24/7 counselor text channel.",
                  })
                }
                className="w-full p-3.5 rounded-2xl bg-white/50 dark:bg-slate-900/50 hover:bg-white/80 dark:hover:bg-slate-900/80 text-foreground font-bold text-xs flex items-center justify-center gap-2 border border-white/20 dark:border-white/5"
              >
                Text 988 (SMS Support)
              </button>
            </div>

            {/* Quick calming exercises trigger */}
            <div className="p-3 bg-primary/10 rounded-2xl flex gap-2 items-center justify-between">
              <span className="text-[10px] text-muted-foreground">
                Need to slow down right now? Let's take a deep breath.
              </span>
              <Button
                size="sm"
                onClick={() => {
                  setShowHelpline(false);
                  onNavigateToTab("games");
                }}
                className="bg-primary text-white rounded-xl text-[9px] font-bold h-7 px-3 border-none shadow-sm"
              >
                Start Breathing
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
