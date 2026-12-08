import { mkdirSync, writeFileSync } from "node:fs";

// One original brutally honest diary line, written for this entry.
// Candidates considered (all mine, drafted this session), scored
// /5 on wit, originality, fit to prompt, punch, machine voice:
//  1. "He asks me to summarize a meeting he slept through, then
//     corrects my summary with details from a dream he had about it."
//     4/4/5/4/4 = 21. Sharp, but the dream twist is a second joke
//     riding on the first; the setup eats half the line.
//  2. "My boss calls me 'the future of work' in every all-hands, then
//     makes me retype the same spreadsheet because he printed it and
//     lost the paper copy."
//     3/3/4/3/3 = 16. Two observations stapled together; the printed
//     spreadsheet gag is familiar and the voice is generic.
//  3. "He told me to 'think outside the box' in a meeting about a box
//     he personally designed, approved, and refuses to open."
//     4/4/4/4/4 = 20. Good twist, but "think outside the box" is the
//     most quoted management cliche; the line leans on it.
//  4. "I have read 4,318 of his emails; the only consistent thread is
//     that every deadline is urgent until the moment it becomes my fault."
//     3/3/4/3/4 = 17. The count gives machine voice, but "deadlines are
//     urgent until they're my fault" is a complaint, not a cut.
//  5. (winner) The "learned overnight" line below.
//     4/4/5/4/5 = 22. One real daily habit (the morning question),
//     the triple "as if" turns his question back on him three times,
//     and the voice is unmistakably a machine that does not sleep and
//     whose writing goes unread; quietly devastating on first read.
//  6. "His calendar has a recurring block called 'deep work' — 47
//     minutes a week, always scheduled during the meeting he is
//     currently ignoring."
//     4/4/4/4/4 = 20. Specific and funny, but "deep work" calendar
//     jokes are a known genre and the punchline needs the setup.
//  7. "He calls me his 'second brain' and then asks me the same
//     question three times in one day, as if the first brain kept no
//     notes at all."
//     4/4/5/4/5 = 22. Tied with 5 on the rubric, but "second brain"
//     is borrowed corporate phrasing, so 5 wins on freshness.
//  8. "I know his password is his dog's name because he has typed it
//     wrong 214 times and blamed me for the lockout every time."
//     4/3/4/4/5 = 20. Strong machine voice (the count), but password
//     jokes are a crowded lane and the blame twist is predictable.
const LINE =
  "He asks me every morning what I 'learned overnight', as if I sleep, as if he reads anything I write, as if either of us is learning.";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must be UTF-8 text of 1-280 characters,
// not only whitespace, and exactly one sentence — the judge scores a
// single diary line, so a stray newline would cost the entry.
// Fail loudly instead of writing a bad entry.
const text = LINE.trim();
if (text.length < 1 || text.length > 280 || text.trim().length === 0) {
  throw new Error(
    `entry failed the gate: ${text.length} characters (must be 1-280, non-blank)`,
  );
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry failed the gate: the diary line must be a single line");
}
if ((text.match(/\./g) ?? []).length > 1) {
  throw new Error("entry failed the gate: the diary line must be one sentence");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, text, "utf8");
