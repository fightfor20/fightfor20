import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FONT} from '../theme';
import {ip} from '../util';

export const TypingDots: React.FC<{f: number; size?: number; color?: string}> = ({f, size = 18, color = '#bbb'}) => (
  <div style={{display: 'flex', gap: size * 0.6}}>
    {[0, 1, 2].map((i) => {
      const phase = ((f + i * 6) % 30) / 30;
      const lift = Math.max(0, Math.sin(phase * Math.PI * 2));
      return (
        <div
          key={i}
          style={{
            width: size,
            height: size,
            borderRadius: size,
            background: color,
            opacity: 0.4 + 0.6 * lift,
            transform: `translateY(${-lift * size * 0.4}px)`,
          }}
        />
      );
    })}
  </div>
);

export const TitleCard: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center', fontFamily: FONT}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 26}}>
        <div style={{color: '#fff', fontSize: 104, fontWeight: 900, letterSpacing: 2, opacity: ip(f, [0, 4], [0, 1])}}>
          PLEASE SEE THE CHANNEL
        </div>
        <div style={{paddingLeft: 6}}>
          <TypingDots f={f} />
        </div>
        <div style={{color: '#9a9a9a', fontSize: 30, fontStyle: 'italic', opacity: ip(f, [14, 26], [0, 1])}}>
          A true story. The quotes are real. The question is still open.
        </div>
      </div>
    </AbsoluteFill>
  );
};
