import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {SignupForm, MAX_SCROLL} from '../components/SignupForm';
import {Sfx} from '../components/Sfx';
import {EV} from '../timeline';
import {easeInOut, ip} from '../util';

const PC = 'P0G 1K0';
const reveal = (f: number, start: number, fpc: number) =>
  f < start ? '' : PC.slice(0, Math.min(PC.length, Math.floor((f - start) / fpc) + 1));
const clicks = (start: number, fpc: number) =>
  Array.from({length: PC.length}, (_, i) => <Sfx key={`${start}-${i}`} at={start + i * fpc} name={`key${i % 4}`} vol={0.4} />);

export const Scene0: React.FC = () => {
  const f = useCurrentFrame();
  const e = EV.s0;
  const open = f >= e.open && f < e.close;
  let scroll = 0;
  if (f < 72) scroll = ip(f, [20, 70], [0, MAX_SCROLL], easeInOut);
  else if (f < 92) scroll = ip(f, [72, 88], [MAX_SCROLL, 0], easeInOut);
  else scroll = ip(f, [92, 134], [0, MAX_SCROLL]);
  const px = f < e.close ? ip(f, [0, 12], [1320, 1000], easeInOut) : ip(f, [e.close, e.close + 8], [1000, 1410], easeInOut);
  const py = f < e.close ? ip(f, [0, 12], [860, 585], easeInOut) + (open ? 150 : 0) : ip(f, [e.close, e.close + 8], [735, 545], easeInOut);
  let zip = '';
  let error = false;
  if (f >= e.type1 && f < e.clear) zip = reveal(f, e.type1, 4);
  if (f >= e.type2) zip = reveal(f, e.type2, 3);
  if ((f >= e.err1 && f < e.clear) || f >= e.err2) error = true;
  const errStart = f >= e.err2 ? e.err2 : e.err1;
  return (
    <AbsoluteFill style={{opacity: ip(f, [0, 8], [0, 1])}}>
      <SignupForm
        f={f}
        dropdownOpen={open}
        scroll={scroll}
        zip={zip}
        zipFocus={f >= e.close}
        error={error}
        errorOpacity={ip(f - errStart, [0, 8], [0, 1])}
        pointer={{x: px, y: py}}
      />
      {clicks(e.type1, 4)}
      <Sfx at={e.err1} name="thunk" vol={0.7} />
      <Sfx at={e.clear} name="key1" vol={0.45} />
      {clicks(e.type2, 3)}
      <Sfx at={e.err2} name="thunk" vol={0.7} />
    </AbsoluteFill>
  );
};

export const Scene9Form: React.FC = () => {
  const f = useCurrentFrame();
  const e = EV.s9;
  return (
    <AbsoluteFill>
      <SignupForm
        f={f}
        dropdownOpen
        scroll={MAX_SCROLL}
        zip={reveal(f, e.typeStart, 5)}
        zipFocus
        error={false}
        hint={ip(f, [e.msg, e.msg + 18], [0, 1])}
        pointer={null}
      />
      {clicks(e.typeStart, 5)}
    </AbsoluteFill>
  );
};
