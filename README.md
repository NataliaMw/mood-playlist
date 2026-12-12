# mood playlist

Tell it how you feel, get ten songs that sit with you.

![mood playlist showing songs for a rainy, nostalgic mood on a cool blue background](./docs/screenshot.png)

The screenshot uses a sample reply so it can be captured without an API key. With a key, Claude picks the songs.

## What it does

- Write how you are feeling, a sentence or a stream of consciousness
- Claude picks ten real songs, each with a short, warm note on why it fits
- The background shifts with the mood: amber for joy, blue for melancholy, red for energy

## Run it

It needs a server for the Anthropic call, so there is no hosted demo. Your key stays on your machine.

```bash
npm install
cp .env.example .env.local
```

Put your [Anthropic API key](https://console.anthropic.com/) in `.env.local`, then:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and tell it how you feel. Set `ANTHROPIC_MODEL` in `.env.local` to use a different Claude model than the default (`claude-sonnet-5-5`).

```bash
npm test
npm run lint
npm run build
```

## How it works

`src/app/api/suggest/route.ts` asks Claude for strict JSON. `src/lib/parse-mood.ts` extracts it from the reply, checks the songs, and falls back to the neutral color if the model invents a mood category.

## What I would do next

Make a real Spotify playlist from the ten songs. Claude can name a song that does not exist, so that step would also verify each one.
