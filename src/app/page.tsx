"use client";

import { useState } from "react";
import { Song, MoodResponse } from "@/lib/types";

const gradients: Record<string, string> = {
  warm: "from-amber-100 via-rose-100 to-orange-100",
  cool: "from-slate-200 via-blue-100 to-indigo-100",
  energetic: "from-yellow-100 via-red-100 to-pink-100",
  neutral: "from-stone-100 via-gray-100 to-zinc-100",
  default: "from-violet-50 via-fuchsia-50 to-rose-50",
};

const cardAccents: Record<string, string> = {
  warm: "border-l-amber-400",
  cool: "border-l-blue-400",
  energetic: "border-l-red-400",
  neutral: "border-l-stone-400",
  default: "border-l-violet-300",
};

export default function Home() {
  const [mood, setMood] = useState("");
  const [songs, setSongs] = useState<Song[]>([]);
  const [moodColor, setMoodColor] = useState<string>("default");
  const [moodEmoji, setMoodEmoji] = useState<string>("");
  const [moodLabel, setMoodLabel] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood.trim() || loading) return;

    setLoading(true);
    setError("");
    setSongs([]);
    setHasSearched(false);

    try {
      const res = await fetch("/api/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood: mood.trim() }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong.");
      }

      const data: MoodResponse = await res.json();
      setSongs(data.songs);
      setMoodColor(data.moodColor);
      setMoodEmoji(data.moodEmoji);
      setMoodLabel(data.moodLabel);
      setHasSearched(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className={`min-h-screen flex flex-col transition-all duration-1000 bg-gradient-to-br ${gradients[moodColor] || gradients.default}`}
    >
      <div className="flex-1 flex flex-col items-center px-4 py-12 sm:py-20">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-10">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 tracking-tight mb-3">
              Mood Playlist
            </h1>
            <p className="text-gray-500 text-lg">
              Tell me how you&apos;re feeling, and I&apos;ll find songs that understand.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mb-12">
            <div className="relative">
              <textarea
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                placeholder="I'm sitting by the window watching the rain, feeling a little nostalgic..."
                rows={3}
                className="w-full rounded-2xl border border-gray-200 bg-white/80 backdrop-blur-sm px-5 py-4 text-gray-700 placeholder-gray-400 text-base resize-none focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-transparent shadow-sm transition-shadow hover:shadow-md"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !mood.trim()}
                className="mt-3 w-full rounded-xl bg-gray-800 text-white py-3 px-6 text-base font-medium hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="animate-pulse-soft">Finding your songs</span>
                    <span className="inline-flex gap-1">
                      <span className="animate-bounce" style={{ animationDelay: "0ms" }}>.</span>
                      <span className="animate-bounce" style={{ animationDelay: "150ms" }}>.</span>
                      <span className="animate-bounce" style={{ animationDelay: "300ms" }}>.</span>
                    </span>
                  </span>
                ) : (
                  "Find my songs"
                )}
              </button>
            </div>
          </form>

          {error && (
            <div className="text-center text-red-500 bg-red-50 rounded-xl py-3 px-4 mb-8 animate-fade-in-up">
              {error}
            </div>
          )}

          {hasSearched && songs.length > 0 && (
            <div className="animate-fade-in-up">
              <div className="text-center mb-8">
                <span className="text-3xl">{moodEmoji}</span>
                <p className="text-gray-600 text-sm mt-1 font-medium tracking-wide uppercase">
                  {moodLabel}
                </p>
              </div>

              <div className="space-y-3">
                {songs.map((song, index) => (
                  <div
                    key={`${song.title}-${song.artist}`}
                    className={`bg-white/70 backdrop-blur-sm rounded-xl border-l-4 ${cardAccents[moodColor] || cardAccents.default} p-4 shadow-sm hover:shadow-md transition-all duration-300 hover:translate-x-1 animate-fade-in-up`}
                    style={{ animationDelay: `${index * 80}ms` }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-800 truncate">
                          {song.title}
                        </h3>
                        <p className="text-gray-500 text-sm">{song.artist}</p>
                      </div>
                      <span className="text-gray-300 text-sm font-mono mt-1 shrink-0">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="text-gray-400 text-xs mt-2 leading-relaxed italic">
                      {song.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <footer className="text-center py-6 text-gray-400 text-xs">
        Made with feeling
      </footer>
    </main>
  );
}
