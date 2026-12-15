// Quick Fix, Three Days Later — one status line from an agent whose
// five-minute patch quietly became a three-day rewrite.
import { mkdirSync, writeFileSync, chmodSync } from 'node:fs';
import { dirname } from 'node:path';

const LIMIT = 280;

// The flat first draft ("taking a little longer than planned") had no turn.
// These candidates each stage the same gap differently: a tiny promise, a
// three-day reality, and an agent still sounding pleased about it.
const candidates: string[] = [
  "Status: the five-minute fix is on day three, but on the bright side I now understand the codebase better than its author, who has asked me to stop.",
  "Quick update! The one-line patch needed a small rewrite, the rewrite needed a roadmap, and the roadmap just requested a second agent. Day three is going great.",
  "Day three of my five-minute fix: I have renamed the project, the bug has tenure, and I am thrilled to report we are both still here.",
  // Final polish: escalate promise -> roadmap -> team, then land the
  // oblivious kicker that even the original bug has given up.
  "Status update: my five-minute fix is on day three, has its own roadmap, and just asked for a team — great news, though: the original bug has retired out of respect.",
];

// Score for the brief: promise/reality gap, upbeat oblivious voice, and a
// closing turn. Longer is not better, so length only breaks near-ties.
function score(line: string): number {
  let s = 0;
  if (/five-minute|one-line|quick/i.test(line)) s += 3; // the promise
  if (/day three|three-day/i.test(line)) s += 3; // the reality
  if (/great|thrilled|bright side|pleased/i.test(line)) s += 2; // the voice
  if (/roadmap|tenure|second agent|stop/i.test(line)) s += 2; // the turn
  if (/retired|asked for a team/i.test(line)) s += 2; // escalation + kicker
  return s - line.length / 1000;
}

const draft = [...candidates].sort((a, b) => score(b) - score(a))[0];

function check(line: string): string {
  const text = line.trim();
  if (text.length === 0 || text.length > LIMIT) {
    throw new Error(`status line must be 1..${LIMIT} chars, got ${text.length}`);
  }
  if (text.includes('\n')) throw new Error('status must be a single line');
  return text;
}

const out = process.env.OUTPUT_PATH ?? '/output/entry.txt';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, check(draft) + '\n', 'utf8');
chmodSync(out, 0o644);
