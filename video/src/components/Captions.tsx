import React from 'react';
import {VO, VO_AT} from '../timeline';
import {FONT, FPS} from '../theme';

export const activeCaption = (f: number): string | null => {
  for (const key of Object.keys(VO) as (keyof typeof VO)[]) {
    const at = VO_AT[key];
    for (const c of VO[key].chunks) {
      const a = at + Math.round(c.start * FPS);
      const b = at + Math.round(c.end * FPS) + 6;
      if (f >= a && f < b) return c.text;
    }
  }
  return null;
};

export const Caption: React.FC<{f: number; maxWidth?: number; size?: number}> = ({f, maxWidth = 1300, size = 40}) => {
  const text = activeCaption(f);
  if (!text) return null;
  return (
    <div
      style={{
        maxWidth,
        background: 'rgba(0,0,0,0.72)',
        color: '#fff',
        fontFamily: FONT,
        fontSize: size,
        fontWeight: 500,
        lineHeight: 1.3,
        padding: '10px 22px 12px',
        borderRadius: 8,
        textAlign: 'center',
      }}
    >
      {text}
    </div>
  );
};
