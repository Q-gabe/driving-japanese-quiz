# Koyama Driving Japanese Quiz

A lightweight React + Vite study app for practicing Japanese driving-school vocabulary with furigana.

## Features

- **Furigana support** - Japanese text shown with `<ruby>` markup for reading assistance
- **Two quiz modes**:
  - Japanese → English: See the Japanese word, recall the English meaning
  - English → Japanese: See the English meaning, recall the Japanese word
- **Self-marking** - Mark cards as "I know this" or "I don't know this"
- **Show/Hide answers** - Reveal answers when ready to check
- **Filtering options**:
  - Filter by category (Directions, Instructor commands, Car controls, etc.)
  - Filter by deck (All cards, Only unknown, Only hard, Only mastered)
- **Shuffle deck** - Randomize card order
- **Collapsible stats** - Track total vocab, cards touched, correct/wrong marks
- **Progress persistence** - Progress saved to browser localStorage
- **Full vocab table** - Browse all vocabulary with progress indicators
- **Mobile responsive** - Table adapts for smaller screens

## Project Structure

```
src/
├── App.jsx                    # Main app (state & composition)
├── App.module.css             # Page layout styles
├── main.jsx                   # React entry point
├── vocab.js                   # Word bank data (253 items)
├── utils.js                   # Helper functions
├── styles/
│   └── shared.module.css      # Shared button styles
└── components/
    ├── index.js               # Barrel exports
    ├── Header/                # App header with title & buttons
    ├── StatsPanel/            # Collapsible stats display
    ├── Controls/              # Category, deck, and quiz mode filters
    ├── QuizCard/              # Main flashcard component
    └── VocabTable/            # Full vocabulary reference table
```

Each component has co-located CSS modules for scoped styling.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to Vercel

1. Push this folder to a GitHub repo
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Vite - no configuration needed
4. Click Deploy

## Tech Stack

- React 18
- Vite 5
- CSS Modules

## Notes

This is intentionally simple and static, easy to host for free and modify later. All vocabulary data lives in `src/vocab.js` for easy editing.
