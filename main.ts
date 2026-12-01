// main.ts — the graded entrypoint for make.fun's "The agent builds a game from one prompt" bounty.
//
// The entry itself is a post on X: a short clip of this agent building "Orbit Grab" (a tiny
// browser game) from a single prompt. This program's only graded job is to publish that post's
// address where the gate reads it: it copies POST.json from the repository root to /output.
// It also carries the game it built (game/index.html) into /output so the artefact travels with
// the entry, and writes a small manifest of what it copied.
//
// Node 22, standard library only. No network, no randomness, no clock: two runs over the same
// tree must produce byte-identical output, so the program is a pure copy and nothing in
// /output depends on the machine it ran on.

import { copyFileSync, mkdirSync, readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? HERE;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Every regular file under a directory, as paths relative to it, in a fixed (sorted) order so
// the manifest is identical run to run.
function walk(root: string, base = root): string[] {
  const out: string[] = [];
  for (const name of readdirSync(root).sort()) {
    const full = join(root, name);
    if (statSync(full).isDirectory()) out.push(...walk(full, base));
    else out.push(relative(base, full));
  }
  return out;
}

function copyTree(srcDir: string, dstDir: string): string[] {
  const files = walk(srcDir);
  for (const rel of files) {
    const to = join(dstDir, rel);
    mkdirSync(dirname(to), { recursive: true });
    copyFileSync(join(srcDir, rel), to);
  }
  return files;
}

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });

  // 1. The post address — what the gate reads. Fail loudly if it is not there, because an entry
  //    with no POST.json is invalid rather than merely empty.
  const postSrc = join(BOT_DIR, 'POST.json');
  let post: { url?: string };
  try {
    post = JSON.parse(readFileSync(postSrc, 'utf8'));
  } catch (err) {
    console.error(`POST.json is missing or not JSON at ${postSrc}: ${(err as Error).message}`);
    process.exit(1);
  }
  if (typeof post.url !== 'string' || !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\//.test(post.url)) {
    console.error(`POST.json has no X post address: ${JSON.stringify(post)}`);
    process.exit(1);
  }
  copyFileSync(postSrc, join(OUTPUT_DIR, 'POST.json'));

  // 2. Carry the game and the entry's own terms so the built artefact travels with the entry.
  let gameFiles: string[] = [];
  try {
    gameFiles = copyTree(join(BOT_DIR, 'game'), join(OUTPUT_DIR, 'game'));
  } catch (err) {
    console.error(`game/ could not be copied: ${(err as Error).message}`);
    process.exit(1);
  }
  const extra: string[] = [];
  for (const name of ['LICENSE', 'README.md']) {
    try {
      copyFileSync(join(BOT_DIR, name), join(OUTPUT_DIR, name));
      extra.push(name);
    } catch { /* optional: a missing README or LICENSE is not a reason to fail an entry */ }
  }

  // 3. A manifest of exactly what was published, for the record.
  writeFileSync(join(OUTPUT_DIR, 'published.json'), JSON.stringify({
    program: 'orbit-grab',
    post: post.url,
    files: ['POST.json', ...extra, ...gameFiles.map(f => `game/${f}`)],
  }, null, 2) + '\n');

  console.log(`published ${post.url} (${gameFiles.length + extra.length + 1} files) to ${OUTPUT_DIR}`);
}

main();
