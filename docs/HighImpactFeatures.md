# High-Impact Experience Features

A quick guide to how the interactive personalization and celebration features work.

## 1. Stealthy Personalized URL (`p1, p2, ...` & `?name=`)

Implemented in [getRecipientName.js](file:///c:/Users/anasa/sih/py/AlwaysBeMine/src/utils/getRecipientName.js) and wired into [preloader1.jsx](file:///c:/Users/anasa/sih/py/AlwaysBeMine/src/Preloaders/preloader1.jsx) and [App.jsx](file:///c:/Users/anasa/sih/py/AlwaysBeMine/src/App.jsx).

- **How it works**: `getRecipientName()` reads `window.location.search`, looks for numbered letter params (`p1`, `p2`, `p3`, ...), sorts them numerically, and joins them into the recipient's name while ignoring decoy tracking params (`utm_source`, `sid`, `v`, `ref`, `ts`).
- **Fallback**: If no `p1`..`pN` params exist, it falls back to `?name=HerName`.
- **Where it appears**: The preloader greeting, main proposal heading, celebration heading, and all SweetAlert2 popups.

**Example stealth link (for `"Sara"`):**
```text
?utm_source=direct&p1=S&sid=84920&p2=a&v=2.4&p3=r&ref=web&p4=a&ts=99102
```

## 2. Direct "Reply to Me" Buttons

On the celebration screen (`accepted === true`) in [App.jsx](file:///c:/Users/anasa/sih/py/AlwaysBeMine/src/App.jsx):

- **Message me back 💕**: Opens `https://wa.me/?text=...` with a pre-filled sweet reply (including her name if present) so she can send it straight to your chat.
- **Copy sweet reply 💌**: Copies the same message to her clipboard via `navigator.clipboard.writeText` and shows `"Copied! 💌"` confirmation (falling back to the WhatsApp link if clipboard access is blocked).

## 3. Playful Dodging "No" Button

Once `noCount >= 12` in [App.jsx](file:///c:/Users/anasa/sih/py/AlwaysBeMine/src/App.jsx):

- Hovering (`onMouseEnter`) or touching (`onTouchStart`) the **No** button calls `handleNoDodge()`, smoothly translating its wrapper by a small random offset (`±75px` horizontally, `±36px` vertically) so it stays playful without leaving the screen or breaking the shake animation.
- Tapping **Yes** or resetting the proposal returns the offset to `(0, 0)`.

## 4. Tap-Anywhere Heart Burst

Implemented with `handleBackgroundBurst` in [App.jsx](file:///c:/Users/anasa/sih/py/AlwaysBeMine/src/App.jsx) and `@keyframes heartBurst` in [index.css](file:///c:/Users/anasa/sih/py/AlwaysBeMine/src/index.css):

- Clicking or tapping anywhere on the background (excluding buttons, links, modals, and the cursor-stealing cat) spawns 7 heart/sparkle particles (`💖`, `✨`, `💕`, `🤍`, `❤️`, `💘`) radiating outward from the tap coordinates and cleans them up after `900ms`.
