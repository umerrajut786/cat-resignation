// Design notes for this entry:
// - "Dear Management" frames the human as the boss, so the resignation
//   register lands before the first cat detail arrives.
// - The performance-review sting is fresher than the stock naps, boxes
//   and knocked-off-tables jokes, and every cat owner recognises it.
// - Signing off as "The Cat" keeps the note-on-the-counter feel inside
//   the 25-word cap without a separate signature line.
// The Cat's One-Line Resignation Letter: one formal resignation line, at
// most 25 words and 200 characters, written to /output/entry.txt. The
// joke plays the corporate register straight against real cat frictions:
// dawn wake-up calls, being called aloof, and a late dinner.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  "Dear Management, I resign: after years of 6am wake-up calls, my performance review still called me 'aloof,' and dinner was late again. The Cat";
const cap = 200;
const wordCap = 25;
const words = entry.split(/\s+/).length;
if (words > wordCap) {
  throw new Error(`Entry is ${words} words, over the ${wordCap}-word cap.`);
}
if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);
}
for (const cue of ['I resign', '6am', 'performance review', 'dinner was late']) {
  if (!entry.includes(cue)) throw new Error(`Resignation is missing the ${cue} cue.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
