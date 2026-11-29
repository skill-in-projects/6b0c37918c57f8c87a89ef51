# Pet Playground: project notes

## What the app is for
A cheerful place to care for virtual pets (pet, feed, play). Built for the owner to try out ideas.

## Main screens
- Home (`/`): title, short intro and a button to open the playground.
- Playground (`#/playground`): three sample pets (Mochi the cat, Biscuit the dog, Pip the rabbit).
  Each has Happy and Full meters and three buttons: Pet, Feed, Play.

## API endpoints
None yet. The app works on its own.

## Trial notes
- The Playground's meters are kept only in page state (React state). They reset when the page reloads.
  Next to them the page shows "Not saved yet: upgrade to keep your changes".
  After upgrading, switch these to real saving.

## Decisions
- Start with sample pets only; users can add their own pets later if they ask.
