import React from 'react';
import {MONO} from '../theme';
import {caretOn, ip, typed} from '../util';

/** Typewriter date stamp, top-left (the counters own the top-right). */
export const DateStamp: React.FC<{f: number; text: string; start?: number; dark?: boolean}> = ({
  f,
  text,
  start = 0,
  dark,
}) => {
  const shown = typed(text, f, start, 1.6);
  const slam = ip(f - start, [0, 5], [1.25, 1]);
  return (
    <div
      style={{
        position: 'absolute',
        left: 64,
        top: 52,
        fontFamily: MONO,
        fontWeight: 800,
        fontSize: 44,
        letterSpacing: 1,
        color: dark ? '#fff' : '#1d1c1d',
        transform: `scale(${slam})`,
        transformOrigin: 'left center',
      }}
    >
      {shown}
      <span style={{opacity: shown.length < text.length || caretOn(f) ? 1 : 0}}>_</span>
    </div>
  );
};
