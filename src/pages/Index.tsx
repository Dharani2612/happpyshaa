import { useState, useEffect } from "react";
import { Home, MessageCircle, Music, Gamepad2, BookOpen, LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

// Redesigned components
import { MobileAppFrame } from "@/components/MobileAppFrame";
import { SplashScreen } from "@/components/SplashScreen";
import { ShaalalaAssistant } from "@/components/ShaalalaAssistant";
import { HomeDashboard } from "@/components/HomeDashboard";
import { InteractiveChat } from "@/components/InteractiveChat";
import { SpotifyMusic } from "@/components/SpotifyMusic";
import { RelaxationGames } from "@/components/RelaxationGames";
import { SimplifiedJournal } from "@/components/SimplifiedJournal";
import { HospitalBooking } from "@/components/HospitalBooking";

type Tab = "home" | "chat" | "music" | "games" | "journal";

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [moodTheme, setMoodTheme] = useState<string>("calm");
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [showHospitalBooking, setShowHospitalBooking] = useState(false);
  const { toast } = useToast();

  // Sync theme class with body
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({
        title: "Error signing out",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Signed Out",
        description: "Goodbye! Take care of yourself 🤍",
      });
    }
  };

  const handleMoodSelect = (mood: string) => {
    setMoodTheme(mood);
    toast({
      title: `Mood Logged: ${mood.toUpperCase()} 🌸`,
      description: "Shaalala is adapting to your emotional wavelength.",
    });
  };

  // Render tab content inside mobile app frame
  const renderTabContent = () => {
    if (showHospitalBooking) {
      return <HospitalBooking onBack={() => setShowHospitalBooking(false)} />;
    }

    switch (activeTab) {
      case "home":
        return (
          <HomeDashboard
            onStartBooking={() => setShowHospitalBooking(true)}
            onNavigateToTab={(tab) => {
              setActiveTab(tab);
              setShowHospitalBooking(false);
            }}
          />
        );
      case "chat":
        return (
          <InteractiveChat
            currentMood={moodTheme}
            onMoodSelect={handleMoodSelect}
            onNavigateToTab={(tab) => {
              setActiveTab(tab);
              setShowHospitalBooking(false);
            }}
          />
        );
      case "music":
        return <SpotifyMusic />;
      case "games":
        return <RelaxationGames />;
      case "journal":
        return <SimplifiedJournal />;
      default:
        return <HomeDashboard onStartBooking={() => setShowHospitalBooking(true)} onNavigateToTab={setActiveTab} />;
    }
  };

  const getTabTitle = () => {
    if (showHospitalBooking) return "Specialists";
    switch (activeTab) {
      case "home":
        return "Happyshaa";
      case "chat":
        return "Shaalala Chat";
      case "music":
        return "Calming Tracks";
      case "games":
        return "Calm Games";
      case "journal":
        return "Safe Space";
    }
  };

  if (showSplash) {
    return <SplashScreen onEnter={() => setShowSplash(false)} />;
  }

  return (
    <MobileAppFrame darkMode={darkMode} setDarkMode={setDarkMode} moodTheme={moodTheme}>
      <div className="flex-grow flex flex-col h-full bg-background relative overflow-hidden select-none">
        
        {/* App Header (Inside Mobile Screen View) */}
        <header className="px-5 py-3 border-b border-muted/50 flex items-center justify-between bg-white/40 dark:bg-slate-900/40 backdrop-blur-md z-30 shrink-0">
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-white text-[10px] font-bold">
              H
            </div>
            <h1 className="text-sm font-extrabold text-foreground tracking-tight">
              {getTabTitle()}
            </h1>
          </div>

          <button
            onClick={handleSignOut}
            className="p-1.5 rounded-full hover:bg-red-500/10 text-muted-foreground hover:text-red-500 transition-all border-none"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </header>

        {/* Dynamic Inner Tab/Pane Content */}
        <main className="flex-1 overflow-hidden relative">
          {renderTabContent()}
        </main>

        {/* Floating Shaalala AI Assistant Overlay */}
        {!showHospitalBooking && (
          <ShaalalaAssistant
            currentMood={moodTheme}
            onNavigateToChat={() => {
              setActiveTab("chat");
              setShowHospitalBooking(false);
            }}
          />
        )}

        {/* Bottom Tab Navigation Bar */}
        <nav className="h-16 bg-white/60 dark:bg-slate-900/60 backdrop-blur-lg border-t border-muted/50 px-4 flex items-center justify-between shrink-0 z-30 font-sans">
          
          {/* Home Tab */}
          <button
            onClick={() => {
              setActiveTab("home");
              setShowHospitalBooking(false);
            }}
            className={`flex flex-col items-center gap-1 transition-all border-none ${
              activeTab === "home" && !showHospitalBooking ? "text-primary" : "text-muted-foreground/60"
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[9px] font-bold">Home</span>
          </button>

          {/* Chat Tab */}
          <button
            onClick={() => {
              setActiveTab("chat");
              setShowHospitalBooking(false);
            }}
            className={`flex flex-col items-center gap-1 transition-all border-none ${
              activeTab === "chat" ? "text-primary" : "text-muted-foreground/60"
            }`}
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-[9px] font-bold">Chat</span>
          </button>

          {/* Music Tab */}
          <button
            onClick={() => {
              setActiveTab("music");
              setShowHospitalBooking(false);
            }}
            className={`flex flex-col items-center gap-1 transition-all border-none ${
              activeTab === "music" ? "text-primary" : "text-muted-foreground/60"
            }`}
          >
            <Music className="w-5 h-5" />
            <span className="text-[9px] font-bold">Music</span>
          </button>

          {/* Games Tab */}
          <button
            onClick={() => {
              setActiveTab("games");
              setShowHospitalBooking(false);
            }}
            className={`flex flex-col items-center gap-1 transition-all border-none ${
              activeTab === "games" ? "text-primary" : "text-muted-foreground/60"
            }`}
          >
            <Gamepad2 className="w-5 h-5" />
            <span className="text-[9px] font-bold">Games</span>
          </button>

          {/* Journal Tab */}
          <button
            onClick={() => {
              setActiveTab("journal");
              setShowHospitalBooking(false);
            }}
            className={`flex flex-col items-center gap-1 transition-all border-none ${
              activeTab === "journal" ? "text-primary" : "text-muted-foreground/60"
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-[9px] font-bold">Journal</span>
          </button>

        </nav>
      </div>
    </MobileAppFrame>
  );
};

export default Index;