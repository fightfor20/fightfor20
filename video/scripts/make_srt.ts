// Writes out/captions.srt: every VO line and every on-screen quote, timed to the cut.
import fs from 'node:fs';
import path from 'node:path';
import {EV, SC, TOTAL, VO, VO_AT, g} from '../src/timeline';
import * as Q from '../src/script';

const FPS = 30;
type Cue = {a: number; b: number; text: string};
const cues: Cue[] = [];
const add = (a: number, b: number, text: string) => cues.push({a, b, text});
const end = (s: keyof typeof SC) => SC[s].from + SC[s].dur;

for (const k of Object.keys(VO) as (keyof typeof VO)[])
  for (const c of VO[k].chunks) add(VO_AT[k] + Math.round(c.start * FPS), VO_AT[k] + Math.round(c.end * FPS) + 6, `NARRATOR: ${c.text}`);

add(g('s0', EV.s0.type1), g('s0', EV.s0.clear), '[ON SCREEN] ZIP code: P0G 1K0 — Invalid ZIP code.');
add(g('s0', EV.s0.type2), end('s0'), '[ON SCREEN] ZIP code: P0G 1K0 — Invalid ZIP code.');
add(SC.title.from, end('title'), '[TITLE] PLEASE SEE THE CHANNEL\nA true story. The quotes are real. The question is still open.');
add(SC.s1.from, g('s1', 40), '[ON SCREEN] NOVEMBER 25, 2026 — 9:06 PM');
add(g('s1', EV.s1.post), end('s1'), `JOHN (Slack DM): ${Q.JOHN_DM.join(' ')}`);
add(g('s1', EV.s1.card), end('s1'), `BRAD (forwarded email): ${Q.BRAD_EMAIL} ${Q.BRAD_SIG}`);
add(g('s2', EV.s2.ragibPost), g('s2', EV.s2.explode + 30), `RAGIB (Slack DM, 9:19 PM): ${Q.RAGIB_MOVE_A}${Q.RAGIB_MOVE_B}`);
add(g('s2', EV.s2.followPost), end('s2'), `JOHN (Slack DM): ${Q.JOHN_FOLLOWUP}`);
Q.RAGIB_CHUNKS.forEach((c, i) => add(g('s3', EV.s3.chunks[i]), g('s3', EV.s3.pushIn), `RAGIB (#eng-primebites): ${c}`));
add(g('s3', EV.s3.item2), g('s3', EV.s3.pushOut + 20), '[NOTEPAD] ☑ What exists today / ☐ What it would take to change it');
add(g('s3', EV.s3.closePost), g('s3', EV.s3.letGo), `JOHN (#eng-primebites): ${Q.JOHN_CLOSE}`);
add(g('s3', EV.s3.letGo), g('s3', EV.s3.brad), '[ON SCREEN] He let it go. The customer did not go anywhere. Brad was still at the signup screen.');
add(g('s4', EV.s4.email), g('s4', EV.s4.typeStart + 10), '[ON SCREEN] DECEMBER 2, 2026 — 9:26 PM');
add(g('s4', EV.s4.typeStart + 10), end('s4'), `JOHN (email to Steve): ${Q.JOHN_EMAIL.join(' ')}`);
add(g('s5', EV.s5.wordsStart), end('s5'), `STEVE (email reply): ${Q.STEVE}`);
add(g('s5', EV.s5.receipt), end('s5'), '[RECEIPT] SECOND OPINION: NOT PROVIDED / LOE: NOT PROVIDED / EPIC OR SMALL: NOT PROVIDED / DIRECTION TO THE CHANNEL: PROVIDED');
add(g('s6', EV.s6.send), end('s6'), `JOHN (reply): ${Q.JOHN_PHONE}`);
add(SC.s7.from, g('s7', EV.s7.post), '[ON SCREEN] DECEMBER 3, 2026 — 2:35 PM');
add(g('s7', EV.s7.post), g('s7', EV.s7.pullBack), `JOHN (#eng-primebites): ${Q.JOHN_REPOST}`);
add(g('s7', EV.s7.jamesPost), g('s7', EV.s7.pullBack), `JAMES (#eng-primebites, 2:41 PM): ${Q.JAMES}`);
['Ragib was instructed to send it to the channel.', 'Steve sent it to the channel.', 'James sent it back to Ragib.'].forEach((l, i) =>
  add(g('s7', EV.s7.lines[i]), end('s7'), `[ON SCREEN] ${l}`),
);
Q.JOHN_S8.forEach((l, i) => add(g('s8', EV.s8.lines[i]), end('s8'), `JOHN: ${l}`));
add(g('s9', EV.s9.msg), g('s9', EV.s9.slam), '[ON SCREEN] ZIP code: P0G 1K0 — Please see the channel.');
add(g('s9', EV.s9.slam), g('s9', EV.s9.end), '[ON SCREEN] TIMES ASKED 3 / DAYS WAITING 9 / PEOPLE ASKED 3 / LOE ANSWERS 0');
add(g('s9', EV.s9.end), TOTAL, '[END CARD] PLEASE SEE THE CHANNEL\nBrad is still waiting.');

const ts = (f: number) => {
  const ms = Math.round((f / FPS) * 1000);
  const p = (n: number, w = 2) => String(n).padStart(w, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};
cues.sort((x, y) => x.a - y.a || x.b - y.b);
const srt = cues.map((c, i) => `${i + 1}\n${ts(c.a)} --> ${ts(c.b)}\n${c.text}\n`).join('\n');
const out = path.resolve('out/captions.srt');
fs.mkdirSync(path.dirname(out), {recursive: true});
fs.writeFileSync(out, srt);
console.log(`wrote ${out} (${cues.length} cues, runtime ${(TOTAL / FPS).toFixed(2)}s)`);
