export interface Song {
  title: string;
  artist: string;
  reason: string;
}

export interface MoodRequest {
  mood: string;
}

export interface MoodResponse {
  songs: Song[];
  moodColor: "warm" | "cool" | "energetic" | "neutral";
  moodEmoji: string;
  moodLabel: string;
}
