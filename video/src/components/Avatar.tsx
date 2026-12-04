import React from 'react';
import {FONT, PEOPLE} from '../theme';

export const Avatar: React.FC<{who: string; size?: number; color?: string; label?: string}> = ({
  who,
  size = 52,
  color,
  label,
}) => {
  const p = PEOPLE[who] ?? {initial: label ?? '', color: color ?? '#999'};
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.22,
        background: color ?? p.color,
        color: '#fff',
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: size * 0.46,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {label ?? p.initial}
    </div>
  );
};
