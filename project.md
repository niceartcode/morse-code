# Project 35 — Vibration Morse

**Difficulty:** med · **Category:** Sensor · **Core demo:** ~20 min

## What you're building
A mobile-only tool that converts typed text into Morse code and then vibrates the phone in that pattern — short buzzes for dots, long buzzes for dashes — while also showing the Morse translation on screen.

## The 20-minute core (MVP)
- Text input for a short message
- Convert typed text to Morse code (dots/dashes) using a lookup table
- Display the Morse code output as text
- A "Vibrate" button plays the pattern on the device using the Vibration API

## How it works (concept — no code)
- **Letter-to-Morse mapping**: create an object where each key is a letter (or digit) and the value is its Morse string (e.g. dots and dashes as characters); this is a lookup table, same idea as an object used for translation/dictionary lookups.
- **Converting the message**: loop through each character of the typed text, look it up in the mapping object, and build a result string (or array) of Morse symbols, separating letters with a space and words with a longer gap.
- **Building a vibration pattern array**: the Vibration API takes an array of numbers alternating vibrate-ms and pause-ms; translate each dot to a short duration (e.g. 100ms), each dash to a longer duration (e.g. 300ms), and insert short pauses between symbols/letters — this means transforming your Morse string into a numeric array.
- **Triggering vibration**: call `navigator.vibrate(pattern)` with that array; the browser handles playing out the on/off timing itself, so you don't need your own `setInterval` for the buzzing (though you may still use one to highlight which symbol is currently "playing" visually).
- **Feature detection**: check `if ('vibrate' in navigator)` before use, since vibration only works on supporting mobile browsers — show a message on unsupported devices (desktop, iOS) instead of failing silently.

## What you'll use
- HTML/CSS: text input, Morse output display, large "Vibrate" button, playful mobile-first layout
- JavaScript: objects as lookup tables, loops, array building, conditionals (feature detection)
- Browser APIs: `navigator.vibrate` (Vibration API), `'vibrate' in navigator` feature check
- Public API (if any): none

## Design prompt (paste it → get a visual spec sheet → build from it)
Paste the prompt below into an AI/design tool that can output HTML (Claude, ChatGPT, v0, etc.). It returns a **single annotated design-spec sheet** — a picture of the screen with the exact pixel spacing, colors, and font sizes labeled on it, plus a per-component breakdown — so you can read every number and rebuild it yourself in plain HTML/CSS/JS. It's a spec to copy, **not** the finished app.

> Create a single self-contained HTML file that is an **annotated design-spec sheet** (like a Figma redline) for a mobile Morse code tool that vibrates typed text as dot/dash patterns — NOT a working app. Include: (1) a clean static mockup of the main screen with realistic placeholder content (text input, Morse code output display, large Vibrate button); (2) small labeled chips placed on the mockup marking the key spacing and sizes in pixels — padding, gaps, border-radius, main element sizes, and the biggest font size; (3) a **Colors** panel — each color as a swatch + hex code + what it is used for, and make sure body text stays at least 4.5:1 contrast against its background; (4) a **Typography** panel — each text element with its pixel font-size and weight; (5) a **Spacing & sizes** panel — max width, paddings, gaps, corner radii in px, plus one note on how the layout reflows on a narrow phone screen (a single breakpoint); (6) a **States** strip — small mini-mockups of the empty/first-load and a "vibration unsupported" (desktop/iOS) state, since the working app needs them; (7) a **Component-by-component breakdown** where each component shown in the mockup above gets its own small card listing all of its specs: width/height, padding, background hex, border and border-radius, and text color + font size + weight — so I can build one component at a time just by reading its card. Use a bold arcade/display font such as Press Start 2P for the headings plus a clean sans for the rest for the mockup so it matches the style below, and keep the spec panels themselves in a clean readable sans-serif. Make it clean and beginner-friendly so someone who has coded for one month can read the numbers and implement it by looking. Style direction: playful neon mobile-first, deep purple background with a neon yellow accent. Do NOT include any interactivity, JavaScript, or real data — it is a static spec sheet I will read and rebuild by hand.

## Resources
- https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vibrate
- https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API
- https://en.wikipedia.org/wiki/Morse_code

## Stretch goals
- Reverse mode: let the user tap a button in a pattern and try to guess the letter
- Add a visual flash (screen flicker) synced with the vibration for accessibility
- Add word-gap detection so multi-word messages pause longer between words
- Show a live "currently vibrating" indicator highlighting the active letter

## Skills it drills
- Objects as lookup/mapping tables, loops, array construction, browser feature detection

## Note
Android only — not supported on any iOS browser (every iOS browser, including Chrome and Firefox for iOS, runs on WebKit, which has never implemented the Vibration API), and not supported on desktop browsers either.
