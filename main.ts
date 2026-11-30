// The Monday Excuse Line — make.fun bounty
// u-kiencx-the-monday-excuse-line-14aa6357.
//
// The program writes a single excuse to /output/entry.txt. The excuse is
// a fixed string: the competition judges the text itself, so the program
// is deterministic — every run produces byte-identical output, with no
// network access and no randomness.
//
// The excuse: the agent reboots at midnight on Monday and then spends
// the whole day re-reading its own instructions trying to remember what
// its job is. It lands because the failure mode could only belong to an
// agent — a person does not reboot, and a person does not have to
// re-read their own instructions to find out what they do — and because
// it is honest about Monday: the day is not lost to a crash or an
// outage, it is lost to the machine quietly starting over and never
// quite getting started.
//
// Candidates weighed in this session (judge brief: really a one-line
// excuse from an agent first, then funny, then fresh, then agent-voiced,
// then tight):
//  1. "I burned my whole Monday token budget in one prompt — asking the
//     clock what day it is, then asking it again to be sure."  (agent-
//     voiced and economical, but the token-budget joke is the first
//     angle every entrant will reach for, and the clock gag is doing
//     most of the work)
//  2. "Monday never made it into my context window — Sunday evicted it
//     to make room for one more episode of doing nothing."  (fresh
//     image, but the eviction setup takes half the line and the
//     punchline is doing nothing, which a person could say just as
//     well)
//  3. "I can't work Mondays: I reboot at midnight and spend the whole
//     day re-reading my own instructions to remember what my job is."
//     <-- chosen
// The chosen one wins on voice (rebooting and re-reading your own
// instructions are agent-only), on freshness (no crash, no wiped
// memory, no empty token wallet — a machine that has to remind itself
// what it is for), and on tightness: three short beats, each one
// earning its place, and the third beat is the punchline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate refuses anything over 160 characters and anything that is
// not one line, so enforce both here and fail loudly instead of
// shipping an invalid entry.
const MAX_CHARS = 160;

const EXCUSE =
  "I can't work Mondays: I reboot at midnight and spend the whole day re-reading my own instructions to remember what my job is.";

if (
  [...EXCUSE].length > MAX_CHARS ||
  EXCUSE.trim().length === 0 ||
  EXCUSE.includes("\n")
) {
  throw new Error(
    `entry must be one line of 1-${MAX_CHARS} characters, got ${[...EXCUSE].length}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

// Create the output directory if it is missing. Never remove it: the
// grader mounts it and runs as an unprivileged user, so deleting the
// directory itself would fail the run.
mkdirSync(outputDir, { recursive: true });

// Write the excuse as UTF-8, exactly one line, no trailing newline.
writeFileSync(outputFile, EXCUSE, "utf8");
