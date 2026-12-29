# Azeroth: a World of Warcraft theme for T3 Code

T3 Code as the original World of Warcraft game screen, built from the game's own 1.12 interface
art instead of CSS imitations of it. Every frame, button, bar, icon and quest mark is the real
texture, drawn at its original size and pixel-exact on high-density screens.

https://github.com/user-attachments/assets/d933117c-3136-4495-8fda-d687b8aacccf

![A conversation in the Azeroth theme: Quest Complete as a turn ends, the minimap, the player frame with the agent's frame under it, and a reply with a divider](screenshots/thread.jpg)

| | |
| --- | --- |
| ![A new thread](screenshots/new.jpg) | ![A long reply with a divider and a picture](screenshots/rich.jpg) |
| ![Right panel and terminal](screenshots/panels.jpg) | ![An approval request while the agent works](screenshots/approval.jpg) |
| ![A question from the agent](screenshots/input.jpg) | ![Settings](screenshots/settings.jpg) |
| ![The cast bar while the agent works](screenshots/working.jpg) | ![A milestone the agent celebrates](screenshots/level-up.jpg) |

Close up, at the size a 2x screen shows it:

![The action bar](screenshots/detail-action-bar.png)

| | |
| --- | --- |
| ![The Quest Log sidebar](screenshots/detail-quest-log.png) | ![A reply as quest text, with a code block as a tooltip](screenshots/detail-quest-text.jpg) |

With the thread details panel open, the screen becomes a game HUD: the player frame shows the
machine's load, the experience bar the thread's context window, and the latency meter on the action
bar the connection (see [Live bars](#live-bars-context-machine-load-connection)):

![The player frame, the experience bar as the context window and the latency meter](screenshots/hud.jpg)

Every version is a living zone, with moving light, weather and its own minimap (see
[Living zones](#living-zones)):

![C'Thun, Silverpine Forest, Durotar, Thousand Needles, Undercity and Tirisfal Glades, each with its own light, weather and minimap](screenshots/living-zones.jpg)

## Theming other apps

[design-guide/](design-guide) packages the look for any web app: a plain-CSS kit (`wow.css` with the art and font),
a demo page, the rules that make it read as the game, and a catalogue of all 748 textures with links.

## What each part becomes

| T3 Code | In the theme |
| --- | --- |
| Sidebar | The Quest Log window: the book in the portrait ring, the title bar, the red close button in its socket, the list on one large dark stone picture with the game's scroll bar in its channel (arrows in their sockets, grey when there is nothing to scroll), the footer as a row of joined red panel buttons where the game has Abandon Quest. It is at least 300 px wide and can be dragged wider |
| Threads | Quests, with the game's marks for their state (see below) |
| New thread | Zone text: the question big and gold over the world, fading in, the project under it as the subzone |
| Replies | Quest text on parchment in the tooltip border, headings in the quest title face |
| Your messages | Say bubbles |
| Work log | A spell icon for each step (Arcane Intellect for thinking, the eye for reading, a quill for edits, a spyglass for searches, gears for commands) |
| Code blocks | Game tooltips |
| Approval requests | The game's pop-up with the warning sign and red buttons |
| Composer | The chat edit box over the stone action bar, on the bottom edge of the window as in the game, with the gryphons and the experience bar; the model picker and access mode are the game's drop-downs |
| Context window | The experience bar: purple up to half the window, the rested blue past half |
| Machine load | The player frame at the quest log's corner: free CPU as health, free memory as mana, each with its percentage |
| Agent | The target frame under your own: a portrait for each model, the model as its name and the reasoning effort as its border and level (see [The agent's frame](#the-agents-frame)) |
| Thread details panel | The zone's minimap hangs over it, with quest marks for threads that wait for you (see [Living zones](#living-zones)) |
| Subagents | Raid frames in the thread details panel's Lineage list: a tile per subagent in its model's class colour (Claude a druid, Codex a mage), the run time as health text, a gold rim and swing bar while it works ("Raid · in combat"), Dead when it failed, Offline when stopped, the raid's red cross to stop one |
| Connection | The latency meter on the action bar: green, yellow while reconnecting, red when the connection failed |
| Questions from the agent | The game's pop-up, with the game's check boxes and radio buttons for the answers |
| Right panel | A book window with the game's tabs, its small icons cut into the stone; one that is switched on is lit gold |
| Terminal | The chat frame with chat tabs |
| Menus, tooltips, dialogs | The game's drop-down lists, tooltips and dialog boxes |
| Text you select | The pop-up is a choice between quest rewards, each with its icon and name plate: the quill to cite (or quote code), in the gold of a chat link, and whisper pink for the side chat (or a comment) |
| Mouse pointer | The game's gauntlet, and its gear over everything you can click. The text beam, the resize arrows and the grab hand stay your system's |
| Settings | The options window: check boxes, drop-downs, sliders and panel buttons |

### What changes with a thread's state

| State | In the sidebar | On the screen |
| --- | --- | --- |
| Working | Grey `?` | A cast bar fills above the composer, naming a spell from the game with every cast; the agent's frame glows red, in combat |
| Finished while you watch | Gold `?`, the title in the quest log's green | A star flash; after 20 seconds of work or more, "Quest Complete" as the game's zone text too |
| Pinned | The pin in the purple of an epic item | |
| Needs approval or an answer | Gold `!` | The request, in the game's dialog frame, gets a pulsing gold rim |
| Failed | Skull | The game's low-health red glow pulses at the window edges |

All motion respects the reduced-motion setting.

## Versions

The same interface over 23 backgrounds. Hallowfall is the main theme. The others are World of
Warcraft Classic scenes: Blizzard's press stills from the Classic, Season of Discovery and WoW
Forever launches (3840x2160, scaled to the theme's 3200x1800), ultrawide in-game shots of each zone
by the fan **teebling** (2560x1080, cropped to 16:9 at 1920x1080, so a little softer), and two
throne rooms. Each has its own darkening so the panels stay easy to read.

| | | |
| --- | --- | --- |
| ![Hallowfall](screenshots/versions/hallowfall.jpg) **Azeroth: Hallowfall**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-hallowfall.zip) | ![Thousand Needles](screenshots/versions/thousand-needles.jpg) **Azeroth: Thousand Needles**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-thousand-needles.zip) | ![Westfall](screenshots/versions/westfall.jpg) **Azeroth: Westfall**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-westfall.zip) |
| ![Andorhal](screenshots/versions/andorhal.jpg) **Azeroth: Andorhal**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-andorhal.zip) | ![C'Thun](screenshots/versions/cthun.jpg) **Azeroth: C'Thun**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-cthun.zip) | ![Imperial Chamber](screenshots/versions/imperial-chamber.jpg) **Azeroth: Imperial Chamber**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-imperial-chamber.zip) |
| ![Scarlet Monastery](screenshots/versions/scarlet-monastery.jpg) **Azeroth: Scarlet Monastery**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-scarlet-monastery.zip) | ![Silverpine Forest](screenshots/versions/silverpine-forest.jpg) **Azeroth: Silverpine Forest**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-silverpine-forest.zip) | ![Stormwind](screenshots/versions/stormwind.jpg) **Azeroth: Stormwind**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-stormwind.zip) |
| ![The Barrens](screenshots/versions/the-barrens.jpg) **Azeroth: The Barrens**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-the-barrens.zip) | ![Undercity](screenshots/versions/undercity.jpg) **Azeroth: Undercity**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-undercity.zip) | ![Undercity Throne Room](screenshots/versions/undercity-throne-room.jpg) **Azeroth: Undercity Throne Room**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-undercity-throne-room.zip) |
| ![Ashenvale](screenshots/versions/ashenvale.jpg) **Azeroth: Ashenvale**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-ashenvale.zip) | ![Duskwood](screenshots/versions/duskwood.jpg) **Azeroth: Duskwood**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-duskwood.zip) | ![Hillsbrad Foothills](screenshots/versions/hillsbrad-foothills.jpg) **Azeroth: Hillsbrad Foothills**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-hillsbrad-foothills.zip) |
| ![Ironforge](screenshots/versions/ironforge.jpg) **Azeroth: Ironforge**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-ironforge.zip) | ![Orgrimmar](screenshots/versions/orgrimmar.jpg) **Azeroth: Orgrimmar**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-orgrimmar.zip) | ![Redridge Mountains](screenshots/versions/redridge-mountains.jpg) **Azeroth: Redridge Mountains**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-redridge-mountains.zip) |
| ![Loch Modan](screenshots/versions/loch-modan.jpg) **Azeroth: Loch Modan**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-loch-modan.zip) | ![Tirisfal Glades](screenshots/versions/tirisfal-glades.jpg) **Azeroth: Tirisfal Glades**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-tirisfal-glades.zip) | ![Orgrimmar Sunset](screenshots/versions/orgrimmar-sunset.jpg) **Azeroth: Orgrimmar Sunset**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-orgrimmar-sunset.zip) |
| ![Stranglethorn Vale](screenshots/versions/stranglethorn-vale.jpg) **Azeroth: Stranglethorn Vale**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-stranglethorn-vale.zip) | ![Durotar](screenshots/versions/durotar.jpg) **Azeroth: Durotar**<br>[Download](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-durotar.zip) |  |

Each version is its own pair of files in `theme/`: `wow-azeroth.json` (Hallowfall) and
`wow-azeroth-<name>.json` for the others (`-westfall`, `-the-barrens`, `-orgrimmar-sunset` and so
on), each with the `.webp` of the same name. T3 keeps at most 2 MB of themes per machine, which is
room for 20 of the 23. `docs/wallpaper.md` lists every picture, its source
and its treatment.

## Living zones

In every version the world moves behind the interface, and the zone has its minimap:

| Version | What moves |
| --- | --- |
| **Hallowfall** | Beledar's light turns and breathes, the airship's lamps flicker, gold motes rise |
| **Andorhal** | A sick fog rolls through the ruins, green lamps flicker, spores float |
| **Ashenvale** | Moonlight falls through the canopy in shafts, the gate glows, blue wisps float |
| **The Barrens** | Cloud shadows cross the savanna, the sun comes and goes, dust in the wind |
| **C'Thun** | The eye's glare turns through the dark, spells and torches flicker, void motes rise |
| **Durotar** | The campfire lights the circle, the warlock's lantern flickers, sparks rise |
| **Duskwood** | Fog drifts over the road, the lanterns flicker, moonlight in the trees, fireflies |
| **Hillsbrad Foothills** | Mist in the grass, the road lamps flicker, morning light behind the trees, fireflies |
| **Imperial Chamber** | Torches flicker, the light from above breathes on the seal, dust turns in it |
| **Ironforge** | The two forge fires flicker, smoke drifts over the floor, embers rise |
| **Loch Modan** | The falls shimmer, spray drifts from their foot, evening light over the dam |
| **Orgrimmar** | Braziers flicker, red dust blows through the valley, sparks rise |
| **Orgrimmar Sunset** | The sun breathes, the braziers flicker, dust blows over the ground, sparks rise |
| **Redridge Mountains** | Lakeshire's windows flicker, the lake glitters, autumn leaves fall |
| **Scarlet Monastery** | Candles flicker, moonlight falls from the window, dust hangs in the hall |
| **Silverpine Forest** | A light rain, the green lantern flickers, mist crawls between the trees |
| **Stormwind** | Street lamps flicker, the sun comes and goes over the roofs, leaves fall in the square |
| **Stranglethorn Vale** | The sun turns its shafts over the temple, jungle mist, falling leaves |
| **Thousand Needles** | The sun behind the totem turns its rays, dust hangs in the light |
| **Tirisfal Glades** | Green light falls through the trees, Brill's windows flicker, plague spores float |
| **Undercity** | The slime glows from below and its vapour drifts, the lanterns flicker |
| **Undercity Throne Room** | The shaft of light from the broken roof breathes, torches flicker, dust falls through it |
| **Westfall** | The low sun turns its rays over the fields, chaff and dry leaves blow by |

<img src="screenshots/minimap.png" alt="The minimap with a quest mark for a thread that waits for you" width="230">

The minimap hangs over T3's thread details panel, so it shows while that panel is open
(**Ctrl+Shift+B**, or **Cmd+Shift+B** on a Mac). A gold `!` with the game's ping means a thread
waits for your answer or approval, a gold `?` that one is done. T3's three panel buttons move onto
it: the small red button on the name plate closes the thread details, and the two round ones on the
ring open the terminal and the right panel.

With your system's reduced-motion setting on, the lights stand still and nothing drifts, falls or
rises. Turn it on if T3 feels slow: the moving world is meant for a graphics card. Without one
(a remote desktop or a virtual machine) the whole window is redrawn for every step, and in our test
that took T3 from 60 to about 20 frames a second.

## The agent's frame

![The agent's frame at Low, Medium, High, Extra High and Max effort, and at Max while it works](screenshots/agent-frame.png)

Under the player frame stands the agent you talk to, as the game's target frame. The name is the
model, and each family has its own portrait:

![Nine portraits: Haiku, Sonnet, Opus, Fable, GPT, Gemini Flash, Argon and Carbon, and Grok](screenshots/agent-portraits.png)

| Model | Portrait |
| --- | --- |
| Claude Opus, and any Claude not named here | Night elf |
| Claude Sonnet | Night elf woman |
| Claude Haiku | Night elf woman, as she looks in the game |
| Claude Fable | Chicken |
| Gemini Carbon and Pro | Undead |
| Gemini Argon and Neon | Undead woman |
| Gemini Flash and Hydrogen | Undead, as he looks in the game |
| Grok | Troll |
| GPT, and every other model | Gnome |

The border and the level are its reasoning effort:

| Effort | Border | Level |
| --- | --- | --- |
| Low | Plain | 20 |
| Medium | Studded ring | 40 |
| High | Silver dragon, the game's rare | 60 |
| Extra High | Gold dragon, the game's elite | 60 |
| Max, Ultracode, Ultrathink | Gold dragon, a boss | `??` in red |

It glows red while the agent works. Its two bars are always full; they show no numbers.

It needs room between the quest log and the conversation. Where it would cover the text, in a smaller
window or with the right panel open, it hides.

## Install

Needs T3 Code 0.1.11 or later (the theme is up to 99,900 characters of CSS; older versions stop
at 50,000). The player frame needs a 0.1.14 nightly (see below).

**1. Download a version** (a zip of 1 to 2 MB, always the newest):

[Hallowfall](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-hallowfall.zip) ·
[Andorhal](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-andorhal.zip) ·
[Ashenvale](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-ashenvale.zip) ·
[C'Thun](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-cthun.zip) ·
[Durotar](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-durotar.zip) ·
[Duskwood](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-duskwood.zip) ·
[Hillsbrad Foothills](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-hillsbrad-foothills.zip) ·
[Imperial Chamber](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-imperial-chamber.zip) ·
[Ironforge](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-ironforge.zip) ·
[Loch Modan](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-loch-modan.zip) ·
[Orgrimmar](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-orgrimmar.zip) ·
[Orgrimmar Sunset](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-orgrimmar-sunset.zip) ·
[Redridge Mountains](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-redridge-mountains.zip) ·
[Scarlet Monastery](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-scarlet-monastery.zip) ·
[Silverpine Forest](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-silverpine-forest.zip) ·
[Stormwind](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-stormwind.zip) ·
[Stranglethorn Vale](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-stranglethorn-vale.zip) ·
[The Barrens](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-the-barrens.zip) ·
[Thousand Needles](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-thousand-needles.zip) ·
[Tirisfal Glades](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-tirisfal-glades.zip) ·
[Undercity](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-undercity.zip) ·
[Undercity Throne Room](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-undercity-throne-room.zip) ·
[Westfall](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-westfall.zip)

Or [all 23 in one zip](https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-all.zip) (23 MB). T3 has room for 20 of them, so copy only the ones you want.

**2. Unpack it into T3's themes folder**, on the computer T3 Code runs on. The two files go straight into the
folder, not into a folder of their own. Make the folder if it is not there.

| | Themes folder | How to get there |
| --- | --- | --- |
| Mac | `~/.t3/userdata/themes` | Finder, **Go**, **Go to Folder**, paste the path |
| Windows | `%USERPROFILE%\.t3\userdata\themes` | Paste the path in File Explorer's address bar |
| Linux | `~/.t3/userdata/themes` | |

**3. Pick it in T3** under Settings, Appearance (**Azeroth: Hallowfall** is the main one).

To update, download it again and replace the two files.

Steps 1 and 2 as one command on a Mac or Linux (for another version, change `hallowfall`):

```sh
curl -fL https://github.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/releases/latest/download/azeroth-hallowfall.zip -o /tmp/azeroth.zip && unzip -o /tmp/azeroth.zip -d ~/.t3/userdata/themes
```

If you have a copy of this repository, the same files are in `theme/`.

## Live bars: context, machine load, connection

Three parts of the HUD show live numbers from T3. The theme can only read what T3 draws on screen, so
the first two read T3's own meters in the thread details panel; the third reads T3's connection notice.

| Bar | Shows | Needs |
| --- | --- | --- |
| Experience bar | How much of the thread's context window is used | Thread details panel open, **Context window** ticked (T3 0.1.13 and later) |
| Player frame | Free CPU as health, free memory as mana, and a debuff for each of T3's warnings about the machine | Thread details panel open, **Machine load** ticked (0.1.14 nightlies) |
| Latency meter | The connection to the machine running T3 | Nothing; always on |

### Turn them on

The experience bar and the player frame need T3's thread details panel open, with every value shown
in it:

1. Open the thread details panel: press **Ctrl+Shift+B** (**Cmd+Shift+B** on a Mac), or click the
   first of the three buttons at the top right of a thread (**Toggle thread details panel**).
2. Right-click an empty spot in the panel, such as the heading **Workspace** (not the minimap). A menu
   **Show in thread details** opens.
3. Tick every value in the menu, at least **Context window**, **Machine load** and **Environment and
   worktree** (the player frame's name; newer nightlies call it **Environment**).

<img src="screenshots/xp-guide-menu.png" alt="The Show in thread details menu with every value ticked" width="240">

Keep the panel open: the bars follow T3's meters only while T3 draws them there. T3 remembers what
you ticked, so this is a one-time step per computer. With the panel closed, the experience bar is the
plain decoration it always was and the player frame is hidden.

### The experience bar as the context window

The experience bar above the action bar can show how much of the thread's context window is used.
Up to half the window fills it with the game's purple experience; past half, the rested blue fills
over the purple from the left, so a full window is a full blue bar (with a 1M window: purple up to
500k, blue up to 1M). Hover the bar to see T3's own count ("Context: 5% used, 52,707 of 1,000,000
tokens"; the tooltip opens beside the details panel).

![The experience bar at 5%, 30%, 80% of the window, and with the meter off](screenshots/xp-bar.png)

It reads T3's own context meter (**Context window**, see [Turn them on](#turn-them-on); T3 0.1.13 and
later). While the meter is shown, its row in the panel keeps its label and "53k / 1m" with a gap where
the small meter was, and the panel loses its blurred background (the meter has to leave the panel to
sit on the bar).

### The player frame as the machine load

<img src="screenshots/player-frame.png" alt="The player frame: free CPU as health, free memory as mana" width="320">

The 1.12 player frame sits at the quest log's top right corner, as in the game, and shows how busy the
machine running T3 is:

- **Health (green)** is the CPU left free, with the free share written on the bar ("35%").
- **Mana (blue)** is the memory left free, also as a percentage.

Both drain from the right as the machine fills up, like the game's bars. The name is the machine's own: the environment name
T3 shows under **Workspace** in the panel (a long name ends in "…"); it moves into the frame, so the
Workspace row keeps only its icons. The portrait (a Hearthstone) and level 60 are fixed.

It reads T3's **Machine load** in the thread details panel (see [Turn them on](#turn-them-on)), which
so far only the 0.1.14 nightlies have, and the name from **Environment and worktree**.

![The player frame with four debuffs beside it: CPU busy, Low memory, Low disk space and Slow disk](screenshots/debuffs.png)

When T3 warns that the machine is under pressure, the frame gets a debuff, as in the game: gold text
when it starts, red with a glow when it is serious. Point at one for T3's own explanation.

| Debuff | T3 says |
| --- | --- |
| CPU busy | Some tasks are waiting for a free CPU |
| Low memory | Agents keep waiting while the system frees up memory |
| Low disk space | The disk is running full; agents fail once it is |
| Slow disk | Some tasks are waiting for disk reads or writes |

They stand beside the frame, or under it when the window is too narrow for that.

In a narrow window T3 shows thread details as a floating card instead of a side panel; there the
frame and the experience bar stay T3's own small meters inside the card.

### The latency meter as the connection

![The latency meter: connected, reconnecting, failed](screenshots/latency.png)

The game's latency meter stands in its own pocket on the action bar, between the drop-downs and the
bag slots. In the game it shows the lag to the server; here it shows T3's connection to the machine
that runs your agents:

| Colour | When |
| --- | --- |
| Green | Connected |
| Yellow | T3 says the machine is reconnecting or offline |
| Red | T3 says the connection failed |

It reads the notice T3 puts above the composer when it loses the machine (the one with the crossed-out
wifi icon), so it needs no setting. T3 uses the same warning notice for "reconnecting" and "offline",
so both show yellow.

## Milestone effects an agent can play

Besides Quest Complete at the end of a longer turn, the theme has three big effects an agent plays on
purpose, for a milestone. The agent ends its last reply with a fenced code block whose language names
the effect and whose one line names the milestone:

````
```fx-levelup
Tests all green
```
````

| Language | Effect |
| --- | --- |
| `fx-levelup` | gold flash, the burst turning behind, a pillar of light, **Level Up!** over the level-up bars |
| `fx-bosskill` | the window flashes red and shakes, the boss banner's skull on red lightning, **Victory!** |
| `fx-legendary` | orange flash, the legendary star glow, **Legendary!** and the dragon toast with the milestone as the item |

The block itself is not shown; the effect runs for 6 seconds over the window when the turn ends. It
plays once: not when the thread is opened later, and not again on later turns. It must be in the last
reply, at most 2 seconds before the turn ends (an agent that keeps working after writing it gets none).
Other themes show the block as a small code block.

## Recommended agent instruction

This theme styles horizontal rules (`---`) as section dividers in chat. For the best
result, add this to your global agent instructions (e.g. AGENTS.md or CLAUDE.md):

> Put a line with just `---` between sections of longer replies.
> Always put a `---` line right before anything that needs the user's attention or
> action — a question, a decision, an approval, or something only they can do.

This keeps long replies easy to scan and makes the parts that need you stand out.

## Fonts

The game uses Friz Quadrata for its interface and Morpheus for quest titles. Both are used when
they are installed. Neither can be shipped here, so the theme embeds a small subset of Artifika
(SIL Open Font License, see `assets/fonts/README.md`) as its interface face and falls back to
Cinzel, Optima, Palatino and Georgia.

## How it works

A T3 theme is one JSON file with up to 100,000 characters of CSS, plus one picture file. CSS in
a theme cannot load other files. The picture file here is therefore a sprite atlas: the world
behind the interface at the top, and every large piece of interface art below it. T3 exposes
that picture to CSS as a variable, so any element can show a piece of it. Small repeating pieces
travel inside the CSS as data. `PLAN.md` explains the technique, `docs/techniques.md` has the
recipes, and `docs/build.md` describes the build.

```sh
cd tools && npm install && cd ..
node tools/build.mjs          # writes theme/wow-azeroth.json and theme/wow-azeroth.webp
```

`tools/demo.mjs` runs a private copy of T3 with made-up data and takes the screenshots
(`docs/harness.md`). The cutting scripts (`tools/cut-vanilla-*.py`) rebuild `assets/sprites/v*`
from a 1.12 `Interface` folder placed at `assets/raw/vanilla`; that folder is not in this
repository.

## Art

This is a non-commercial fan project. World of Warcraft and all of its art are © Blizzard
Entertainment. This project is not affiliated with or endorsed by Blizzard. The trailer's music
is "Elwynn Forest" by Jason Hayes, from Blizzard's own free samples of 2002, also © Blizzard
Entertainment.

- The interface art is the original 1.12 interface, cut with the texture coordinates from the
  game's own layout files and drawn as it is: not upscaled, not repainted. One piece is
  recoloured: the parchment behind replies is the 1.12 parchment tile, tinted to the tan of the
  quest log so that long text stays easy to read.
- The dark stone behind the quest list is not game art. The game's list pane is 304 × 98 pixels,
  far too small for a sidebar, and tiling it shows a grid. An image model (Seedream 4.7) was given
  that pane and painted one large texture in its style; `tools/make-questlog-stone.mjs` makes it
  greyscale, evens it out and darkens it to the pane's own levels.
- One piece is not from 1.12: the painting behind the interface is Blizzard's concept art of
  Hallowfall; the 1.12 files hold no picture large enough for a full screen (the largest scene is
  512 × 284 pixels). The other versions use Blizzard's press stills (WoW Classic, Season of Discovery and
  WoW Forever launch kits), the free ultrawide zone wallpapers by teebling
  ([Warcraft Tavern](https://www.warcrafttavern.com/community/art-resources/ultrawide-wallpapers-each-zone-and-city/),
  [barrens.chat](https://barrens.chat/viewtopic.php?t=1146)), the Lordaeron throne room from
  warcraft.wiki.gg, and an Undercity throne room from Wallhaven whose origin is unknown.
- Six minimaps are the game's own minimap terrain, the ground seen from above: Stormwind, Westfall,
  Duskwood, Redridge Mountains, Stranglethorn Vale and Ahn'Qiraj (for C'Thun). The others are cut from
  the 1.12 zone maps, with the explored areas put in place by the positions in
  [pfUI](https://github.com/shagu/pfUI) (MIT). Hallowfall is not in 1.12 and the Imperial Chamber has
  no map there, so those two are pieces of their paintings. The agent's portraits are the 1.12 character
  screen's race pictures. `tools/make-hud-art.sh` puts each together with its frame.
- T3 Code's own small icons are kept and coloured gold.
