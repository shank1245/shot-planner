# Shot Planner: outline

## What it's for
A simple shot list for a shoot day. It opens on any phone from one link, shots get ticked off as they're filmed, and everyone sees the same ticks. Each shoot is also a plain file that Resolution and other local video apps can read.

## Words
- **Shoot:** one plan, like "Friendsgiving 2026". It has a voiceover script (optional) and videos.
- **Video:** one finished video being made from the shoot, like "My chole recipe".
- **Part:** an optional heading inside a video, like "Today: flower arrangements".
- **Shot:** one thing to film. It's either **Camera** (talking to camera) or **B-roll**, and it's either ticked or not.
- **Key:** a password-like code from GitHub, saved once on a phone, that lets that phone tick and edit.

## Core concepts
- **Shoot** → has videos → each has shots (and optional parts). States: upcoming, done (every shot ticked).
- **Shot:** kind (Camera / B-roll), text, ticked or not.
- **Shoot file:** one file per shoot, in a plain format (JSON, a common text format apps read easily). It holds everything above, plus **notes**: the voice-note transcripts the shoot was planned from, kept as context for Resolution and not shown in the app. It's the only copy: the web app and the local apps all read this same file.

## Functions
- **F1** When I open the link, I want my shoots listed, newest first, so I can open the one I'm filming.
- **F2** When a shot is filmed, I want to tap it so it's ticked on everyone's phone.
- **F3** When plans change, I want to add, reword, reorder or remove videos, parts and shots on my phone.
- **F4** When I have a voice note, I want it turned into a new shoot. *(Weakest served: this stays a job for Claude in chat, which writes the shoot file. The app itself has no voice-note button.)*
- **F5** When I start editing, I want Resolution (and Clip Maker, or any local app) to read the shoot as a rough outline and context: its videos, shots, script, which shots were filmed, and the notes it was planned from. The edit will rarely match it shot for shot, so the file is a guide, not a rule.
- **F6** When I want paper, I want the browser's Print to give one clean page.

## Not doing
- Accounts or sign-in screens. Anyone with the link can look; a key saved once per phone lets it tick and edit
- Call times, locations, crew lists, storyboards or photos
- Comments or chat on shots
- Instant sync: ticks from other phones show up within about 15 seconds, not instantly
- Changes to Resolution itself (that's work for Resolution's own chat; this app only provides the file)

## Screens
- **Shoots:** the list of shoots. Main action: **New shoot**.
- **Shoot:** the voiceover script, then each video with its shots. Main action: tap a shot's circle to tick it. Editing happens in place (F3): tap any text to change it, drag the ⋮⋮ icon to reorder, swipe left to delete. No edit mode.
- **Key:** asked once, the first time a phone tries to tick or edit.

## Where it runs
- **The app:** a web page hosted free by GitHub Pages (GitHub's website hosting) under your account `shank1245`, at a link like `shank1245.github.io/shot-planner`. No server of ours, so nothing to keep running.
- **The data:** shoot files in a GitHub repo (a project folder on GitHub). The app reads and saves them through GitHub. Every save is kept in GitHub's history, so a mistake can be undone.
- **Local apps:** a copy of the shoot files sits in `~/Documents/Code/shot-planner/shoots/` on the Mac and updates itself from GitHub. Resolution and others read the files there.
