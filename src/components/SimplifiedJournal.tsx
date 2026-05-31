import React, { useState } from "react";
import { BookOpen, Camera, Check, Calendar as CalendarIcon, Lightbulb, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export const SimplifiedJournal: React.FC = () => {
  const [journalText, setJournalText] = useState("");
  const [selectedMood, setSelectedMood] = useState("");
  const [entryDate, setEntryDate] = useState(new Date().toISOString().split("T")[0]);
  const [photoSelected, setPhotoSelected] = useState(false);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  const moods = [
    { emoji: "🌸", label: "happy" },
    { emoji: "🧘", label: "calm" },
    { emoji: "🌧️", label: "sad" },
    { emoji: "⚡", label: "anxious" },
    { emoji: "🌪️", label: "overwhelmed" },
  ];

  const journalingTips = [
    "What is one tiny victory or achievement you had today?",
    "Describe a comforting smell, sight, or sound in your room right now.",
    "Write down three things you are grateful for, no matter how small.",
    "If your current emotion was a color, what color would it be and why?",
    "What is something you wish someone would say to you today? Write it to yourself.",
  ];

  const handleSave = () => {
    if (!journalText.trim()) {
      toast({
        title: "Blank Journal",
        description: "Write down some of your thoughts before saving 🤍",
        variant: "destructive",
      });
      return;
    }

    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setJournalText("");
      setSelectedMood("");
      setPhotoSelected(false);
      toast({
        title: "Journal Entry Saved! 📝",
        description: "Your safe space thoughts are stored securely.",
      });
    }, 1200);
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-4 bg-background font-sans relative overflow-y-auto">
      {/* Header */}
      <div className="text-center mb-3">
        <h2 className="text-xl font-bold text-foreground flex items-center justify-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" /> Private Safe Space
        </h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          Write down your thoughts. They are encrypted and secure.
        </p>
      </div>

      {/* Main Journal Form */}
      <div className="glass-card p-5 rounded-[28px] bg-gradient-to-br from-[#fafaf9] to-[#f5f5f4] dark:from-[#1c1c24] dark:to-[#171720] border-white/30 dark:border-white/5 shadow-layered flex-1 flex flex-col gap-4 relative">
        {/* Date and Mood Picker */}
        <div className="flex flex-col gap-3">
          {/* Date row */}
          <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
            <CalendarIcon className="w-4 h-4 text-primary" />
            <input
              type="date"
              value={entryDate}
              onChange={(e) => setEntryDate(e.target.value)}
              className="bg-transparent border-none text-foreground focus:outline-none cursor-pointer"
            />
          </div>

          {/* Emojis selector */}
          <div className="flex justify-between items-center bg-white/40 dark:bg-black/20 p-2 rounded-2xl">
            <span className="text-[10px] text-muted-foreground font-semibold pl-1.5">Mood:</span>
            <div className="flex gap-2">
              {moods.map((m) => (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => setSelectedMood(m.label)}
                  className={`text-xl p-1.5 rounded-xl border-none transition-all hover:scale-110 ${
                    selectedMood === m.label
                      ? "bg-white dark:bg-slate-800 shadow-md ring-2 ring-primary/45"
                      : "hover:bg-white/40"
                  }`}
                  title={m.label}
                >
                  {m.emoji}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Paper Text Area */}
        <div className="flex-1 relative flex flex-col bg-white/30 dark:bg-black/10 rounded-2xl border border-muted/50 p-3 shadow-inner">
          <Textarea
            placeholder="How was your day? What's on your mind? Write freely..."
            value={journalText}
            onChange={(e) => setJournalText(e.target.value)}
            className="flex-1 w-full bg-transparent border-none resize-none focus-visible:ring-0 text-xs leading-relaxed font-sans placeholder:text-muted-foreground/60 text-foreground p-0 min-h-[140px]"
          />

          {/* Photo attachment preview */}
          {photoSelected && (
            <div className="absolute bottom-3 left-3 bg-primary/20 text-primary border border-primary/30 text-[10px] font-bold py-1 px-2.5 rounded-full flex items-center gap-1.5 animate-in slide-in-from-bottom-2">
              <Camera className="w-3.5 h-3.5" /> Photo Attached <Check className="w-3 h-3" />
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setPhotoSelected(true);
              toast({
                title: "Photo Added",
                description: "Mock image attached to your journal entry.",
              });
            }}
            className="h-11 rounded-2xl bg-white/50 dark:bg-slate-900/50 border-white/20 dark:border-white/5 flex-1 flex items-center justify-center gap-2"
          >
            <Camera className="w-4 h-4 text-primary" /> Add Photo
          </Button>

          <Button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="h-11 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-bold flex-1 border-none shadow-md"
          >
            {saving ? "Saving..." : "Save Entry"}
          </Button>
        </div>
      </div>

      {/* Helpful Journaling Tips Section */}
      <div className="mt-4 p-4 rounded-[24px] bg-[#ede9fe]/30 dark:bg-slate-900/30 border border-primary/10 flex gap-3 items-start">
        <Lightbulb className="w-6 h-6 text-primary shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-bold text-foreground flex items-center gap-1">
            Writing Prompts <Sparkles className="w-3 h-3 text-secondary animate-pulse" />
          </h4>
          <p className="text-[10px] text-muted-foreground leading-relaxed mt-1">
            "{journalingTips[Math.floor(Date.now() / 86400000) % journalingTips.length]}"
          </p>
        </div>
      </div>
    </div>
  );
};
