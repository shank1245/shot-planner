# Shot Planner

A shot list for a shoot day, as one web page (`index.html`, vanilla JS, no build step). Hosted on GitHub Pages under `shank1245`; each shoot is one JSON file that Resolution and other local video apps read. Plan: [docs/outline.md](docs/outline.md). Where the work stands: [docs/STATUS.md](docs/STATUS.md). Made with the `make-app` skill.

## Run
- **Safe copy:** `node tools/safe-server.js` in this folder (port 5311). It serves the app and a stand-in for GitHub; shoots are copied from `shoots/` into a throwaway folder, so nothing reaches GitHub.
  - Working app on the stand-in: http://127.0.0.1:5311/?api=/fake-github (test key: `test-key`)
  - Fake-data mode: http://127.0.0.1:5311/?demo (`seed()` in `index.html`; nothing saved or sent)
- **Comments (press c):** `node ~/.claude/skills/make-app/assets/feedback/feedback-server.js docs --proxy http://127.0.0.1:5311` (port 5300). Comments go to `docs/feedback-comments.json`.
- **States a click can't reach:** `?demo-state=empty`, `?demo-state=key`, `?demo-state=wrong-key`. Offline on the stand-in: `curl '127.0.0.1:5311/fake-github/_down?on=1'` (`on=0` to undo).
- **Live:** with no `?api` or `?demo`, the page (https://shank1245.github.io/shot-planner/) reads and saves the shoot files on the `data` branch of `shank1245/shot-planner` through GitHub's API. The app itself is on `main`. Never open it that way while testing.

## Shoot file (`shoots/<id>.json`)
`shoots/` here is a checkout of the `data` branch (a git worktree). `git -C shoots pull` brings it up to date for Resolution and other local apps.

Apps don't need the local folder: every shoot is public at `https://raw.githubusercontent.com/shank1245/shot-planner/data/<id>.json` (a few minutes behind at most), and the list of shoots is at `https://api.github.com/repos/shank1245/shot-planner/contents/?ref=data`.

`{ id, title, date, script, notes, videos: [{ id, title, items: [{ id, part: true, text } | { id, kind: "cam" | "vo", text, done }] }] }`. `notes` is context for Resolution and other apps (not shown in the app). The list is a rough outline, never a cut list.

## Off limits
- The live site and the real shoot files on GitHub: never tick, edit or delete real shoots while building or testing. Use fake data.
- The key (a GitHub access code): never in the repo, the page source, a log or a chat message.
- No commits without Shankar's OK; nothing on main, no pushes, no merges.
- Resolution's code (`~/Documents/Code/resolution`): this app only provides the shoot file.
