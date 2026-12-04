import React from 'react';
import {FONT} from '../theme';

/** Simple, neutral stand-in figure. No likeness, no caricature. */
export const Figure: React.FC<{
  name: string;
  color: string;
  armAngle?: number | null; // radians, screen space; null = arms down
  scale?: number;
  dark?: boolean;
}> = ({name, color, armAngle = null, scale = 1, dark}) => {
  const w = 200, h = 380;
  const sx = 100, sy = 150; // shoulder
  const len = 120;
  const ax = armAngle == null ? sx + 30 : sx + Math.cos(armAngle) * len;
  const ay = armAngle == null ? sy + 110 : sy + Math.sin(armAngle) * len;
  const skin = dark ? '#d9d4cc' : '#c9b8a6';
  return (
    <div style={{width: w, height: h + 50, transform: `scale(${scale})`, transformOrigin: 'bottom center', position: 'relative'}}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{overflow: 'visible'}}>
        <ellipse cx={100} cy={372} rx={70} ry={12} fill="rgba(0,0,0,.12)" />
        <rect x={68} y={250} width={26} height={120} rx={12} fill="#3b3f46" />
        <rect x={106} y={250} width={26} height={120} rx={12} fill="#3b3f46" />
        <rect x={56} y={128} width={88} height={140} rx={34} fill={color} />
        <line x1={sx - 30} y1={sy} x2={sx - 38} y2={sy + 108} stroke={color} strokeWidth={22} strokeLinecap="round" />
        <circle cx={100} cy={82} r={40} fill={skin} />
        <line x1={sx + 26} y1={sy} x2={ax} y2={ay} stroke={color} strokeWidth={22} strokeLinecap="round" />
        <circle cx={ax} cy={ay} r={12} fill={skin} />
      </svg>
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          textAlign: 'center',
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 34,
          color: dark ? '#fff' : '#222',
        }}
      >
        {name}
      </div>
    </div>
  );
};
