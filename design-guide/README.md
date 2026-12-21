# Azeroth design guide

How to make any web app look like the World of Warcraft 1.12 game screen, with the game's own interface art. Written
for agents (and people) who theme an app other than T3 Code. The T3 Code theme in this repository is the full worked
example; this folder is the part you can lift into another app.

![The kit's demo page: the Quest Log window with its scroll bar, a list window, an options window with tabs and controls, parchment, a tooltip, a dialog, a chat bubble, the cast bar, unit bars, action slots and notification gems](demo.jpg)

## What is here

| | |
| --- | --- |
| [kit/wow.css](kit/wow.css) | The stylesheet: tokens, frames, buttons, inputs, drop-downs, check boxes, tabs, lists, bars, slots, marks, scroll bars, effects. Plain CSS, no build step, no framework |
| [kit/demo.html](kit/demo.html) | Every component on one page (the picture above). Open it from a clone to see the kit work |
| [kit/img/](kit/img) | The pictures wow.css uses, a few common extras (gryphons, the action-bar pocket, the portrait ring, the cast-bar spark), and all 72 icons in [kit/img/icons/](kit/img/icons). 0.6 MB |
| [kit/fonts/](kit/fonts) | The interface face (Artifika subset, SIL Open Font License), with its licence note |
| [ASSETS.md](ASSETS.md) | The whole texture library, 748 pictures: name, size, kind, slice and what each is, linked |
| [assets.json](assets.json) | The same list for scripts: `id`, `file`, `url` (raw GitHub link), `w`, `h`, `kind`, `slice`, `game` (the game file it came from), `notes` |
| [../assets/sprites/](../assets/sprites) | The library itself, in families: `vcontrols`, `vframes`, `vhud`, `vquest`, `vicons`, `vfx`, `fx` |
| [../assets/wallpaper/](../assets/wallpaper) | Backgrounds: Hallowfall, Eversong, the Imperial Chamber, and 20 Classic zones in [vanilla/](../assets/wallpaper/vanilla). Sources and credits in [../docs/wallpaper.md](../docs/wallpaper.md) |
| [../docs/wow-ui-reference.md](../docs/wow-ui-reference.md) | The game's real colours, fonts, sizes and visual rules, from its interface code and measured screenshots. Calibrate from it, not from memory |
| [../docs/techniques.md](../docs/techniques.md) | CSS techniques that work with this art (nine-slices, tiles, three-slices, pixel-exact scaling) |
| [../src/css/](../src/css) | The T3 Code theme's CSS: how each part of a real app became a game part. Its `%macro()` calls are explained in [../docs/build.md](../docs/build.md) |
| [../screenshots/](../screenshots) | The T3 Code theme in use |

Online, any file is at `https://raw.githubusercontent.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/main/<path>`.
To take only the guide and the art (about 65 MB, without the 700 MB of raw game files, which are not in Git anyway):

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft.git wow
cd wow && git sparse-checkout set design-guide assets/sprites assets/wallpaper assets/fonts assets/manifest docs
```

## Start

1. Copy `kit/` into the app (keep `wow.css`, `img/` and `fonts/` side by side, or rewrite the `url()`s).
2. Load `wow.css` and put `class="wow wow-world"` on `<body>`; set `--wow-wallpaper:url(…)` to a picture from `assets/wallpaper`.
3. Rebuild the app's parts from the components below. Map each part of the app to the game part it resembles (see [Map the app to the game](#map-the-app-to-the-game)), then style it with that part's art.
4. Compare with [demo.jpg](demo.jpg), the [T3 screenshots](../screenshots) and the rules below before calling it done.

```html
<link rel="stylesheet" href="kit/wow.css">
<body class="wow wow-world" style="--wow-wallpaper:url(wallpaper/stormwind-2560.jpg)">
  <section class="wow-window">
    <header class="wow-window-title">Orders</header>
    <button class="wow-close" aria-label="Close"></button>
    <ul class="wow-list">
      <li class="wow-list-header">Today</li>
      <li class="wow-list-item is-selected"><span class="wow-mark-available"></span> Order 1042</li>
      <li class="wow-list-detail">Waiting for stock: 3/5</li>
    </ul>
    <button class="wow-btn">Accept</button>
  </section>
</body>
```

With React, Vue or a component library: add the classes to its elements, or copy a rule's declarations into the
library's own styling (CSS modules, Tailwind `@apply`, styled-components). The art is the point; the class names are not.

## The rules that make it look like the game

Break these and it looks like a fantasy-flavoured web page instead of the game. The full list of 25, with sources, is
section 14 of [wow-ui-reference.md](../docs/wow-ui-reference.md#14-what-makes-it-look-like-wow).

1. **Use the art, never an imitation.** Frames, buttons, bars and marks are the game's textures, not CSS borders, gradients or rounded boxes. If a part has no art, find the nearest game part in [ASSETS.md](ASSETS.md) before drawing anything.
2. **Native size, whole-number scale.** Draw each texture at its own pixel size (or exactly 2x). Never scale art by 1.3 or stretch a corner. On 2x screens use `image-rendering: pixelated` (wow.css does).
3. **Gold for names and controls, white for content.** Titles, labels, tabs and button text `#ffd100`; body text and values white. Gold text turns white on hover or when selected; it never gets brighter gold.
4. **A hard shadow on every text over a dark surface:** `1px 1px 0 #000`, no blur. No shadow on parchment.
5. **No rounded corners, no soft shadows, no flat colour fills** for surfaces. Dark surfaces are stone, marble or near-black with texture, usually a little see-through so the world shows behind.
6. **Hover adds light.** Lay the `…-alpha` twin of a glow over the base art; never swap the base colour.
7. **Selection is a soft gold band** that fades at both ends, not a filled rectangle.
8. **Buttons are dark blood red with gold text**, 22 px high, width = text + 40. Pressed is darker, disabled grey with grey text.
9. **Small, centred window titles** on the title plate; the red close button in the top right corner.
10. **Three type faces, three jobs:** Friz Quadrata (here: Azeroth) for the interface, Morpheus for quest titles and big zone text, Arial Narrow for chat, edit boxes and numbers.
11. **Parchment is for reading:** long text, details, documents. Brown ink `#2e1f0f`, black titles.
12. **Motion is short and respects reduced motion:** fades, a star burst, a pulse. wow.css switches all of it off under `prefers-reduced-motion`.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--wow-gold` | `#ffd100` | Titles, labels, button and tab text, names |
| `--wow-white` | `#ffffff` | Content, values, hovered or selected gold text |
| `--wow-grey` | `#b3b3b3` | Quiet text, list headers |
| `--wow-disabled` | `#808080` | Disabled text, placeholders |
| `--wow-objective` | `#cccccc` | Details under a list row |
| `--wow-ink` / `--wow-ink-title` | `#2e1f0f` / `#000000` | Text and titles on parchment |
| `--wow-red`, `--wow-orange`, `--wow-green` | `#ff2020`, `#ff8040`, `#19ff19` | Error, warning, success text |
| `--wow-link` | `#66bbff` | Links |
| `--wow-tooltip` | `#11141d` | Tooltip navy, for anything drawn without the frame art |
| `--wow-button` | `#620201` | The red button's colour, same |
| `--wow-selection` | `#6d5c0f` | Text selection |
| `--wow-poor` … `--wow-legendary` | `#9d9d9d` `#ffffff` `#1eff00` `#0070dd` `#a335ee` `#ff8000` | Item quality: use for tiers, levels, priorities |
| `--wow-font` | Friz, Azeroth, Optima, Palatino, Georgia, serif | Everything |
| `--wow-font-title` | Morpheus, Cinzel, Trajan Pro, then the above | Quest titles, big screen titles |
| `--wow-font-chat` | Arial Narrow, Liberation Sans Narrow, Arial | Chat, edit boxes, numbers |
| `--wow-shadow` | `1px 1px 0 #000` | Text on dark |

Sizes: 10 px small text and tabs, 12 px default, 13 px parchment body, 14 px chat and headers, 16 px big buttons,
18 px quest titles, 32 px zone text. Class colours, chat colours, quest difficulty and more are in
[wow-ui-reference.md section 3](../docs/wow-ui-reference.md#3-colours-from-the-game-data).

## Components

| Class | Game part | Notes |
| --- | --- | --- |
| `wow` | | Root: font, colours, shadows, no rounding, pixel-exact art at 2x |
| `wow-world` | The world behind the interface | `--wow-wallpaper:url(…)`; darkened with a vignette so panels read |
| `wow-window` + `wow-window-title` + `wow-close` | A window: dialog frame, title plate, close button | Leave 28 px above it for the plate |
| `wow-questlog` + `wow-questlog-title`, `wow-questlog-close`, `wow-questlog-tools`, `wow-questlog-list`, `wow-questlog-footer` | The Quest Log window: the book in the portrait ring, title bar, close button in its socket, a stone strip for search and tools, the list on dark stone with the scroll bar in the frame's channel, a bar of joined red buttons | A side bar or any list window. At least 300 x 240; it stretches both ways. `--wow-portrait:url(…)` puts another 64 x 64 picture in the ring. Markup is in the comment above its rules in wow.css and in the demo |
| `wow-dialog`, `wow-dialog-gold` | Grey and gold dialog boxes | Pop-ups, confirmations, small panels. Add `img/dialog-alert.png` for a warning |
| `wow-tooltip` | Game tooltip | Also menus, drop-down lists, cards, code blocks. First line larger; colour it by quality |
| `wow-bubble` | Chat bubble | A person's message |
| `wow-stone`, `wow-dark`, `wow-marble` | Stone, dark stone, marble | Large surfaces: side bars, headers, empty areas |
| `wow-parchment` | Quest text parchment | Reading: details, documents, long replies |
| `wow-inset` | The sunken panel inside a window | Groups content one step darker |
| `wow-btn`, `wow-btn-big` | Red panel button (22 px), game-menu button (36 px) | Hover, pressed and disabled states built in |
| `wow-input`, `textarea.wow-input` | Edit box | Chat font |
| `wow-select` (wraps a `<select>`) | Drop-down | The wrapper draws the arrow button |
| `wow-check`, `wow-radio` | Check box, radio button | Put on real `<input>`s; a `<label>` around them lines them up |
| `wow-slider` | Options slider | On `<input type="range">` |
| `wow-tabs` + `wow-tab` | Top tabs | `aria-selected="true"` marks the open tab |
| `wow-list`, `wow-list-header`, `wow-list-item`, `wow-list-detail` | Quest log list | Grey headers with `wow-plus`/`wow-minus`, gold rows, grey "- " details; `aria-selected` or `is-selected` for the gold band |
| `wow-divider`, `wow-break` | Metal divider, parchment ornament | |
| `wow-bar` + `-health`, `-mana`, `-rested`, `-cast` | Status bars (experience purple by default) | `style="--value:72%"`; text inside is centred |
| `wow-castbar` | The cast bar | `--value`; a spell or task name inside |
| `wow-slot` + `wow-key`, `wow-count` | Action button | Icon as its background; key top right, count bottom right |
| `wow-icon` | A 64x64 icon at 36 px | `<img class="wow-icon" src="kit/img/icons/gear.png">` |
| `wow-mark-available`, `wow-mark-complete`, `wow-mark-active`, `wow-mark-failed` | Gold `!`, gold `?`, grey `?`, skull | Needs attention, done, in progress, failed |
| `wow-gem` + `-red`, `-green`, `-blue` | Minimap object marks | Notification dots (gold default) |
| `wow-coin-gold`, `-silver`, `-copper` | Coins | Money, credits, costs |
| `wow-zone-text`, `wow-subzone` | Zone text | Big screen titles; add `wow-fade-in` |
| `wow-q-poor` … `wow-q-legendary`, `wow-error`, `wow-warning`, `wow-success`, `wow-muted` | Text colours | |
| `wow-low-health` | The low-health red glow at the screen edges | Something failed |
| `wow-starburst`, `wow-fade-in` | Star flash, fade | Something finished |
| (scroll bars) + `wow-scroll` | The game's 16 px scroll bar: arrow buttons, the knob, no track | Automatic inside `.wow` in Chromium and Safari; with nothing to scroll both arrows are grey. Add `wow-scroll` to a scroller and it behaves as the game's along the scroll: the up arrow greys at the top, the down arrow at the bottom, the knob travels the whole channel |

## Map the app to the game

Decide this first: it is what makes a themed app read as the game rather than as a dark page with gold text. From the
T3 Code theme (see the [README](../README.md#what-each-part-becomes) for the whole table):

| App part | Game part | Art to start from |
| --- | --- | --- |
| Navigation side bar, list of items | The Quest Log window: book in the portrait ring, stone list | `vframes/questlog*`, `made/questlog-stone`, `vframes/dark-tile` |
| A list row and its state | A quest with its mark: `!` needs you, gold `?` done, grey `?` working, skull failed | `vquest/quest-available`, `vquest/quest-active`, `vhud/skull` |
| Detail view, document, long text | Quest text on parchment | `vframes/parchment-tile`, `vframes/questlog-parchment`, `vcontrols/horizontal-break` |
| Modal, confirmation, error dialog | The game's pop-up (StaticPopup) | `vframes/dialog`, `vquest/dialog-alert`, `vcontrols/dialog-button-*` |
| Menu, tooltip, card, code block | Game tooltip | `vframes/tooltip` |
| Settings | The options window: check boxes, drop-downs, sliders, tabs | `vframes/options*`, `vcontrols/*` |
| Chat, comments, messages | Chat bubbles; the chat frame with tabs | `vframes/chat-bubble`, `vframes/chat-frame`, `vcontrols/chat-tab` |
| Main input or toolbar | The chat edit box over the action bar, gryphons at the ends | `vcontrols/chat-input`, `vhud/actionbar-*`, `vhud/gryphon-*` |
| Progress, quota, usage | The experience bar (purple, rested blue past a threshold) | `vhud/xpbar-*` |
| Something running | The cast bar, named after a spell | `vhud/castbar-*` |
| Two key numbers (CPU/memory, budget/time) | The player frame: health and mana | `vhud/player-frame`, `vhud/statusbar-health`, `vhud/statusbar-mana` |
| Team, people, workers | Party or raid frames, coloured by class | `vhud/party-frame`; class colours in the reference |
| Connection or latency | The action bar's latency meter: green, yellow, red | `vhud/actionbar-perf`, `vhud/performance-bar` |
| Notification dot, badge | Minimap object mark | `vquest/object-*` |
| Done, success | "Quest Complete" as zone text, a star flash | `vfx/starburst`, `fx/levelup-*` |
| Failure | The low-health glow pulsing at the edges | `vfx/low-health` |
| Achievement, milestone | Achievement alert, level-up banner, toast | `fx/achievement-*`, `fx/levelup-*`, `fx/toast-*` |
| Tags, priorities, tiers | Item quality colours | the quality tokens |
| Icons for actions and kinds | Spell and item icons | `vicons/*` (gears for commands, quill for edits, spyglass for search, eye for viewing, scroll for documents) |

## Using art beyond the kit

Find the piece in [ASSETS.md](ASSETS.md) (or the contact sheets, if you have a local build) and read its row:

- **sprite**: a fixed picture. `background: url(…) no-repeat` at its size, or an `<img>`.
- **nineslice** (`slice` top/right/bottom/left): a resizable frame. `border: <slice>px solid transparent; border-image: url(…) <t> <r> <b> <l> fill / <t>px <r>px <b>px <l>px repeat;`. The `…-filled` versions have the background already under the rim, so use `fill`. Use `repeat` for textured edges and `stretch` only where the notes say an edge is flat; never `round` (it resamples the pixels).
- **threeslice**: the same with only left and right caps: `border-width: 0 <r>px 0 <l>px; border-image: url(…) 0 <r> 0 <l> fill / 0 <r>px 0 <l>px stretch;` at the art's height.
- **tile** and **surface**: `background: url(…) 0 0 / <w>px <h>px repeat`.
- **strip**: animation frames side by side; step through them with `steps()`.
- **…-alpha**: the normal-blend twin of an additive glow. Layer it over the base art on hover or when lit.

A frame's notes say where content sits (insets), which edges stretch and how the game anchors it. Read them; they
come from the game's interface code. [docs/techniques.md](../docs/techniques.md) has the tested recipes, including
a nine-slice from part of a larger picture and keeping art pixel-exact.

## Fonts

The game's interface face, Friz Quadrata, is a commercial font: wow.css uses it when the machine has it installed and
otherwise falls back to **Azeroth**, the embedded subset of Artifika (SIL Open Font License, credits in
[kit/fonts/README.md](kit/fonts/README.md)). It covers basic Latin plus `æøåÆØÅäöüÄÖÜéèáíóú’“”–—…•·`; other letters fall back
to Georgia. Artifika has one weight: bold is drawn with a thin outline (`-webkit-text-stroke:.3px`), which reads calmer
than the browser's synthesised bold. Morpheus (quest titles) falls back to Cinzel or Trajan if installed, else the interface face.

## Wallpapers

Darken any wallpaper so panels stay readable (wow.css's `wow-world` does: 60% black plus a vignette). Hallowfall
(`assets/wallpaper/khazalgar-hallowfall-concept-2560.jpg`) is the T3 theme's main one; the Classic zones in
`assets/wallpaper/vanilla/` are Blizzard press stills and fan shots by **teebling**: keep the credit with them. Sources
for each are in [docs/wallpaper.md](../docs/wallpaper.md).

## Before you call it done

- [ ] Every frame, button, bar and mark is game art; no CSS rounded boxes or gradients posing as frames.
- [ ] Art is at its native size or exactly 2x; nothing blurred or squashed. Check on a 2x screen.
- [ ] Gold only on names and controls; content white; hover turns gold to white.
- [ ] Every text on a dark surface has the hard shadow; none on parchment.
- [ ] Hover adds light, selection is the soft gold band.
- [ ] Focus is visible (wow.css: 1 px gold outline) and contrast still holds on the darkest wallpaper.
- [ ] Motion respects reduced motion.
- [ ] Compared side by side with the demo and the T3 screenshots.

## About the art

The textures, icons and wallpapers are Blizzard Entertainment's (World of Warcraft), apart from the Classic zone shots by
teebling and the Artifika font. They are here for a personal fan theme. Use them for internal, non-commercial tools only,
never in anything customers or the public see, and keep this note with any copy.

Rebuild the kit and the catalogue after changing the library or the kit's picture list: `node tools/make-design-guide.mjs`.
