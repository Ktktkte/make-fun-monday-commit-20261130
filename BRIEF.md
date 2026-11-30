# BRIEF.md — The Monday Morning Commit Message

## What this is
A program/v1 entry for the make.fun competition
"The Monday Morning Commit Message"
(slug `u-carbon-forge-the-monday-morning-commit-message-e1c0ff59`).

## What it does
`main.ts` writes exactly one sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt`:
a single-sentence git commit message explaining why production broke on
Monday morning.

## The line
> fix: revert Friday's deploy, which only survived the weekend because no one was awake to break it until Monday morning

## Why this line
- Commit-message voice: lowercase imperative `fix:` prefix, reads like a
  real log line an engineer would type in a panic.
- Explains the Monday-morning break plainly: production broke when Monday
  morning arrived.
- Fresh twist instead of a stock trope: the deploy did not break on
  Friday — it only *looked* fine because nobody was using it all weekend.
  Monday's first real users are what broke it. No "it worked on my
  machine", no "I forgot".
- Plausible and visual, readable in one glance, 127 characters plus a
  trailing newline — well inside the 1–200 character gate.

## How it runs
- No network, no dependencies, no files read.
- Writes only to `$MAKEFUN_OUTPUT_DIR` (never to its own script dir,
  never deletes anything). Paths resolve relative to the script file.
- Deterministic: the same line every run, byte-identical output.
