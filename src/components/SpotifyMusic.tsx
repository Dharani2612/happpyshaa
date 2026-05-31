import React, { useState } from "react";
import { Play, Music, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Playlist {
  id: string;
  mood: string;
  title: string;
  description: string;
  spotifyLink: string;
  gradient: string;
  iconEmoji: string;
  tracks: { title: string; artist: string; duration: string }[];
}

const playlistsData: Playlist[] = [
  {
    id: "pl-calm",
    mood: "Calm",
    title: "Deep Lavender Zen",
    description: "Soothing acoustic tones and nature hums to center your mind.",
    spotifyLink: "https://open.spotify.com/playlist/37i9dQZF1DX1s9knjP51OQ",
    gradient: "from-[#e0e7ff] via-[#ede9fe] to-[#fae8ff] dark:from-[#1e1b4b] dark:to-[#2e1065]",
    iconEmoji: "🧘",
    tracks: [
      { title: "Weightless", artist: "Marconi Union", duration: "8:00" },
      { title: "Clair de Lune", artist: "Claude Debussy", duration: "5:05" },
      { title: "Spiegel im Spiegel", artist: "Arvo Pärt", duration: "9:24" },
    ],
  },
  {
    id: "pl-happy",
    mood: "Happy",
    title: "Sunshine Serotonin",
    description: "High-vibe melodies to lift your mood and spark joy.",
    spotifyLink: "https://open.spotify.com/playlist/37i9dQZF1DX3rxZdbtg0gq",
    gradient: "from-[#fce7f3] via-[#ffedd5] to-[#fef08a] dark:from-[#4c0519] dark:to-[#451a03]",
    iconEmoji: "🌸",
    tracks: [
      { title: "Here Comes the Sun", artist: "The Beatles", duration: "3:06" },
      { title: "Lovely Day", artist: "Bill Withers", duration: "4:15" },
      { title: "Happy", artist: "Pharrell Williams", duration: "3:53" },
    ],
  },
  {
    id: "pl-sad",
    mood: "Sad",
    title: "Soft Teardrops & Healing",
    description: "Gentle melancholy songs that wrap around you like a warm hug.",
    spotifyLink: "https://open.spotify.com/playlist/37i9dQZF1DX3YSRcHlhvFS",
    gradient: "from-[#e0f2fe] via-[#e0e7ff] to-[#dbeafe] dark:from-[#0c4a6e] dark:to-[#1e1b4b]",
    iconEmoji: "🌧️",
    tracks: [
      { title: "Someone Like You", artist: "Adele", duration: "4:45" },
      { title: "Fix You", artist: "Coldplay", duration: "4:54" },
      { title: "Stay With Me", artist: "Sam Smith", duration: "2:52" },
    ],
  },
  {
    id: "pl-focus",
    mood: "Focus",
    title: "Lofi Beats for Focus",
    description: "Relaxed background study beats to sharpen your concentration.",
    spotifyLink: "https://open.spotify.com/playlist/37i9dQZF1DX8UebwvlZ86P",
    gradient: "from-[#ccfbf1] via-[#d1fae5] to-[#e0f2fe] dark:from-[#042f2e] dark:to-[#064e3b]",
    iconEmoji: "⚡",
    tracks: [
      { title: "Slow Motion", artist: "Lofi Fruits Music", duration: "2:10" },
      { title: "Chill Study Beats", artist: "Lofi Girl", duration: "2:45" },
      { title: "Ocean Breeze", artist: "Sleepy Fish", duration: "3:02" },
    ],
  },
  {
    id: "pl-sleep",
    mood: "Sleep",
    title: "Midnight Dreamscapes",
    description: "Deep sleep drones and binaural audio for peaceful slumber.",
    spotifyLink: "https://open.spotify.com/playlist/37i9dQZF1DX4sWSpwq3LiO",
    gradient: "from-[#f5f3ff] via-[#e0e7ff] to-[#c7d2fe] dark:from-[#2e1065] dark:to-[#1e1b4b]",
    iconEmoji: "😴",
    tracks: [
      { title: "Sleep Rain", artist: "Nature Sounds", duration: "10:00" },
      { title: "Drifting Away", artist: "Binaural Dreams", duration: "7:30" },
      { title: "Deep Sleep Melodies", artist: "Zen Sleep", duration: "6:15" },
    ],
  },
];

export const SpotifyMusic: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextCard = () => {
    setActiveIndex((prev) => (prev + 1) % playlistsData.length);
  };

  const prevCard = () => {
    setActiveIndex((prev) => (prev - 1 + playlistsData.length) % playlistsData.length);
  };

  const activePlaylist = playlistsData[activeIndex];

  const handleOpenSpotify = (link: string) => {
    window.open(link, "_blank");
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-4 bg-background font-sans relative overflow-y-auto">
      {/* Header */}
      <div className="text-center mb-4">
        <h2 className="text-xl font-bold text-foreground flex items-center justify-center gap-2">
          <Music className="w-5 h-5 text-primary" /> Spotify Mood Music
        </h2>
        <p className="text-xs text-muted-foreground mt-1">
          Hand-picked playlists curated for your mental landscape
        </p>
      </div>

      {/* Swipe Carousel Card */}
      <div className="relative flex-1 flex flex-col justify-center my-2 select-none">
        {/* Navigation Arrows */}
        <button
          onClick={prevCard}
          className="absolute left-[-8px] top-1/2 transform -translate-y-1/2 z-20 p-2 rounded-full glass-card border-none hover:bg-muted"
        >
          <ChevronLeft className="w-4 h-4 text-primary" />
        </button>

        <button
          onClick={nextCard}
          className="absolute right-[-8px] top-1/2 transform -translate-y-1/2 z-20 p-2 rounded-full glass-card border-none hover:bg-muted"
        >
          <ChevronRight className="w-4 h-4 text-primary" />
        </button>

        {/* Carousel Slide */}
        <div className={`glass-card p-6 rounded-[28px] bg-gradient-to-br ${activePlaylist.gradient} border-white/20 dark:border-white/5 shadow-layered flex flex-col justify-between h-[390px] transition-all duration-500 overflow-hidden relative`}>
          
          {/* Spotify Subtle Watermark Background */}
          <div className="absolute top-[-20px] right-[-20px] opacity-[0.04] dark:opacity-[0.08] pointer-events-none">
            <svg className="w-40 h-40" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424c-.18.295-.565.387-.86.207-2.377-1.454-5.37-1.783-8.894-.982-.336.075-.668-.135-.744-.47-.077-.337.135-.668.47-.744 3.856-.88 7.15-.51 9.822 1.127.295.18.386.565.206.86zm1.224-2.723c-.226.367-.707.487-1.074.26-2.72-1.672-6.87-2.157-10.08-1.182-.413.125-.847-.107-.972-.52-.125-.413.108-.847.52-.972 3.67-1.114 8.243-.57 11.35 1.343.366.226.486.707.256 1.071zm.105-2.836C14.393 8.793 8.57 8.6 5.2 9.624a1.004 1.004 0 11-.577-1.92c3.882-1.178 10.31-.96 14.35 1.44a1 1 0 11-1.066 1.693z" />
            </svg>
          </div>

          <div>
            {/* Tag Badge */}
            <div className="flex items-center justify-between mb-3">
              <span className="px-3.5 py-1 rounded-full bg-white/40 dark:bg-black/30 backdrop-blur-sm text-[10px] font-extrabold tracking-widest uppercase text-foreground">
                {activePlaylist.iconEmoji} {activePlaylist.mood}
              </span>

              {/* Spotify Logo */}
              <div className="flex items-center gap-1 text-xs font-bold text-foreground">
                <svg className="w-5 h-5 text-[#1DB954]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.59 14.42c-.18.28-.56.37-.84.19-2.38-1.46-5.38-1.78-8.91-.98-.34.08-.68-.14-.76-.48-.08-.34.14-.68.48-.76 3.86-.88 7.16-.51 9.84 1.13.28.18.37.56.19.89zm1.22-2.73c-.23.37-.71.49-1.08.26-2.72-1.67-6.87-2.16-10.08-1.18-.42.13-.85-.11-.98-.52-.13-.42.11-.85.52-.98 3.67-1.11 8.24-.57 11.35 1.34.37.23.49.71.27 1.08zm.11-2.84C14.39 8.79 8.57 8.6 5.2 9.62c-.52.16-1.07-.13-1.24-.66-.16-.52.13-1.07.66-1.24 3.89-1.18 10.31-.96 14.36 1.44.47.28.62.89.34 1.36-.28.47-.89.62-1.36.34z" />
                </svg>
                <span>Spotify</span>
              </div>
            </div>

            <h3 className="text-lg font-bold text-foreground leading-tight">
              {activePlaylist.title}
            </h3>
            <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">
              {activePlaylist.description}
            </p>

            {/* Simulated Tracks Panel */}
            <div className="mt-4 space-y-2">
              <span className="text-[9px] uppercase tracking-wider text-muted-foreground/80 font-bold block mb-1">
                Playlist Preview
              </span>
              {activePlaylist.tracks.map((track, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-2 rounded-xl bg-white/30 dark:bg-black/20 hover:bg-white/50 dark:hover:bg-black/35 transition-all text-[11px] cursor-pointer"
                  onClick={() => handleOpenSpotify(activePlaylist.spotifyLink)}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Play className="w-3 h-3 text-primary fill-primary shrink-0" />
                    <div className="min-w-0">
                      <p className="font-bold text-foreground truncate">{track.title}</p>
                      <p className="text-[9px] text-muted-foreground truncate">{track.artist}</p>
                    </div>
                  </div>
                  <span className="text-[9px] text-muted-foreground shrink-0">{track.duration}</span>
                </div>
              ))}
            </div>
          </div>

          <Button
            onClick={() => handleOpenSpotify(activePlaylist.spotifyLink)}
            className="w-full mt-4 py-5 rounded-2xl bg-black text-[#1DB954] hover:bg-black/90 font-bold text-xs shadow-md border-none flex items-center justify-center gap-2"
          >
            Open in Spotify <ExternalLink className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {/* Indicator Dots */}
      <div className="flex justify-center gap-1.5 mt-2">
        {playlistsData.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`w-2 h-2 rounded-full transition-all border-none ${
              activeIndex === i ? "bg-primary w-5" : "bg-muted-foreground/35"
            }`}
          />
        ))}
      </div>
    </div>
  );
};
