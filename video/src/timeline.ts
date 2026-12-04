import vo from './vo.json';

// ---- Scene layout (frames @ 30fps). Total must stay under 1:55 (3450f). ----
export const SC = {
  s0: {from: 0, dur: 225},
  title: {from: 225, dur: 75},
  s1: {from: 300, dur: 360},
  s2: {from: 660, dur: 315},
  s3: {from: 975, dur: 435},
  s4: {from: 1410, dur: 325},
  s5: {from: 1735, dur: 370},
  s6: {from: 2105, dur: 120},
  s7: {from: 2225, dur: 360},
  s8: {from: 2585, dur: 577},
  s9: {from: 3162, dur: 285},
} as const;
export type SceneKey = keyof typeof SC;
export const TOTAL = SC.s9.from + SC.s9.dur; // 3447f = 1:54.9

// ---- Local event frames inside scenes ----
export const EV = {
  s0: {open: 15, close: 138, type1: 140, err1: 170, clear: 186, type2: 190, err2: 212},
  s1: {composeStart: 18, post: 72, card: 96},
  s2: {clockSpin: 0, ragibTyping: 22, ragibPost: 40, explode: 105, avatars: 138, followStart: 212, followPost: 262},
  s3: {chunks: [16, 58, 100], notepad: 128, check1: 142, item2: 156, pushIn: 166, pushOut: 262, loeFail: 212, closeCompose: 262, closePost: 286, letGo: 336, brad: 400},
  s4: {flipStart: 6, flipEvery: 9, flips: 7, email: 72, typeStart: 86, send: 182},
  s5: {wordsStart: 90, fpw: 4, sting: 172, receipt: 196, loeFail: 262},
  s6: {typeStart: 10, send: 46},
  s7: {composeStart: 16, post: 58, clockSpin: 66, jamesTyping: 88, jamesPost: 104, pullBack: 165, spinStart: 190, spinEnd: 330, lines: [200, 238, 276], loePulse: 300},
  s8: {lines: [18, 120, 238, 432]},
  s9: {typeStart: 10, msg: 52, slam: 112, end: 240},
};

export const g = (s: SceneKey, local: number) => SC[s].from + local;

// ---- Voice-over placement (global frame where each VO clip starts) ----
export const VO_AT: Record<keyof typeof vo, number> = {
  s0: g('s0', 24),
  s1: g('s1', 76),
  s2: g('s2', 112),
  s3: g('s3', 150),
  s4: g('s4', 26),
  s5: g('s5', 190),
  s9: g('s9', 132),
};
export const VO = vo;

// ---- Counters: the visual spine. LOE never moves. ----
const ASK_AT = [g('s1', EV.s1.post), g('s4', EV.s4.send), g('s7', EV.s7.post)];
const DATES = ['NOV 25', 'NOV 26', 'NOV 27', 'NOV 28', 'NOV 29', 'NOV 30', 'DEC 1', 'DEC 2', 'DEC 3'];
// Day N = Nth calendar day of waiting, counting Nov 25 as day 1 (Dec 3 = day 9).
const DAY_AT: number[] = [
  SC.s1.from, // day 1, Nov 25
  ...Array.from({length: EV.s4.flips}, (_, i) => g('s4', EV.s4.flipStart + (i + 1) * EV.s4.flipEvery)), // days 2..8
  SC.s7.from, // day 9, Dec 3
];
export const LOE_FAILS = [g('s3', EV.s3.loeFail), g('s5', EV.s5.loeFail), g('s7', EV.s7.loePulse), g('s9', EV.s9.slam + 40)];

export type CounterState = {
  visible: boolean;
  asked: number;
  askedSince: number; // frames since last change (for pop)
  day: number; // 0 = not started
  daySince: number;
  date: string;
  loe: 0; // typed as literal 0 on purpose
  loeRing: number; // 0..1 highlight intensity
  dim: number; // 0..1 opacity multiplier
};

const countPassed = (arr: number[], f: number) => arr.filter((x) => f >= x).length;
const sinceLast = (arr: number[], f: number) => {
  const p = arr.filter((x) => f >= x);
  return p.length ? f - p[p.length - 1] : 9999;
};

export const counterState = (f: number): CounterState => {
  const day = countPassed(DAY_AT, f);
  const ringSince = sinceLast(LOE_FAILS, f);
  let ring = 0;
  if (ringSince < 40) ring = Math.sin((ringSince / 40) * Math.PI);
  let dim = 1;
  if (f >= SC.s8.from && f < SC.s9.from) dim = 0.35;
  return {
    // Hidden while Scene 9's full-screen scoreboard is up (it *is* the counters).
    visible: f >= SC.title.from && !(f >= g('s9', EV.s9.slam) && f < g('s9', EV.s9.end)),
    asked: countPassed(ASK_AT, f),
    askedSince: sinceLast(ASK_AT, f),
    day,
    daySince: sinceLast(DAY_AT, f),
    date: day ? DATES[day - 1] : '',
    loe: 0,
    loeRing: ring,
    dim,
  };
};

// ---- Vertical cutdown: Scenes 0, 5, 7, 9 ----
export const VERTICAL_SEGMENTS: {scene: SceneKey; from: number; dur: number}[] = (() => {
  let at = 0;
  return (['s0', 's5', 's7', 's9'] as SceneKey[]).map((s) => {
    const seg = {scene: s, from: at, dur: SC[s].dur};
    at += SC[s].dur;
    return seg;
  });
})();
export const VERTICAL_TOTAL = VERTICAL_SEGMENTS.reduce((a, s) => a + s.dur, 0);
