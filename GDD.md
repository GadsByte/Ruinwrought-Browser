# Ruinwrought | Browser Demo

**Game design document · v0.1 · 24 December 2026 · Proposed for playtesting**

Two players share one screen. Each commands a warband fighting to hold a shrine beyond the centre of the battlefield. Every activation poses a question. Do you protect the soldier holding your shrine, or send someone to dislodge the enemy from theirs?

## 1. The promise

Give two people a complete, repeatable Ruinwrought duel from a single link. Keep the original Slatra web toy's direct controls, visible board and immediate rematches. Use Ruinwrought's hexes, armies, reactions and victory rules. A player moving to the full game should recognise their army and be able to play their next match without relearning it.

**Required** — Entirely in the browser, local two-player hotseat, Classic and Expanded selectable before play.

**Proposed scope** — One battlefield, two factions, unlimited matches, all abilities for the included units. No account, installation, opponent matchmaking, AI, progression, campaign, boss encounters or online rooms. Keep the full game's wider faction selection and other modes for the full release. Never interrupt a match with promotion.

**First-play targets** — Two new players reach their first activation within two minutes using defaults. Aim for 10–20 minutes for Classic and 20–30 for Expanded. Measure these in playtests before displaying estimates publicly.

## 2. From link to rematch

1. **Title.** Show the battlefield behind the title, “Two players · One device”, Classic and Expanded cards, and How to Play. Classic starts selected. Each card shows the army size, round limit and what changes.
2. **Choose armies.** Default P1 to Verdigris Crucible and P2 to Ossuary Dominion. Each player may change faction or inspect any included unit. Allow mirrors with distinct player crests. Both players use the same format.
3. **Set up.** Start Battle rolls objectives, guides four hazard placements and takes each player through visible deployment. Default to Line so players can lock immediately. Announce initiative before the first activation.
4. **Fight.** Alternate one unit at a time. Show whose input is needed, including during an opponent's reaction. A small handover banner never requires an extra tap.
5. **Result.** Name the winner and decisive event, show both armies' surviving strength, objective history and an expandable battle log. Offer Rematch, Swap Sides and Change Setup. Rematch retains choices and rerolls setup. Swap Sides exchanges starting edges. Both clear all combat state.
6. **Discover the full game.** A secondary “Explore Ruinwrought” panel on the title and result screens describes additional factions, online multiplayer and Boss Hunts. Only show a destination button when a public URL is configured. Never send players to a private development repo.

## 3. Formats and forces

| Format | Army per player | Default limit | What players learn |
| --- | --- | --- | --- |
| Classic | 3 Grunts, Heavy, Healer, Captain | 8 rounds | Positioning, activation order, reactions and objective pressure |
| Expanded | Classic plus a fourth Grunt, Ranger and Specialist | 10 rounds | Ranged threats, support positioning and movement denial |

Classic maps to **Standard** in Godot. Both formats use classic damage dice. The format controls army composition and round limit independently of damage calculation. Keep the board and core rules identical. Expanded puts 18 units on the same 72 hexes, making deployment lanes more valuable.

| Role | HP | MP | Basic attack | Verdigris Crucible | Ossuary Dominion |
| --- | ---: | ---: | --- | --- | --- |
| Grunt | 6 | 3 | 1d6 | Crucible Warder | Sepulchral Legionary |
| Heavy | 10 | 2 | 2d6 | Vitriol Projector | Cinderforged Behemoth |
| Healer | 6 | 2 | 1d4 | Flesh Alchemist | Gravebinder |
| Captain | 12 | 3 | 2d6 | Grand Artificer | Death Praetor |
| Ranger | 5 | 3 | 1d4 | Venom Slinger | Marrow Archer |
| Specialist | 5 | 3 | 1d4 | Siege Engineer | Tomb Herald |

**Verdigris Crucible — Hold the line.** Warders cleanse their kills, denying the Gravebinder a resurrection. The Projector threatens three adjacent hexes with Arc. The Alchemist can save a dying neighbour. Expanded adds cover from the Engineer and ranged pressure from the Slinger.

**Ossuary Dominion — Break the line.** Legionaries can evade after a hit. The Gravebinder can return a fallen Legionary at 3 HP. Use the Behemoth to push a holder off a shrine or pin a target against an obstruction. Expanded adds the Herald's mobility support and the Archer's reach.

In the faction picker, explain one interaction before listing stats. For example, “Push their holder off the shrine to erase two rounds of progress.” Show the exact range, cost, timing, limited uses and valid targets on each ability card. Use the pinned game data below for detailed effects.

## 4. Battlefield and deployment

Use a 9-column by 8-row rectangular hex field with odd rows offset right using zero-based row indices. Display coordinates from 1. Keep P1 at the top and P2 at the bottom throughout play. The proposed arena is **Ashes of Veyr**, with pale ash, broken masonry and two luminous shrines. Scenery outside the playable hexes has no rules effect.

- Roll 1–5 independently for each player and add 2 to obtain the displayed column. P1 owns the shrine in row 5 and P2 owns the one in row 4. The nearer shrine belongs to the opponent. Mark each with its owner's crest and number.
- Place hazards in P1, P2, P1, P2 order on empty non-shrine hexes in rows 3–6. Highlight legal cells and preview the damage rule. Reject duplicates without consuming a placement.
- P1 then P2 selects Line, Guard or Flank, or moves and swaps pieces manually within their marked starting slots. Mirror the Godot deployment slots on the opposite edge. Lock fixes that player's visible formation.
- Roll a d6 each, reroll ties and let the high roller start. Alternate the starting player each subsequent round.

## 5. Playing a round

**Select.** Highlight ready units. Selecting one previews movement, attack targets and contextual actions. Switch freely before committing. Tap empty invalid space or press Escape to cancel a preview. Inspecting an enemy never spends an action.

**Commit.** The first resolved move or action locks that unit for this activation. Move one adjacent hex at a time, spending 1 MP on ordinary ground or 2 MP to enter either shrine. Occupied spaces block movement. Allow attacks before, between or after steps when legal. A Ranger fires at distance 1–3 and loses remaining movement on firing.

**Resolve.** Roll basic damage from the table, apply the game's modifiers and mitigation, and log the result. Arc replaces the Projector's melee attack. Preview the affected fan before the player taps a facing. Show only valid skills and explain unavailable powers, including the round-two gate on limited powers. Apply 1d4 raw damage on entering a hazard and again if ending an activation there. A push onto a hazard triggers entry damage.

**React.** Pause the current resolution for an eligible rescue, evade or choice of recipient. Label the deciding player, highlight eligible hexes and offer Decline for optional decisions. No local countdown. Resume the original action exactly once without rerolling or consuming the responding player's next activation.

**Hand over.** End Activation is immediate. Automatically finish when no legal action or move remains and all pending choices have resolved. Zero MP alone is insufficient. Dim spent units and skip a side with no ready units. Once both armies finish, check victory, refresh the next round and announce its starting player.

## 6. Shrines and victory

Either army can occupy either shrine for half damage against ordinary hits. Use the game's rounding and raw-damage exceptions. Cover and shrine protection do not stack. Separate two mechanics in the HUD.

| Mechanic | Trigger | Effect |
| --- | --- | --- |
| Hold | The same living unit continuously occupies its own shrine at successive round ends | Progress advances from 1/3 to 3/3. Leaving, displacement or death resets it immediately. |
| Claim | Start an activation on your own unspent shrine and choose Claim before moving or acting | Spend the shrine's one reward and end the activation after resolving it. Holding continues. |

Claim rolls 1d6. On 1–2 heal an adjacent wounded ally by 1d6. On 3–4 queue an attack bonus for the next eligible activation. On 5–6 fully heal a wounded ally and assign a 1d4 attack bonus to an ally. Skip an empty target list safely. A spent shrine retains protection and control value.

**Resolution order**

1. Elimination ends play immediately after the action and reactions resolve. If neither army survives, draw. Concede requires confirmation and awards the other player victory.
2. At round end, one qualifying holder wins. If both reach 3/3 together, disable control victory for the remainder and announce that elimination and the round limit still apply.
3. At the final checkpoint compare remaining HP as a fraction of starting HP, then surviving unit count, then declare a draw. Use exact fractions. Classic starts at 46 HP and Expanded at 62 HP per side.

**Worked example.** A Warder ends rounds 2 and 3 on P1's shrine. In round 4 the Behemoth pushes it away. Even if the Warder walks straight back, P1 finishes round 4 at 1/3. If the Behemoth only pins it in place and it survives there, P1 reaches 3/3. Show the reason for the difference in the log.

## 7. Interface and first-match teaching

- **Desktop and tablet.** Keep the board central. Put round, active player and both hold counters above it. Use a side panel for selected-unit details and a collapsible log. Keep End Activation in a consistent location away from Concede.
- **Phone.** Fit all nine columns in portrait. Replace the side panel with a bottom sheet and thumb-sized action buttons. Let players enlarge the board and return to Fit. Never require hover, a right click or a drag. Preserve selection and outstanding reactions through rotation.
- **Readability.** Use verdigris and bone for faction art, separate player numbers and outline patterns for ownership, role silhouettes for units, and readable HP and spent markers. Pair every colour cue with a shape or text. Support keyboard navigation, visible focus and reduced motion.
- **Teaching.** On the first setup show “Your shrine is the one further away.” At first selection show “You can change units until you act.” On first occupation explain Hold and Claim separately. At 2/3 warn both players who can win at the next checkpoint. Dismiss tips individually. How to Play remains available mid-match.
- **Recovery.** New Game asks before abandoning an active match. The log records rolls, modifiers, damage, reactions and resets. Allow copying plain text at the end for balance feedback.

## 8. Browser implementation and rule parity

Proposed implementation uses static HTML, CSS and JavaScript modules, an SVG board with accessible HTML controls, and bundled local artwork. Serve the static directory directly on Cloudflare Pages or any static host. After initial asset loading, a full match and rematch must work with networking disabled. Offline first visits are outside scope.

Keep the rules independent of rendering. A command validates against the current phase, resolves one change and emits visible events. Store stable unit IDs, activation resources, shrine holders, pending decisions and seeded dice state. Save a versioned snapshot in session storage after each committed command. Refresh restores the exact outstanding decision. If storage is blocked, keep playing in memory and disclose that refresh will lose the match. No backend, analytics, external fonts or personal details required.

**Reference build** — Godot main at [84167d4a](https://github.com/GadsByte/ruinwrought-godot/tree/84167d4aeec25853b45cb3205f192956358a0236). Use [rules.gd](https://github.com/GadsByte/ruinwrought-godot/blob/84167d4aeec25853b45cb3205f192956358a0236/rules.gd) for sequencing and combat, [factions.gd](https://github.com/GadsByte/ruinwrought-godot/blob/84167d4aeec25853b45cb3205f192956358a0236/factions.gd) for profiles and effects, [map_layout.gd](https://github.com/GadsByte/ruinwrought-godot/blob/84167d4aeec25853b45cb3205f192956358a0236/map_layout.gd) for duel slots and [gdd_test.gd](https://github.com/GadsByte/ruinwrought-godot/blob/84167d4aeec25853b45cb3205f192956358a0236/gdd_test.gd) for regression cases. Compare scripted rolls across engines. Record intentional departures here before changing balance. The demo fixes the victory settings and omits experimental rule switches.

## 9. Build order and release checks

| Milestone | Exit test |
| --- | --- |
| 1 · Classic duel | Both players can deploy six units, alternate activations, finish a match and rematch with no stale state. |
| 2 · Rules parity | Verify all four hazard placements, both damage triggers, Arc versus melee, rescue, evade, resurrection, Claim and all victory paths against scripted rolls. |
| 3 · Expanded | Each side deploys nine unique units. Test both Rangers at distances 1, 3 and 4, movement after firing, both Specialists and crowded deployment swaps. |
| 4 · Browser release | Finish both formats on desktop and touch. Check a 360 px portrait viewport, landscape rotation, keyboard play, disabled storage, refresh during a reaction and disconnected rematches. |

Before release, test simultaneous 3/3, final-round control before HP scoring, equal HP with unequal survivors, exact draws and displacement followed by immediate return. Run a first-play session without coaching. Ask each player which shrine they own, how they could stop an imminent victory and what Expanded adds. If either player cannot answer, revise the board cues before adding more tutorial text.
