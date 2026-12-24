# Ruinwrought — Ashes of Veyr

A two-player, shared-device browser demo. Pick Classic (6 units each, 8 rounds) or Expanded (9 each, 10 rounds). Choose a faction for each player with the swap icons. Mirror matches are supported.

## Run

Open index.html directly or serve this folder with `python -m http.server 8000` and visit http://localhost:8000. No build step or external assets are required.

For Cloudflare Pages select this repository, production branch `main`, framework preset None, build command `exit 0`, build output directory `.` (repository root). Leave the root directory and environment variables unset. For a manual static upload include index.html, style.css, art.js, game.js and ui.js together at the top level.

## Play

1. Place two hazards per player, alternating picks. Choose a formation or swap individual units before locking each army.
2. The initiative winner activates one ready unit. Click green spaces to move and red enemies to attack. Other actions highlight legal targets. Choose Arc, pick a facing and confirm to fire. Tap your own piece to confirm a captain order or Claim.
3. Pass the device when the indicated player changes, including reactions. Choose Inspect to see a unit card. End activation passes immediately.
4. Hold your far shrine continuously with the same unit for three round ends, eliminate the opposition or lead on HP at the limit. Menu lets you concede or start over.

The current match is saved in session storage when available. Refresh in the same tab to resume. Closing the tab may discard it. Log shows the full history and offers clipboard export on supported origins.

## Development

Run `node test.cjs` for engine tests. No npm install is needed. game.js contains the rules and seeded event queue. ui.js handles browser controls and storage. art.js draws the skyline and unit symbols. See [GDD.md](GDD.md) for the design and Godot reference.

This first playtest uses symbolic pieces and an illustrated arena. Timing, balance and accessibility still need hands-on testing. Browser zoom is available. There is no matchmaking, CPU opponent or download link for the full game.
