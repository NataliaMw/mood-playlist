import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { parseMoodResponse } from "@/lib/parse-mood";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { mood } = await request.json();

    if (!mood || typeof mood !== "string" || mood.trim().length === 0) {
      return NextResponse.json(
        { error: "Please share how you're feeling." },
        { status: 400 }
      );
    }

    const message = await client.messages.create({
      model: process.env.ANTHROPIC_MODEL ?? "claude-sonnet-5-5",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: `You are a deeply empathetic music curator who understands the connection between emotions and music. Someone is feeling: "${mood}"

Suggest 10 songs that would resonate with this mood. Pick real, well-known songs that truly match the emotional tone.

Also classify the overall mood into one of these color categories:
- "warm" for happy, joyful, loving, grateful, cozy feelings
- "cool" for sad, melancholic, reflective, nostalgic, lonely feelings
- "energetic" for excited, angry, motivated, powerful, restless feelings
- "neutral" for calm, peaceful, contemplative, mixed feelings

Pick a single emoji that captures the mood and a short 1-2 word mood label (like "Gentle Longing" or "Pure Joy").

Respond ONLY with valid JSON in this exact format:
{
  "songs": [
    { "title": "Song Name", "artist": "Artist Name", "reason": "A brief, warm sentence about why this song fits" }
  ],
  "moodColor": "warm",
  "moodEmoji": "emoji",
  "moodLabel": "Mood Label"
}`,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      return NextResponse.json(
        { error: "Something went wrong. Try again?" },
        { status: 500 }
      );
    }

    const parsed = parseMoodResponse(content.text);
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Failed to get suggestions:", error);
    return NextResponse.json(
      { error: "Could not find songs right now. Please try again." },
      { status: 500 }
    );
  }
}
