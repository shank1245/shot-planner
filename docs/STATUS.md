# Shot Planner
Step: 7 Final commit · Waiting on: nothing (live)

## Decisions
- 2026-11-29: Grows out of shot-lists/friendsgiving-app.html (the Claude-hosted page). Hosted on his GitHub (shank1245); data readable by Resolution and other local video apps.

- 2026-11-29: Open link: anyone with the link can look, the key is only for ticking and editing.
- 2026-11-29: Resolution gets the shoot as a rough outline and context, never shot for shot. The file keeps the voice-note transcripts as notes.

- 2026-11-29: No edit mode. Tap text to edit in place, tap the circle to tick, drag the ⋮⋮ icon to reorder (his pick over long press), swipe left to delete. Each change saves as it's made. Fake-data mode never asks for the key.

## Added (for Shankar)
- Shoots, Shoot · the word "Offline" in the header while changes are unsent · open
- Shoot · deleting a video asks "Delete this video?" first · open
- Shoots · a shoot is deleted by swiping it in the list (was a link on the edit page) · open
- Shoot file · `notes` is a written summary of the voice notes, not the raw transcripts (the file becomes public) · open

## Log
- 2026-11-29: Outline written.
- 2026-11-29: Outline approved. Wireframe drawn.
- 2026-11-29: Wireframe approved with no comments. UI html built (`index.html`, fake data); safe copy on port 5311, comments on 5300.
- 2026-11-29: empty private GitHub repo shank1245/shot-planner created (nothing pushed). Key form filled in Chrome (Shot Planner, expires 2027-11-28, this repo only, Contents read+write); Shankar presses Generate and keeps the key himself.
- 2026-11-29: UI html approved ("ok"). Proto html built: GitHub saving layer, key check, 15 s refresh, offline queue, `tools/safe-server.js` stand-in. All three test tasks pass on the safe copy. Not yet on GitHub (needs his OK to push and make public).
- 2026-11-29: Round 1 on the proto html (chat): edit mode removed for in-place editing and gestures; demo without the key. Tests pass by mouse; touch gestures need his phone.
- 2026-11-29: Proto html approved, no Art Shop pass. Bug check: unreadable or hand-written shoot files no longer break the list; blank new shots go away; iPhone zoom on part names fixed; a tap right after a drag was being ignored (fixed). Shoots moved to their own `data` branch so ticks don't rebuild the site. Went live on his go-ahead: main + data pushed, repo public, GitHub Pages on.
