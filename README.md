# Mood Playlist

A warm little app that listens to how you're feeling and finds songs that match your mood.

You describe your emotions in your own words, and Mood Playlist uses Claude to curate a personalized 10-song playlist that truly resonates with where you are right now.

## How It Works

1. You type how you're feeling -- a sentence, a paragraph, a stream of consciousness
2. Claude reads your mood and picks 10 real songs that fit
3. The background shifts to match your emotional tone (warm amber for joy, cool blue for melancholy, vibrant red for energy)
4. Songs appear as gentle cards with the artist name and a short note about why each one was chosen

## Getting Started

### Prerequisites

- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com/)

### Setup

```bash
git clone https://github.com/NataliaMw/mood-playlist.git
cd mood-playlist
npm install
```

Copy the example env file and add your API key:

```bash
cp .env.example .env.local
```

Then edit `.env.local` and replace `your_key_here` with your actual Anthropic API key.

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and tell it how you feel.

## What's Next

- **Spotify integration** -- connect your account and create real playlists directly from suggestions
- **Mood history** -- look back at how you've been feeling over time
- **Share playlists** -- send a mood playlist to a friend who needs it
- **Song previews** -- hear a snippet before committing to a listen

## Built With

- [Next.js](https://nextjs.org/) with App Router
- [Tailwind CSS](https://tailwindcss.com/)
- [Claude by Anthropic](https://anthropic.com/)
