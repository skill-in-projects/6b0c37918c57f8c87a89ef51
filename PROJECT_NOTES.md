# Pet Playground: project notes

## What the app is for
A cheerful app with two parts built for the owner to try out ideas:
- A place to care for virtual pets (pet, feed, play).
- A Bird Restaurant with a rule: the waiters are birds, and human guests can only order them
  (Chicken, Duck, Turkey, Goose, Quail Waiter). Bird guests can only order bird food.

## Main screens
- Home (`/`): title, short intro and two buttons: open the playground, visit the Bird Restaurant.
- Playground (`#/playground`): three sample pets (Mochi the cat, Biscuit the dog, Pip the rabbit).
  Each has Happy and Full meters and three buttons: Pet, Feed, Play.
- Bird Restaurant (`#/restaurant`): a table of up to 6 seats. Add human or bird guests, tap dishes from
  their own menu, see each seat's bill and the table total. Clear an order or remove a guest.
  Menus: the waiter birds for humans (Chicken, Duck, Turkey, Goose, Quail Waiter);
  bird food for birds (Millet Mix, Sunflower Seeds, Mealworm Snack, Berry Bowl, Nectar Sip).

- Ask the Waiter (`#/waiter`): a chat with Chirp, the waiter bird. Chirp answers menu questions in a
  cheerful voice. Each message uses AI credits. The chat is kept only on the page and resets on reload.

## API endpoints
- POST `/api/chat/waiter`: body `{ message, history }` (history = earlier turns, role "guest" or "waiter").
  Returns `{ reply }`. Calls Gemini through the backend only. Platform refusals keep their `code` and `error`.

## Trial notes
- The Playground's meters are kept only in page state (React state). They reset when the page reloads.
  Next to them the page shows "Not saved yet: upgrade to keep your changes".
  After upgrading, switch these to real saving.
- The Bird Restaurant table is also page state only and resets on reload.

## Decisions
- Start with sample pets only; users can add their own pets later if they ask.
- The Bird Restaurant was added as a second part of the app (not a replacement for the pets).
- Restaurant rule lives in one place (`canOrder` in `src/pages/Restaurant.jsx`): a dish's `for` field must match the guest's type.
