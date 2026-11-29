# Shot Planner style

Calm, one column (max 560px), built for a phone held in one hand on a shoot.

## Tokens (`:root` in `index.html`, light / dark)
- `--bg` #fbfaf8 / #141312 · `--card` #ffffff / #1d1c1a · `--field` #f4f1ed / #262422 · `--line` #ebe7e2 / #2a2826
- `--fg` #1d1d1f / #f2f0ed · `--muted` #66625e / #9a958f
- `--accent` and `--cam` #c2552b / #e8825a (Camera, main buttons, errors) · `--vo` #2f6fb3 / #6fa6e0 (B-roll) · `--done` #2f9e5b / #4cc27e
- Radius `--r` 18px on cards; pills are fully round. System font, 16px body, 30px page title, 20px video title.

## Components
- **Card:** white, rounded, no border; rows split by a hairline.
- **Shot row:** round tick, small coloured kind label (Camera / B-roll), text. Filmed: green tick, text muted and struck through.
- **Part:** a small muted heading row inside a card.
- **Pill button:** one filled (accent) main action per screen; others plain.
- **Editing in place (no edit mode):** tap any text to type in it; tap away or Enter to finish. Tap the circle to tick, tap Camera / B-roll to switch. Drag the ⋮⋮ icon on the left to reorder. Swipe left for a red Delete. `+ Shot`, `+ Part`, `+ Video`, `+ Voiceover` are plain blue links.
- **Key sheet:** bottom sheet over a dimmed page: one field, one Save.
- **Count:** `3/12`, tabular figures, muted; a green ✓ when all filmed.

## Words
- Labels, not sentences. No helper text, subtitles, relative dates or toasts.
- Status words in use: "No shoots", "Wrong key", "Offline", "Fake data".
- Shoot, Video, Part, Shot (Camera or B-roll), Key.
