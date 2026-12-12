import assert from "node:assert/strict";
import { test } from "node:test";
import { parseMoodResponse } from "./parse-mood.ts";

const song = { title: "Skinny Love", artist: "Bon Iver", reason: "Quiet and a little raw." };
const reply = { songs: [song], moodColor: "cool", moodEmoji: "x", moodLabel: "Gentle Longing" };

test("parses a plain JSON reply", () => {
  assert.deepEqual(parseMoodResponse(JSON.stringify(reply)), reply);
});

test("parses a reply wrapped in a code fence", () => {
  const fenced = "```json\n" + JSON.stringify(reply) + "\n```";
  assert.equal(parseMoodResponse(fenced).songs[0].title, "Skinny Love");
});

test("an unknown mood color falls back to neutral", () => {
  const odd = { ...reply, moodColor: "purple" };
  assert.equal(parseMoodResponse(JSON.stringify(odd)).moodColor, "neutral");
});

test("rejects a reply with no songs", () => {
  assert.throws(() => parseMoodResponse(JSON.stringify({ ...reply, songs: [] })));
});

test("rejects a reply with no JSON", () => {
  assert.throws(() => parseMoodResponse("I could not think of anything."));
});
