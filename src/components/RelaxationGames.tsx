import React, { useState, useEffect } from "react";
import { Star, Gamepad2, ArrowLeft, RotateCcw, Volume2, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Game {
  id: string;
  title: string;
  description: string;
  difficulty: "Calming" | "Easy" | "Gentle" | "Medium";
  stars: number;
  emoji: string;
}

const gamesList: Game[] = [
  {
    id: "g-breathing",
    title: "Guided Breathing",
    description: "Follow the expanding circle to synchronize your breath and calm your nervous system.",
    difficulty: "Calming",
    stars: 3,
    emoji: "🌬️",
  },
  {
    id: "g-bubbles",
    title: "Tap-To-Calm Bubbles",
    description: "Pop floating pastel bubbles at your own pace to release tension and focus.",
    difficulty: "Easy",
    stars: 3,
    emoji: "🫧",
  },
  {
    id: "g-memory",
    title: "Memory Card Match",
    description: "Flip and match pairs of soothing emojis to engage and relax your cognitive focus.",
    difficulty: "Gentle",
    stars: 5,
    emoji: "🧩",
  },
  {
    id: "g-mood",
    title: "Mood Association",
    description: "Match emotional states with corresponding symbols in a calm, stress-free puzzle.",
    difficulty: "Medium",
    stars: 4,
    emoji: "🌈",
  },
];

export const RelaxationGames: React.FC = () => {
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [earnedStars, setEarnedStars] = useState(0);

  // Breathing Game States
  const [breathState, setBreathState] = useState<"Inhale" | "Hold" | "Exhale" | "Hold Empty">("Inhale");
  const [breathProgress, setBreathProgress] = useState(0);
  const [breathCycles, setBreathCycles] = useState(0);

  // Bubble Popping States
  const [bubbles, setBubbles] = useState<{ id: number; x: number; y: number; popped: boolean }[]>([]);
  const [poppedCount, setPoppedCount] = useState(0);

  // Memory Game States
  const emojis = ["🧘", "🌸", "🌧️", "⚡", "🌪️", "😴"];
  const [cards, setCards] = useState<{ id: number; emoji: string; flipped: boolean; matched: boolean }[]>([]);
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState(0);

  // Mood Matching States
  const moodsVocab = [
    { word: "Anxious", emoji: "⚡" },
    { word: "Calm", emoji: "🧘" },
    { word: "Happy", emoji: "🌸" },
    { word: "Sad", emoji: "🌧️" },
  ];
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [selectedEmoji, setSelectedEmoji] = useState<string | null>(null);
  const [vocabMatches, setVocabMatches] = useState<string[]>([]); // list of matched words

  // 1. Setup Breathing Cycle
  useEffect(() => {
    if (activeGame !== "g-breathing") return;
    
    setBreathCycles(0);
    setBreathState("Inhale");
    
    const interval = setInterval(() => {
      setBreathState((prev) => {
        if (prev === "Inhale") return "Hold";
        if (prev === "Hold") return "Exhale";
        if (prev === "Exhale") return "Hold Empty";
        // Complete one cycle
        setBreathCycles((c) => {
          if (c + 1 >= 3) {
            handleGameWin(3);
          }
          return c + 1;
        });
        return "Inhale";
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [activeGame]);

  // 2. Setup Bubbles
  useEffect(() => {
    if (activeGame !== "g-bubbles") return;
    setPoppedCount(0);
    // Spawn 10 bubbles
    const spawned = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      x: 10 + Math.random() * 70,
      y: 15 + Math.random() * 60,
      popped: false,
    }));
    setBubbles(spawned);
  }, [activeGame]);

  // 3. Setup Memory Cards
  useEffect(() => {
    if (activeGame !== "g-memory") return;
    const shuffledList = [...emojis, ...emojis]
      .map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }))
      .sort(() => Math.random() - 0.5);
    setCards(shuffledList);
    setSelectedCards([]);
    setMatchedPairs(0);
  }, [activeGame]);

  // 4. Setup Mood Matching Vocab
  useEffect(() => {
    if (activeGame !== "g-mood") return;
    setSelectedWord(null);
    setSelectedEmoji(null);
    setVocabMatches([]);
  }, [activeGame]);

  const handleGameWin = (starsToAdd: number) => {
    setEarnedStars((prev) => prev + starsToAdd);
    setTimeout(() => {
      setActiveGame(null);
    }, 3000);
  };

  // Memory click handler
  const handleCardClick = (id: number) => {
    if (selectedCards.length >= 2 || cards[id].flipped || cards[id].matched) return;

    // Flip card
    const updated = [...cards];
    updated[id].flipped = true;
    setCards(updated);

    const nextSelected = [...selectedCards, id];
    setSelectedCards(nextSelected);

    if (nextSelected.length === 2) {
      const [firstIdx, secondIdx] = nextSelected;
      if (cards[firstIdx].emoji === cards[secondIdx].emoji) {
        // Match!
        setTimeout(() => {
          const matched = [...cards];
          matched[firstIdx].matched = true;
          matched[secondIdx].matched = true;
          setCards(matched);
          setSelectedCards([]);
          setMatchedPairs((p) => {
            const nextP = p + 1;
            if (nextP === emojis.length) {
              handleGameWin(5);
            }
            return nextP;
          });
        }, 600);
      } else {
        // No match, flip back
        setTimeout(() => {
          const reset = [...cards];
          reset[firstIdx].flipped = false;
          reset[secondIdx].flipped = false;
          setCards(reset);
          setSelectedCards([]);
        }, 1200);
      }
    }
  };

  // Bubble Click handler
  const handlePopBubble = (id: number) => {
    if (bubbles[id].popped) return;
    const updated = [...bubbles];
    updated[id].popped = true;
    setBubbles(updated);
    setPoppedCount((c) => {
      const nextC = c + 1;
      if (nextC >= 10) {
        handleGameWin(3);
      }
      return nextC;
    });
  };

  // Vocab click handler
  const handleVocabSelect = (word: string) => {
    setSelectedWord(word);
    checkVocabMatch(word, selectedEmoji);
  };

  const handleEmojiSelect = (emoji: string) => {
    setSelectedEmoji(emoji);
    checkVocabMatch(selectedWord, emoji);
  };

  const checkVocabMatch = (word: string | null, emoji: string | null) => {
    if (!word || !emoji) return;

    const correctMatch = moodsVocab.find((mv) => mv.word === word && mv.emoji === emoji);
    if (correctMatch) {
      setVocabMatches((prev) => {
        const next = [...prev, word];
        if (next.length === moodsVocab.length) {
          handleGameWin(4);
        }
        return next;
      });
      setSelectedWord(null);
      setSelectedEmoji(null);
    } else {
      // Mistake penalty reset selectors
      setTimeout(() => {
        setSelectedWord(null);
        setSelectedEmoji(null);
      }, 500);
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-4 bg-background font-sans relative overflow-y-auto">
      
      {/* Upper Tracker & Back Controls */}
      <div className="flex justify-between items-center mb-3">
        {activeGame ? (
          <button
            onClick={() => setActiveGame(null)}
            className="flex items-center gap-1 text-xs text-primary font-bold hover:underline border-none"
          >
            <ArrowLeft className="w-4 h-4" /> Exit Game
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold text-foreground">Calming Arcade</h2>
          </div>
        )}

        <div className="flex items-center gap-1 text-amber-500 font-bold bg-amber-50 dark:bg-amber-950/20 px-3 py-1.5 rounded-full border border-amber-200/50">
          <Star className="w-4 h-4 fill-amber-500" />
          <span className="text-xs">{earnedStars} Stars</span>
        </div>
      </div>

      {!activeGame ? (
        /* Game selection grid */
        <div className="space-y-4 flex-1">
          <p className="text-xs text-muted-foreground">
            Take a deep breath and challenge yourself with low-stress, relaxing games to calm your mind.
          </p>

          <div className="grid grid-cols-1 gap-3.5">
            {gamesList.map((g) => (
              <div
                key={g.id}
                className="glass-card p-4 rounded-[28px] hover:scale-[1.01] hover:shadow-lg transition-all duration-300 flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary/10 to-accent/20 flex items-center justify-center text-2xl group-hover:rotate-6 transition-all">
                    {g.emoji}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-foreground">{g.title}</h3>
                    <p className="text-[10px] text-muted-foreground mt-0.5 leading-relaxed max-w-[200px]">
                      {g.description}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="px-2 py-0.5 rounded-md bg-primary/15 text-primary text-[8px] font-bold uppercase tracking-wider">
                        {g.difficulty}
                      </span>
                      <div className="flex items-center gap-0.5 text-amber-500 text-[9px] font-bold">
                        <Star className="w-3 h-3 fill-amber-500" />
                        <span>{g.stars} Stars</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => setActiveGame(g.id)}
                  className="rounded-xl px-4 py-2 bg-gradient-to-r from-primary to-accent text-white font-bold text-xs shadow-sm border-none"
                >
                  Play
                </Button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Render Active Game Views */
        <div className="flex-1 flex flex-col justify-center items-center py-4 bg-muted/30 dark:bg-slate-900/30 rounded-[28px] p-6 relative overflow-hidden">
          
          {/* Game 1: Guided Breathing */}
          {activeGame === "g-breathing" && (
            <div className="flex flex-col items-center justify-between h-full py-4 text-center">
              <div>
                <h3 className="font-bold text-base text-foreground">Slow Breathing</h3>
                <p className="text-[10px] text-muted-foreground mt-1">
                  Complete 3 full cycles to earn 3 Stars. Cycle: {breathCycles}/3
                </p>
              </div>

              {/* Animated Expansion Circle */}
              <div className="relative my-8 flex items-center justify-center h-48 w-48">
                {/* Aura Glow */}
                <div
                  className={`absolute rounded-full transition-all duration-[4000ms] ease-in-out bg-primary/20 ${
                    breathState === "Inhale" || breathState === "Hold" ? "w-44 h-44 scale-100" : "w-16 h-16 scale-75"
                  }`}
                />
                {/* Main breathing core */}
                <div
                  className={`rounded-full transition-all duration-[4000ms] ease-in-out bg-gradient-to-tr from-primary to-accent shadow-lg flex items-center justify-center text-white font-bold text-xs relative ${
                    breathState === "Inhale" || breathState === "Hold" ? "w-36 h-36" : "w-16 h-16"
                  }`}
                >
                  {breathState === "Inhale" || breathState === "Hold" ? (
                    <span className="animate-pulse">{breathState}</span>
                  ) : (
                    <span>{breathState}</span>
                  )}
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold text-primary block mb-1">
                  {breathState === "Inhale" && "Inhale deeply through your nose..."}
                  {breathState === "Hold" && "Hold your breath..."}
                  {breathState === "Exhale" && "Exhale slowly through your mouth..."}
                  {breathState === "Hold Empty" && "Rest and feel the stillness..."}
                </span>
              </div>
            </div>
          )}

          {/* Game 2: Tap-To-Calm Bubbles */}
          {activeGame === "g-bubbles" && (
            <div className="w-full h-full flex flex-col justify-between items-center py-2 relative">
              <div className="text-center z-10">
                <h3 className="font-bold text-base text-foreground">Calming Bubble Pop</h3>
                <p className="text-[10px] text-muted-foreground">
                  Pop 10 bubbles to calm down. Popped: {poppedCount}/10
                </p>
              </div>

              {/* Canvas of Bubbles */}
              <div className="w-full h-64 relative border border-white/10 rounded-2xl overflow-hidden bg-white/20 dark:bg-slate-950/20 my-4 shadow-inner">
                {bubbles.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => handlePopBubble(b.id)}
                    disabled={b.popped}
                    style={{
                      left: `${b.x}%`,
                      top: `${b.y}%`,
                      transform: b.popped ? "scale(1.8)" : "scale(1)",
                      opacity: b.popped ? 0 : 0.7,
                      transition: "all 0.4s ease-out",
                    }}
                    className={`absolute w-9 h-9 rounded-full bg-gradient-to-r from-cyan-200/50 to-pink-200/50 border border-white/60 dark:border-white/20 shadow-md ${
                      !b.popped ? "animate-float" : ""
                    }`}
                  />
                ))}
              </div>

              <div className="text-[10px] text-muted-foreground font-semibold">
                Click floating pastel spheres to burst them into peaceful dust.
              </div>
            </div>
          )}

          {/* Game 3: Memory Cards */}
          {activeGame === "g-memory" && (
            <div className="w-full h-full flex flex-col justify-between items-center py-2 select-none">
              <div className="text-center">
                <h3 className="font-bold text-base text-foreground">Cognitive Card Match</h3>
                <p className="text-[10px] text-muted-foreground">
                  Pairs matched: {matchedPairs}/6
                </p>
              </div>

              {/* 3x4 Grid */}
              <div className="grid grid-cols-4 gap-2 my-4 w-full max-w-[280px]">
                {cards.map((c, i) => (
                  <button
                    key={c.id}
                    onClick={() => handleCardClick(i)}
                    className={`h-14 rounded-xl border-none transition-all duration-300 flex items-center justify-center text-xl font-bold ${
                      c.flipped || c.matched
                        ? "bg-white dark:bg-slate-800 text-foreground scale-95 ring-2 ring-primary/30"
                        : "bg-gradient-to-br from-primary/30 to-accent/30 text-transparent"
                    }`}
                  >
                    {(c.flipped || c.matched) && c.emoji}
                  </button>
                ))}
              </div>

              <div className="text-[10px] text-muted-foreground font-semibold">
                Match all cards of identical calming expressions.
              </div>
            </div>
          )}

          {/* Game 4: Mood Vocab Matching */}
          {activeGame === "g-mood" && (
            <div className="w-full h-full flex flex-col justify-between items-center py-2">
              <div className="text-center">
                <h3 className="font-bold text-base text-foreground">Mood Word Association</h3>
                <p className="text-[10px] text-muted-foreground">
                  Correct matches: {vocabMatches.length}/4
                </p>
              </div>

              {/* Words vs Emojis boards */}
              <div className="w-full grid grid-cols-2 gap-4 my-6">
                {/* Words column */}
                <div className="flex flex-col gap-2">
                  <span className="text-[9px] uppercase tracking-wider text-muted-foreground font-bold text-center block mb-1">
                    Emotion Words
                  </span>
                  {moodsVocab.map((mv) => {
                    const isMatched = vocabMatches.includes(mv.word);
                    return (
                      <button
                        key={mv.word}
                        disabled={isMatched}
                        onClick={() => handleVocabSelect(mv.word)}
                        className={`py-3 rounded-xl border-none text-xs font-bold transition-all ${
                          isMatched
                            ? "bg-emerald-500/25 text-emerald-600 dark:text-emerald-300"
                            : selectedWord === mv.word
                            ? "bg-primary text-white scale-95"
                            : "bg-white/50 dark:bg-slate-850/50 text-foreground"
                        }`}
                      >
                        {mv.word}
                      </button>
                    );
                  })}
                </div>

                {/* Emojis column */}
                <div className="flex flex-col gap-2">
                  <span className="text-[9px] uppercase tracking-wider text-muted-foreground font-bold text-center block mb-1">
                    Emojis
                  </span>
                  {moodsVocab
                    .map((mv) => ({ emoji: mv.emoji, word: mv.word }))
                    .sort(() => 0.5 - Math.random()) // shuffle emojis column
                    .map((item) => {
                      const isMatched = vocabMatches.includes(item.word);
                      return (
                        <button
                          key={item.emoji}
                          disabled={isMatched}
                          onClick={() => handleEmojiSelect(item.emoji)}
                          className={`py-3 rounded-xl border-none text-xl transition-all ${
                            isMatched
                              ? "bg-emerald-500/25 text-emerald-600"
                              : selectedEmoji === item.emoji
                              ? "bg-primary text-white scale-95"
                              : "bg-white/50 dark:bg-slate-850/50 text-foreground"
                          }`}
                        >
                          {item.emoji}
                        </button>
                      );
                    })}
                </div>
              </div>

              <div className="text-[10px] text-muted-foreground font-semibold">
                Tap an Emotion Word first, then select its matching Emoji.
              </div>
            </div>
          )}

          {/* Success screen overlay inside game panel */}
          {((activeGame === "g-breathing" && breathCycles >= 3) ||
            (activeGame === "g-bubbles" && poppedCount >= 10) ||
            (activeGame === "g-memory" && matchedPairs === emojis.length) ||
            (activeGame === "g-mood" && vocabMatches.length === moodsVocab.length)) && (
            <div className="absolute inset-0 bg-background/95 backdrop-blur-md flex flex-col items-center justify-center p-4 animate-in fade-in duration-300 z-30 text-center">
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-500 flex items-center justify-center shadow-md animate-bounce mb-3 text-white">
                <Trophy className="w-7 h-7" />
              </div>
              <h4 className="font-extrabold text-base text-foreground">Splendid Play!</h4>
              <p className="text-[10px] text-muted-foreground mt-1 leading-relaxed">
                You centered your mind successfully and unlocked reward points.
              </p>
              <div className="flex items-center gap-1 text-amber-500 font-bold text-xs mt-3.5 bg-amber-50 dark:bg-amber-950/20 px-3 py-1 rounded-full">
                <Star className="w-3.5 h-3.5 fill-amber-500" />
                <span>+ {gamesList.find((g) => g.id === activeGame)?.stars} Stars Rewarded</span>
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
};
