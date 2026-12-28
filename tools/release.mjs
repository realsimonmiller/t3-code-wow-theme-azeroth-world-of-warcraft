// GitHub releases of the theme: one zip per version (its .json and .webp) and azeroth-all.zip with every version.
//   node tools/release.mjs                          build the zips into .release/ and check them
//   node tools/release.mjs publish --notes FILE     the same, then publish them as a release of origin/main
//   node tools/release.mjs count                    downloads so far, over all releases
// The zip names never change, so the README's releases/latest/download/<name> links always give the newest.
// Needs the GitHub CLI signed in (or GH_TOKEN) for publish and count. docs/release.md has the routine.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const P = (...a) => path.join(ROOT, ...a);
const OUT = P(".release");
const REPO = "realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft";
const run = (cmd, args, opt = {}) => execFileSync(cmd, args, { cwd: ROOT, encoding: "utf8", ...opt }).trim();
const [cmd = "build", ...rest] = process.argv.slice(2);

const cfg = JSON.parse(fs.readFileSync(P("src/versions.json"), "utf8"));
// theme id in theme/ -> zip name: the main theme is azeroth-hallowfall, as its name in T3
const versions = [["wow-azeroth", "azeroth-hallowfall"], ...Object.keys(cfg.versions).map((n) => [`wow-azeroth-${n}`, `azeroth-${n}`])];

const releases = () => run("gh", ["api", "--paginate", `repos/${REPO}/releases`, "--jq", ".[]|{tag:.tag_name,draft,assets:[.assets[]|{name,n:.download_count}]}"])
  .split("\n").filter(Boolean).map((l) => JSON.parse(l)).filter((r) => !r.draft);

function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  const all = path.join(OUT, "azeroth-all");
  fs.mkdirSync(all, { recursive: true });
  const files = [];
  for (const [id, zip] of versions) {
    const pair = [`theme/${id}.json`, `theme/${id}.webp`];
    const t = JSON.parse(fs.readFileSync(P(pair[0]), "utf8"));
    if (!t.css || t.css.length > 100000) throw new Error(`${pair[0]}: no CSS, or over T3's limit`);
    for (const f of pair) fs.copyFileSync(P(f), path.join(all, path.basename(f)));
    run("zip", ["-q", "-X", "-9", "-j", path.join(OUT, `${zip}.zip`), ...pair]);
    files.push(path.join(OUT, `${zip}.zip`));
  }
  fs.writeFileSync(path.join(all, "READ ME FIRST.txt"), [
    "Azeroth: a World of Warcraft theme for T3 Code, all " + versions.length + " versions", "",
    "Each version is two files with the same name, a .json and a .webp. Copy both files of the versions you want",
    "into T3's themes folder:", "",
    "  Mac and Linux:  ~/.t3/userdata/themes", "  Windows:        %USERPROFILE%\\.t3\\userdata\\themes", "",
    "Copy 20 versions at most: T3 has no room for more and leaves the last ones out.",
    "wow-azeroth.json and wow-azeroth.webp are the main one, Hallowfall.", "",
    "Then pick the theme in T3 under Settings, Appearance.", ""].join("\r\n"));
  run("zip", ["-q", "-X", "-9", "-r", "azeroth-all.zip", "azeroth-all"], { cwd: OUT });
  files.push(path.join(OUT, "azeroth-all.zip"));
  for (const f of files) run("unzip", ["-tq", f]);
  const mb = (f) => (fs.statSync(f).size / 1048576).toFixed(2);
  console.log(`${files.length} zips in .release/: one version ${mb(files[0])} MB, all ${mb(files.at(-1))} MB`);
  return files;
}

if (cmd === "build") build();
else if (cmd === "count") {
  const sum = {};
  for (const r of releases()) for (const a of r.assets) sum[a.name] = (sum[a.name] ?? 0) + a.n;
  const rows = Object.entries(sum).sort((a, b) => b[1] - a[1]);
  for (const [n, c] of rows) if (c) console.log(`${String(c).padStart(6)}  ${n}`);
  console.log(`${String(rows.reduce((s, r) => s + r[1], 0)).padStart(6)}  downloads in all`);
} else if (cmd === "publish") {
  const notes = rest[rest.indexOf("--notes") + 1];
  if (!rest.includes("--notes") || !fs.existsSync(notes ?? "")) throw new Error("publish needs --notes FILE: what changed, for the people who use the theme");
  if (run("git", ["status", "--porcelain"])) throw new Error("the working tree is not clean: commit first");
  const head = run("git", ["rev-parse", "HEAD"]);
  if (run("gh", ["api", `repos/${REPO}/commits/main`, "--jq", ".sha"]) !== head) throw new Error("GitHub's main is not this commit: push first");
  const old = releases();
  const last = old[0]?.tag;
  if (last) {
    run("git", ["fetch", "-q", `https://github.com/${REPO}.git`, `refs/tags/${last}:refs/tags/${last}`]);
    if (!run("git", ["diff", "--name-only", last, head, "--", "theme/*.json", "theme/*.webp"])) {
      console.log(`the theme's files are the same as in ${last}: nothing to release`);
      process.exit(0);
    }
  }
  const day = "v" + new Date().toLocaleDateString("sv", { timeZone: "Europe/Copenhagen" }).replaceAll("-", ".");
  let tag = day;
  for (let i = 2; old.some((r) => r.tag === tag); i++) tag = `${day}.${i}`;
  const files = build();
  // a draft until every zip is up, so the README's links never point at a half-filled release
  run("gh", ["release", "create", tag, ...files, "--repo", REPO, "--target", head, "--title", `Azeroth ${tag.slice(1)}`, "--notes-file", notes, "--draft"]);
  run("gh", ["release", "edit", tag, "--repo", REPO, "--draft=false", "--latest"]);
  console.log(`published https://github.com/${REPO}/releases/tag/${tag}`);
} else throw new Error(`unknown command: ${cmd}`);
