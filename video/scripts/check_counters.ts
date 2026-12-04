// Acceptance check: steps through EVERY frame and verifies the counters.
import {EV, SC, TOTAL, counterState, g} from '../src/timeline';

let fail = 0;
const expect = (cond: boolean, msg: string) => {
  if (!cond) { fail++; console.error('FAIL', msg); }
};
let prev = counterState(0);
console.log('frame  time    asked day date    event');
for (let f = 0; f < TOTAL; f++) {
  const s = counterState(f);
  expect(s.loe === 0, `LOE != 0 at frame ${f}`);
  if (s.asked !== prev.asked || s.day !== prev.day)
    console.log(`${String(f).padStart(5)}  ${(f / 30).toFixed(2).padStart(6)}s  ${s.asked}     ${s.day}   ${s.date.padEnd(7)} ${Object.entries(SC).find(([, v]) => f >= v.from && f < v.from + v.dur)?.[0]}`);
  prev = s;
}
const at = (f: number) => counterState(f);
expect(at(SC.s1.from + SC.s1.dur - 1).asked === 1, 'Asked should be 1 by end of Scene 1');
expect(at(g('s1', EV.s1.post) - 1).asked === 0, 'Asked should be 0 before John posts');
expect(at(SC.s4.from + SC.s4.dur - 1).asked === 2, 'Asked should be 2 by end of Scene 4');
expect(at(SC.s7.from + SC.s7.dur - 1).asked === 3, 'Asked should be 3 by end of Scene 7');
expect(at(g('s4', EV.s4.email)).day === 8 && at(g('s4', EV.s4.email)).date === 'DEC 2', 'Day 8 / Dec 2 after calendar flip');
expect(at(SC.s7.from).day === 9, 'Day 9 / Dec 3 at Scene 7');
expect(at(TOTAL - 1).asked === 3 && at(TOTAL - 1).day === 9, 'Final: asked 3, day 9');
expect(TOTAL < 115 * 30, `Runtime ${TOTAL / 30}s must be under 1:55`);
console.log(fail ? `\n${fail} FAILURE(S)` : `\nALL CHECKS PASSED. LOE = 0 on all ${TOTAL} frames. Runtime ${(TOTAL / 30).toFixed(2)}s.`);
process.exit(fail ? 1 : 0);
