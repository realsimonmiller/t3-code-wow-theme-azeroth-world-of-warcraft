#!/usr/bin/env bash
# Bakes the parts of the HUD that are several game textures in one: assets/sprites/vzone/*.png and
# assets/manifest/vzone.json. Needs ImageMagick 7, the 1.12 Interface folder in assets/raw/vanilla and a second
# package with the minimap terrain and the mouse pointers in assets/raw/complete (neither is in this repository; the baked
# sprites are). Run from anywhere: tools/make-hud-art.sh
#
#   map-<version>.png  a minimap at 2x: the zone cut round out of the game's own zone map or minimap terrain, the ring, the arrow
#   agent.png          the agent's frame as a strip of 232x100 cells, one every 234 px: nine portraits, each with the bars, then
#                      the four borders (vhud/target-frame*) that lie over them; the studded one moved to where the others have it
#   mmbtn.png mini.png the round minimap button on its dark disc, and the name plate's minimise button
#   point.png gear.png the mouse pointers: the gauntlet, and the gear for what can be clicked
#   debuff-*.png      a spell icon in the red debuff border, for each of T3's machine warnings
#   fog.png            white fog with clear gaps, for the living zones
#   rail.png           the quest log's right side rail as one strip: its top socket, then the rail four times
set -euo pipefail
cd "$(dirname "$0")/.."
B=assets/raw/vanilla/png/Interface W=$B/WorldMap L=assets/raw/complete/wow-ui/extra/minimap-tiles C=assets/raw/complete/wow-ui/png/Interface/Cursor H=assets/sprites/vhud Z=assets/sprites/vzone
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; mkdir -p "$Z"

# a zone map is twelve 256 px tiles, 1002x668 of them used, and each explored area an overlay on it (tools/zone-overlays.txt)
tile() { find "$W/$1" -iname "$2.png" | head -1; }
zone() {
  local f=() a=() i n w h x y c r k
  for i in $(seq 1 12); do f+=("$(tile "$1" "$1$i")"); done
  magick montage "${f[@]}" -tile 4x3 -geometry 256x256+0+0 -background none "$T/m.png"; magick "$T/m.png" -crop 1002x668+0+0 +repage "$T/map-$1.png"
  while read -r _ n w h x y; do
    c=$(((w + 255) / 256)) r=$(((h + 255) / 256)); a+=("(" -size "${w}x$h" xc:none)
    for k in $(seq 1 $((c * r))); do a+=("$(tile "$1" "$n$k")" -geometry "+$(((k - 1) % c * 256))+$(((k - 1) / c * 256))" -composite); done
    a+=(")" -geometry "+$x+$y" -composite)
  done < <(grep "^$1 " tools/zone-overlays.txt)
  [ ${#a[@]} = 0 ] || magick "$T/map-$1.png" -background none "${a[@]}" "$T/map-$1.png"
}
# a round map: its picture, what of it (width, centre x y), and its brightness, saturation and hue
round() {
  magick "$2" -crop "$3x$3+$(($4 - $3 / 2))+$(($5 - $3 / 2))" +repage -alpha set -resize '280x280!' -modulate "$6" ${7:-} \( -size 280x280 radial-gradient:'#0000'-'#000b' -level 45%,100% \) -compose over -composite \
    \( -size 280x280 xc:none -fill white -draw 'circle 140,140 140,1' \) -compose DstIn -composite "png32:$T/r.png"
  magick -size 384x384 xc:none "$T/r.png" -geometry +68+7 -compose over -composite \( "$H/minimap-border.png" -scale 200% \) -geometry +0+0 -composite \
    \( "$T/arrow.png" -scale 200% \) -geometry +194+128 -composite "png32:$Z/map-$1.png"
}
magick "$H/minimap-arrow.png" -trim +repage "$T/arrow.png"
while read -r name map size x y mod; do
  [ -f "$T/map-$map.png" ] || zone "$map"
  round "$name" "$T/map-$map.png" "$size" "$x" "$y" "$mod"
done <<'EOF'
andorhal WesternPlaguelands 220 402 470 100,100,100
ashenvale Ashenvale 210 373 335 96,110,100
durotar Durotar 210 545 290 92,95,100
hillsbrad-foothills Hilsbrad 220 400 310 95,105,100
ironforge Ironforge 230 490 330 100,100,100
loch-modan LochModan 210 476 110 98,105,100
orgrimmar Ogrimmar 250 470 370 96,90,100
orgrimmar-sunset Ogrimmar 230 500 390 100,100,100
scarlet-monastery Tirisfal 200 847 224 92,95,96
silverpine-forest Silverpine 210 449 262 92,95,104
the-barrens Barrens 210 525 211 92,92,100
thousand-needles Thousandneedles 210 462 359 98,100,97
tirisfal-glades Tirisfal 210 590 368 90,95,104
undercity Undercity 380 660 315 100,110,100
undercity-throne-room Undercity 220 667 112 100,95,100
EOF
# six places from the game's own minimap, terrain seen from above (256 px tiles named by column_row): map, its first column and
# row and how many of each, then as above
while read -r name map c r nc nr size x y mod; do
  a=(); for j in $(seq 0 $((nr - 1))); do for i in $(seq 0 $((nc - 1))); do a+=("$L/$map/map$((c + i))_$((r + j)).png"); done; done
  magick montage "${a[@]}" -tile "${nc}x" -geometry 256x256+0+0 "$T/l.png"; round "$name" "$T/l.png" "$size" "$x" "$y" "$mod"
done <<'EOF'
cthun Kalimdor 27 46 3 2 260 335 381 108,120,100
duskwood Azeroth 33 51 3 2 260 321 181 120,100,106
redridge-mountains Azeroth 35 48 2 3 270 314 366 100,100,100
stormwind Azeroth 29 47 3 3 280 440 335 100,100,100
stranglethorn-vale Azeroth 30 56 3 2 270 384 192 100,105,100
westfall Azeroth 29 51 3 2 260 282 171 100,100,100
EOF
# two places without a 1.12 map: a cut of the painting behind the interface
magick assets/raw/wallpapers/originals/khazalgar-hallowfall-concept.jpg -resize '3200x1800^' -gravity center -extent 3200x1800 "$T/p1.png"
round hallowfall "$T/p1.png" 640 840 700 78,125,100 "-sigmoidal-contrast 4,45%"
round imperial-chamber assets/wallpaper/imperial-chamber-1920.jpg 480 966 770 105,120,100

magick -size 64x64 xc:none -fill '#15110b' -draw 'circle 19,18.5 19,6' "$H/minimap-tracking-border.png" -compose over -composite -crop 40x40+0+0 +repage "png32:$Z/mmbtn.png"
magick "$B/Minimap/UI-Minimap-MinimizeButtonUp-Up.png" -crop 19x18+6+7 +repage "png32:$Z/mini.png"

# fog: soft noise (fog.svg, drawn by sharp), fading in from the top. Zones use it as a mask over their own colour
node --input-type=module - "$T/fog.png" <<'JS'
import { createRequire } from "node:module"; const sharp = createRequire(process.cwd() + "/tools/package.json")("sharp");
await sharp("assets/zone/fog.svg").resize(650, 190, { fit: "fill" }).png().toFile(process.argv[2]);
JS
magick "$T/fog.png" -alpha extract \( -size 650x105 gradient:black-white -size 650x85 xc:white -append \) -compose multiply -composite "$T/a.png"
magick -size 650x190 xc:white "$T/a.png" -alpha off -compose CopyOpacity -composite "png32:$Z/fog.png"

# the agent's frame. Portraits: the character screen's painted races (by their place in the sheet), the game's own faces before a
# character has loaded, and a spell icon without its rim. The order is what 80-agent's --a (0 to 8) and --b (9 to 12) count
R=$B/Glues/CharacterCreate/UI-CharacterCreate-Races.png; a=()
for p in 128+0 192+0 192+128 Female-NightElf Spell_Magic_PolymorphChicken 64+64 64+192 Male-Scourge 128+64; do
  case $p in
    [0-9]*) magick "$R" -crop "64x64+$p" +repage -crop 56x56+4+4 +repage -resize 64x64 "$T/p.png" ;;
    *ale-*) cp "$B/CharacterFrame/TemporaryPortrait-$p.png" "$T/p.png" ;;
    *) magick "$B/Icons/$p.png" -crop 56x56+4+4 +repage -resize 64x64 "$T/p.png" ;;
  esac
  magick -size 234x100 xc:none -fill black -draw 'rectangle 6,22 125,64' -draw 'circle 158,44 158,13' \
    \( "$H/statusbar-health.png" -resize '119x12!' \) -geometry +7+41 -composite \( "$H/statusbar-mana.png" -resize '119x12!' \) -geometry +7+52 -composite \
    \( "$T/p.png" -alpha set \( -size 64x64 xc:none -fill white -draw 'circle 32,32 32,1' \) -compose DstIn -composite \) -compose over -geometry +126+12 -composite "png32:$T/a${#a[@]}.png"
  a+=("$T/a${#a[@]}.png")
done
magick -size 232x100 xc:none "$H/target-frame-raremob.png" -geometry -37+8 -composite "png32:$T/studded.png"
for f in "$H/target-frame.png" "$T/studded.png" "$H/target-frame-rare.png" "$H/target-frame-elite.png"; do
  magick "$f" -background none -extent 234x100 "png32:$T/a${#a[@]}.png"; a+=("$T/a${#a[@]}.png")
done
magick "${a[@]}" -background none +append +repage "png32:$Z/agent.png"

# mouse pointers: the gauntlet and the gear, in 48 colours (no visible change, half the characters)
magick "$C/Point.png" -channel RGBA +dither -colors 48 "png32:$Z/point.png"; magick "$C/Interact.png" -channel RGBA +dither -colors 48 "png32:$Z/gear.png"

# the rail: 24 px with the scroll bar's socket, then four times the frame's own 206 px. The frame's last two columns, a soft
# shadow and an empty one, stay out: the strip must be solid (see %rail in docs/build.md)
magick assets/sprites/vframes/questlog.png -crop 29x24+320+72 +repage "$T/top.png"
magick assets/sprites/vframes/questlog-frame.png -crop 29x206+320+196 +repage "$T/mid.png"
magick "$T/top.png" "$T/mid.png" "$T/mid.png" "$T/mid.png" "$T/mid.png" -append "png32:$Z/rail.png"

# debuffs: T3's machine warnings on the player frame, a spell icon (its own rim cut off) in the game's red debuff border
for d in cpu:Spell_Fire_Incinerate mem:Spell_Shadow_MindRot space:INV_Misc_Bag_07_Red slow:Spell_Nature_TimeStop; do
  magick "$B/Icons/${d#*:}.png" -alpha off -crop 56x56+4+4 +repage -resize 64x64 \( "$B/Buttons/UI-Debuff-Border.png" -filter Lanczos -resize 64x64 \) -compose over -composite "png32:$Z/debuff-${d%%:*}.png"
done

node - <<'JS'
const fs = require("fs"), { execFileSync } = require("child_process"), dir = "assets/sprites/vzone";
const zones = { andorhal: "WesternPlaguelands", "hillsbrad-foothills": "Hilsbrad", "loch-modan": "LochModan", orgrimmar: "Ogrimmar", "orgrimmar-sunset": "Ogrimmar", "redridge-mountains": "Redridge", "scarlet-monastery": "Tirisfal", "silverpine-forest": "Silverpine", "stranglethorn-vale": "Stranglethorn", "the-barrens": "Barrens", "thousand-needles": "Thousandneedles", "tirisfal-glades": "Tirisfal", "undercity-throne-room": "Undercity" };
const own = { hallowfall: "assets/raw/wallpapers/originals/khazalgar-hallowfall-concept.jpg", "imperial-chamber": "assets/wallpaper/imperial-chamber-1920.jpg" };
const debuff = { cpu: "Spell_Fire_Incinerate", mem: "Spell_Shadow_MindRot", slow: "Spell_Nature_TimeStop", space: "INV_Misc_Bag_07_Red" };
const from = { ...Object.fromEntries(Object.entries(debuff).map(([k, v]) => [`debuff-${k}`, `Interface/Icons/${v}, Interface/Buttons/UI-Debuff-Border`])), mmbtn: "vhud/minimap-tracking-border", mini: "Interface/Minimap/UI-Minimap-MinimizeButtonUp-Up", rail: "vframes/questlog, vframes/questlog-frame", fog: "assets/zone/fog.svg", agent: "Interface/Glues/CharacterCreate/UI-CharacterCreate-Races, Interface/CharacterFrame/TemporaryPortrait-*, Interface/Icons/Spell_Magic_PolymorphChicken, vhud/target-frame*", point: "Interface/Cursor/Point", gear: "Interface/Cursor/Interact" };
const land = { cthun: "Kalimdor", duskwood: "Azeroth", "redridge-mountains": "Azeroth", stormwind: "Azeroth", "stranglethorn-vale": "Azeroth", westfall: "Azeroth" };
const mapFrom = (z) => land[z] ? `Textures/Minimap/${land[z]}` : own[z] ?? `Interface/WorldMap/${zones[z] ?? z[0].toUpperCase() + z.slice(1)}`;
fs.writeFileSync("assets/manifest/vzone.json", JSON.stringify(fs.readdirSync(dir).filter((f) => f.endsWith(".png")).sort().map((f) => {
  const name = f.slice(0, -4), [w, h] = execFileSync("magick", ["identify", "-format", "%w %h", `${dir}/${f}`]).toString().split(" ").map(Number);
  return { name, file: `${dir}/${f}`, w, h, source: { from: name.startsWith("map-") ? mapFrom(name.slice(4)) : from[name] ?? "Interface/Glues/CharacterCreate/UI-CharacterCreate-Races", made: "tools/make-hud-art.sh" }, kind: "sprite", scale: name.startsWith("map-") ? 2 : 1, notes: "several 1.12 textures baked into one" };
}), null, 1) + "\n");
JS
