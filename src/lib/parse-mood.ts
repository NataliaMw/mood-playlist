import type { MoodResponse } from "./types.ts";

const MOOD_COLORS: MoodResponse["moodColor"][] = ["warm", "cool", "energetic", "neutral"];

function isSong(value: unknown): boolean {
  if (typeof value !== "object" || value === null) return false;
  const song = value as Record<string, unknown>;
  return (
    typeof song.title === "string" &&
    typeof song.artist === "string" &&
    typeof song.reason === "string"
  );
}

export function parseMoodResponse(text: string): MoodResponse {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end <= start) {
    throw new Error("No JSON object in model reply");
  }
  const parsed = JSON.parse(text.slice(start, end + 1)) as Partial<MoodResponse>;
  if (!Array.isArray(parsed.songs) || parsed.songs.length === 0 || !parsed.songs.every(isSong)) {
    throw new Error("Model reply did not contain songs in the expected shape");
  }
  const moodColor = MOOD_COLORS.find((color) => color === parsed.moodColor) ?? "neutral";
  return {
    songs: parsed.songs,
    moodColor,
    moodEmoji: parsed.moodEmoji ?? "",
    moodLabel: parsed.moodLabel ?? "",
  };
}
