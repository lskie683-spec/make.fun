// makefun-x-reposts-02 entry by @rockendbnb (make.fun account @lskie683-spec).
// Reads POSTS.json from the bot directory, checks that it lists 1 to 15 X post
// addresses, and writes a clean copy to the output directory for the gate.
// Node 22, standard library only, no network.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_POSTS = 15;
const POST_URL = /^https:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/[A-Za-z0-9_]{1,15}\/status\/(\d+)$/;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function readPosts(): string[] {
  let raw: string;
  try {
    raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
  } catch (err) {
    fail(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  }
  const posts = (parsed as { posts?: unknown })?.posts;
  if (!Array.isArray(posts)) fail('POSTS.json must be an object with a "posts" list');
  return posts.map((p) => String(p).trim());
}

function checkPosts(posts: string[]): void {
  if (posts.length < 1 || posts.length > MAX_POSTS) {
    fail(`POSTS.json lists ${posts.length} posts; it must list 1 to ${MAX_POSTS}`);
  }
  const seen = new Set<string>();
  for (const post of posts) {
    const match = POST_URL.exec(post);
    if (!match) fail(`not an X post address: ${post}`);
    if (seen.has(match[1])) console.warn(`main.ts: post ${match[1]} is listed twice; it is read once`);
    seen.add(match[1]);
  }
}

const posts = readPosts();
checkPosts(posts);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), JSON.stringify({ posts }, null, 2) + '\n');
console.log(`wrote ${posts.length} post(s) to ${OUTPUT_DIR}/POSTS.json`);
