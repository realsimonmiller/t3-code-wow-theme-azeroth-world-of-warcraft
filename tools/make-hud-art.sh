#!/usr/bin/env bash
# Bakes the parts of the HUD that are several game textures in one: assets/sprites/vzone/*.png and
# assets/manifest/vzone.json. Needs ImageMagick 7 and the 1.12 Interface folder in assets/raw/vanilla
# (not in this repository; the baked sprites are). Run from anywhere: tools/make-hud-art.sh
#
#   map-<version>.png  a minimap at 2x: the zone cut round out of the game's own zone map, the ring, the arrow.
#                      Hallowfall is no 1.12 zone, so its map is a cut of the painting behind the interface
#   *-frame*.png       the target frame with a portrait and its bars; -elite has the gold dragon
#   mmbtn.png mini.png the round minimap button on its dark disc, and the name plate's minimise button
#   rail.png           the quest log's right side rail as one strip: its top socket, then the rail four times
set -euo pipefail
cd "$(dirname "$0")/.."
B=assets/raw/vanilla/png/Interface W=$B/WorldMap H=assets/sprites/vhud Z=assets/sprites/vzone
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; mkdir -p "$Z"

# a zone map is twelve 256 px tiles, 1002x668 of them used
zone() { local f=() i; for i in $(seq 1 12); do f+=("$W/$1/$1$i.png"); done; magick montage "${f[@]}" -tile 4x3 -geometry 256x256+0+0 -background none "$T/$1.png"; magick "$T/$1.png" -crop 1002x668+0+0 +repage "$T/$1.png"; }
zone Duskwood; zone Ironforge; zone Ogrimmar
# 1.12 keeps each explored area as an overlay: Darkshire goes on the bare Duskwood map
magick \( "$W/Duskwood/Darkshire1.png" "$W/Duskwood/Darkshire2.png" +append \) \( "$W/Duskwood/Darkshire3.png" "$W/Duskwood/Darkshire4.png" +append \) -background none -append "$T/darkshire.png"
magick "$T/Duskwood.png" "$T/darkshire.png" -geometry +655+130 -compose over -composite "$T/dusk.png"

magick "$T/dusk.png" -crop 200x200+680+175 +repage -modulate 88,95,104 "$T/duskwood.png"
magick "$T/Ironforge.png" -crop 230x230+375+215 +repage "$T/ironforge.png"
magick "$T/Ogrimmar.png" -crop 230x230+385+275 +repage "$T/orgrimmar-sunset.png"
magick assets/raw/wallpapers/originals/khazalgar-hallowfall-concept.jpg -resize '3200x1800^' -gravity center -extent 3200x1800 +gravity -crop 640x640+520+380 +repage -modulate 78,125,100 -sigmoidal-contrast 4,45% "$T/hallowfall.png"
magick "$H/minimap-arrow.png" -trim +repage "$T/arrow.png"
for z in hallowfall duskwood ironforge orgrimmar-sunset; do
  magick "$T/$z.png" -alpha set -resize '280x280!' \( -size 280x280 radial-gradient:'#0000'-'#000b' -level 45%,100% \) -compose over -composite \
    \( -size 280x280 xc:none -fill white -draw 'circle 140,140 140,1' \) -compose DstIn -composite "png32:$T/r.png"
  magick -size 384x384 xc:none "$T/r.png" -geometry +68+7 -compose over -composite \( "$H/minimap-border.png" -scale 200% \) -geometry +0+0 -composite \
    \( "$T/arrow.png" -scale 200% \) -geometry +194+128 -composite "png32:$Z/map-$z.png"
done

magick -size 64x64 xc:none -fill '#15110b' -draw 'circle 19,18.5 19,6' "$H/minimap-tracking-border.png" -compose over -composite -crop 40x40+0+0 +repage "png32:$Z/mmbtn.png"
magick "$B/Minimap/UI-Minimap-MinimizeButtonUp-Up.png" -crop 19x18+6+7 +repage "png32:$Z/mini.png"

# portraits: the character screen's race pictures (night elf, gnome)
R=$B/Glues/CharacterCreate/UI-CharacterCreate-Races.png
magick "$R" -crop 64x64+192+0 +repage "$T/elf.png"; magick "$R" -crop 64x64+128+0 +repage "$T/gnome.png"
for p in elf gnome; do for f in frame frame-elite; do
  magick -size 232x100 xc:none -fill black -draw 'rectangle 6,22 125,64' \
    \( "$H/statusbar-health.png" -resize '119x12!' \) -geometry +7+41 -composite \( "$H/statusbar-mana.png" -resize '119x12!' \) -geometry +7+52 -composite \
    \( "$T/$p.png" -crop 56x56+4+4 +repage -resize 64x64 \( -size 64x64 xc:none -fill white -draw 'circle 32,32 32,1' \) -compose DstIn -composite \) -compose over -geometry +126+12 -composite \
    "$H/target-$f.png" -geometry +0+0 -composite "png32:$Z/$p-$f.png"
done; done

# the rail: 24 px with the scroll bar's socket, then four times the frame's own 206 px. The frame's last two columns, a soft
# shadow and an empty one, stay out: the strip must be solid (see %rail in docs/build.md)
magick assets/sprites/vframes/questlog.png -crop 29x24+320+72 +repage "$T/top.png"
magick assets/sprites/vframes/questlog-frame.png -crop 29x206+320+196 +repage "$T/mid.png"
magick "$T/top.png" "$T/mid.png" "$T/mid.png" "$T/mid.png" "$T/mid.png" -append "png32:$Z/rail.png"

node - <<'JS'
const fs = require("fs"), { execFileSync } = require("child_process"), dir = "assets/sprites/vzone";
const from = { "map-duskwood": "Interface/WorldMap/Duskwood", "map-ironforge": "Interface/WorldMap/Ironforge", "map-orgrimmar-sunset": "Interface/WorldMap/Ogrimmar", "map-hallowfall": "assets/raw/wallpapers/originals/khazalgar-hallowfall-concept.jpg", mmbtn: "vhud/minimap-tracking-border", mini: "Interface/Minimap/UI-Minimap-MinimizeButtonUp-Up", rail: "vframes/questlog, vframes/questlog-frame" };
fs.writeFileSync("assets/manifest/vzone.json", JSON.stringify(fs.readdirSync(dir).filter((f) => f.endsWith(".png")).sort().map((f) => {
  const name = f.slice(0, -4), [w, h] = execFileSync("magick", ["identify", "-format", "%w %h", `${dir}/${f}`]).toString().split(" ").map(Number);
  return { name, file: `${dir}/${f}`, w, h, source: { from: from[name] ?? "vhud/target-frame, Interface/Glues/CharacterCreate/UI-CharacterCreate-Races", made: "tools/make-hud-art.sh" }, kind: "sprite", scale: name.startsWith("map-") ? 2 : 1, notes: "several 1.12 textures baked into one" };
}), null, 1) + "\n");
JS
