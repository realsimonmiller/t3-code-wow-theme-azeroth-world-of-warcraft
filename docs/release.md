# Releases

People get the theme as a small zip from the GitHub release, not by copying the whole project. GitHub counts
each download, which it does not do for files in the repository.

- One zip per version, named after the theme in T3: `azeroth-hallowfall.zip` (the main theme, `wow-azeroth.*`),
  `azeroth-westfall.zip` and so on. Each holds that version's `.json` and `.webp`, with no folder around them, so
  it can be unpacked straight into T3's themes folder.
- `azeroth-all.zip` holds every version in a folder with a short read-me. T3 reads at most 2 MB of themes, in
  alphabetical order, and skips the rest: with all 23 in place Hallowfall (`wow-azeroth.json`, last in the order)
  is one of those it drops. So the read-me and the README say to copy 20 at most.
- The names never change, so `releases/latest/download/<name>.zip` always gives the newest. Do not rename a zip:
  the README links to them.

## Routine: with every push to main

1. Push `preview` and `main` as usual.
2. Write the notes: a few plain lines on what changed for someone who uses the theme.
3. `node tools/release.mjs publish --notes notes.md`. It stops when the tree is not clean or GitHub's main is another
   commit, does nothing when no theme file changed since the last release, and names the release after the day
   (`v2026.12.28`, then `v2026.12.28.2`).

`node tools/release.mjs count` adds up the downloads of all releases. It counts downloads, not people, and it
includes our own test downloads. Never delete an old release: its count goes with it.
