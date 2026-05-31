import React, { useState, useRef, useEffect } from "react";
import { Send, Mic, Smile, ShieldAlert, Sparkles, Volume2, Gamepad2, Music, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: Date;
  suggestionType?: "breathing" | "music" | "helpline" | "doctor";
}

interface InteractiveChatProps {
  onMoodSelect: (mood: string) => void;
  onNavigateToTab: (tab: "home" | "chat" | "music" | "games" | "journal") => void;
  currentMood: string;
}

export const InteractiveChat: React.FC<InteractiveChatProps> = ({
  onMoodSelect,
  onNavigateToTab,
  currentMood,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m-welcome",
      sender: "ai",
      text: "Hello! I am Shaalala 🤍. I'm here to listen and help you feel secure. How are you feeling right now?",
      timestamp: new Date(),
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [listening, setListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const moods = [
    { emoji: "🌸", label: "happy", color: "text-pink-500" },
    { emoji: "🧘", label: "calm", color: "text-purple-500" },
    { emoji: "🌧️", label: "sad", color: "text-blue-500" },
    { emoji: "⚡", label: "anxious", color: "text-amber-500" },
    { emoji: "🌪️", label: "overwhelmed", color: "text-red-500" },
    { emoji: "😴", label: "sleepy", color: "text-slate-500" },
  ];

  const quickReplies = [
    "I feel anxious",
    "I can't sleep",
    "I feel lonely",
    "I feel overwhelmed",
    "I need motivation",
    "I feel happy",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: "user",
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setIsTyping(true);

    // Simulate AI thinking and empathetic reply
    setTimeout(() => {
      let replyText = "Thank you for sharing that with me. I'm here to listen. Can you tell me more?";
      let suggestionType: Message["suggestionType"];

      const query = text.toLowerCase();
      if (query.includes("anxious") || query.includes("anxiety") || query.includes("panic")) {
        replyText = "I understand anxiety can feel so heavy 🤍. Let's try to slow down your breathing. It sends signals to your body that you are safe.";
        suggestionType = "breathing";
      } else if (query.includes("sleep") || query.includes("insomnia") || query.includes("tired")) {
        replyText = "Rest is so essential. Let's tune out the noise and listen to some soothing ambient mood music to ease you into sleep 🌙.";
        suggestionType = "music";
      } else if (query.includes("lonely") || query.includes("alone") || query.includes("sad")) {
        replyText = "You're not alone, truly. I'm right here with you. How about writing down your feelings in your Journal space, or we can just chat more?";
      } else if (query.includes("overwhelmed") || query.includes("stressed") || query.includes("burnout")) {
        replyText = "When things get overwhelming, it is okay to pause. Let's step back and play a gentle tap-to-calm game to anchor your thoughts.";
        suggestionType = "breathing";
      } else if (query.includes("motivation") || query.includes("uninspired") || query.includes("sad")) {
        replyText = "Be proud of yourself for just being here today. Small steps count. Remember: 'You are capable, you are valued, and you are doing your best! 🌸'";
      } else if (query.includes("happy") || query.includes("good") || query.includes("great")) {
        replyText = "That is beautiful! 🌸 I am so happy to hear that! Keep spreading that bright energy.";
      }

      // Add resource helpline advice after multiple messages
      const activeMsgs = messages.filter((m) => m.sender === "user").length;
      if (activeMsgs >= 3) {
        replyText += " Also, remember that we have professional counselor bookings and immediate emergency support resources if things get too tough.";
        suggestionType = "helpline";
      }

      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: replyText,
        timestamp: new Date(),
        suggestionType,
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const handleVoiceInput = () => {
    setListening(true);
    setTimeout(() => {
      setListening(false);
      setInputVal("I'm feeling a bit restless today");
      toastSpeechInput();
    }, 2000);
  };

  const toastSpeechInput = () => {
    // Just a placeholder
  };

  return (
    <div className="w-full h-full flex flex-col bg-background font-sans relative overflow-hidden">
      {/* Blurred background element */}
      <div className="absolute top-[10%] left-[20%] w-36 h-36 bg-gradient-to-r from-primary/10 to-secondary/10 filter blur-3xl pointer-events-none" />

      {/* Mood Selector Header */}
      <div className="p-3 bg-white/45 dark:bg-slate-900/45 backdrop-blur-md border-b border-white/20 dark:border-white/5 flex flex-col gap-1.5 z-10">
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold text-center">
          How are you feeling right now?
        </span>
        <div className="flex justify-around items-center gap-1">
          {moods.map((m) => (
            <button
              key={m.label}
              onClick={() => onMoodSelect(m.label)}
              className={`p-2 rounded-2xl flex flex-col items-center gap-0.5 transition-all hover:scale-105 border-none ${
                currentMood === m.label
                  ? "bg-white dark:bg-slate-800 shadow-md ring-2 ring-primary/40"
                  : "hover:bg-white/50 dark:hover:bg-slate-800/50"
              }`}
            >
              <span className="text-xl">{m.emoji}</span>
              <span className="text-[9px] font-semibold capitalize text-muted-foreground">
                {m.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Message Feed Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
          >
            {/* Bubble */}
            <div
              className={`max-w-[85%] p-3.5 rounded-[22px] text-xs leading-relaxed font-sans shadow-sm border ${
                msg.sender === "user"
                  ? "bg-gradient-to-r from-primary to-secondary text-white border-none rounded-tr-sm"
                  : "bg-white/90 dark:bg-slate-900/90 text-foreground border-white/20 dark:border-white/5 rounded-tl-sm"
              }`}
            >
              {msg.text}

              {/* Suggestions Attachments */}
              {msg.suggestionType && (
                <div className="mt-3.5 pt-3 border-t border-muted-foreground/20 flex flex-col gap-2">
                  {msg.suggestionType === "breathing" && (
                    <Button
                      size="sm"
                      onClick={() => onNavigateToTab("games")}
                      className="bg-white/20 hover:bg-white/30 text-white rounded-xl text-[10px] font-bold border-none w-full flex items-center justify-center gap-1.5"
                    >
                      <Gamepad2 className="w-3.5 h-3.5" /> Launch Calm Breathing
                    </Button>
                  )}
                  {msg.suggestionType === "music" && (
                    <Button
                      size="sm"
                      onClick={() => onNavigateToTab("music")}
                      className="bg-white/20 hover:bg-white/30 text-white rounded-xl text-[10px] font-bold border-none w-full flex items-center justify-center gap-1.5"
                    >
                      <Music className="w-3.5 h-3.5" /> Listen to Soothing Music
                    </Button>
                  )}
                  {msg.suggestionType === "helpline" && (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => onNavigateToTab("home")}
                        className="bg-red-500/20 hover:bg-red-500/30 text-red-500 dark:text-red-300 rounded-xl text-[10px] font-bold border-none flex-1 flex items-center justify-center gap-1"
                      >
                        <ShieldAlert className="w-3.5 h-3.5" /> Call 988 Helpline
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => onNavigateToTab("home")}
                        className="bg-white/20 hover:bg-white/30 text-white rounded-xl text-[10px] font-bold border-none flex-1"
                      >
                        Book Counselor
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>
            {/* Timestamp */}
            <span className="text-[8px] text-muted-foreground mt-1 mx-1.5">
              {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </span>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-center gap-1 bg-white/70 dark:bg-slate-900/70 p-2.5 rounded-2xl max-w-[80px] border border-white/20 dark:border-white/5 shadow-sm">
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Replies Area */}
      <div className="px-4 pb-2 pt-1 flex gap-2 overflow-x-auto scrollbar-none z-10">
        {quickReplies.map((reply) => (
          <button
            key={reply}
            onClick={() => handleSend(reply)}
            className="px-3.5 py-1.5 rounded-full border border-primary/20 bg-white/75 dark:bg-slate-900/75 text-[10px] font-bold text-primary hover:bg-primary/10 hover:border-primary/40 whitespace-nowrap transition-all"
          >
            {reply}
          </button>
        ))}
      </div>

      {/* Input controls at bottom */}
      <div className="p-3 bg-white/45 dark:bg-slate-900/45 backdrop-blur-md border-t border-white/20 dark:border-white/5 flex gap-2 items-center z-10">
        <button
          onClick={handleVoiceInput}
          className={`p-3 rounded-2xl transition-all border-none ${
            listening
              ? "bg-red-500 text-white animate-pulse"
              : "bg-white/60 dark:bg-slate-800/60 text-primary hover:bg-white dark:hover:bg-slate-700"
          }`}
          title="Voice input"
        >
          <Mic className="w-4 h-4" />
        </button>

        <Input
          type="text"
          placeholder={listening ? "Listening to voice..." : "Write your heart out..."}
          disabled={listening}
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend(inputVal)}
          className="flex-1 h-11 rounded-2xl bg-white/60 dark:bg-slate-850/60 border-white/20 dark:border-white/5"
        />

        <button
          onClick={() => handleSend(inputVal)}
          disabled={!inputVal.trim()}
          className="p-3 rounded-2xl bg-primary text-white hover:bg-primary/95 transition-all border-none disabled:opacity-40"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
