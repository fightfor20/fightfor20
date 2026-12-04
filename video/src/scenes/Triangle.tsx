import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Figure} from '../components/Figure';
import {C, FONT, PEOPLE} from '../theme';
import {EV} from '../timeline';
import {easeInOut, ip} from '../util';

const CX = 960, CY = 760, R = 400, SQ = 0.26;
const SIGN = {x: 960, y: 330};

const LINES = [
  'Ragib was instructed to send it to the channel.',
  'Steve sent it to the channel.',
  'James sent it back to Ragib.',
];

export const Triangle: React.FC<{f: number}> = ({f}) => {
  const e = EV.s7;
  const theta = ip(f, [e.spinStart, e.spinEnd], [0, Math.PI * 2], easeInOut);
  const place = (base: number) => {
    const a = base + theta;
    const depth = Math.sin(a);
    const s = 0.78 + 0.26 * ((depth + 1) / 2);
    return {x: CX + R * Math.cos(a), y: CY + R * SQ * depth, s, depth};
  };
  const P = {
    Ragib: place(Math.PI / 2),
    Steve: place(Math.PI / 2 + (2 * Math.PI) / 3),
    James: place(Math.PI / 2 + (4 * Math.PI) / 3),
  };
  const shoulder = (p: {x: number; y: number; s: number}) => ({x: p.x + 26 * p.s, y: p.y - 280 * p.s});
  const head = (p: {x: number; y: number; s: number}) => ({x: p.x, y: p.y - 348 * p.s});
  const aim = (from: {x: number; y: number}, to: {x: number; y: number}) => Math.atan2(to.y - from.y, to.x - from.x);
  const target = {
    Ragib: SIGN,
    Steve: SIGN,
    James: head(P.Ragib),
  } as const;
  const order = (Object.keys(P) as (keyof typeof P)[]).sort((a, b) => P[a].depth - P[b].depth);
  return (
    <AbsoluteFill style={{background: C.void, fontFamily: FONT}}>
      <div
        style={{
          position: 'absolute',
          left: CX - R - 160,
          top: CY - R * SQ - 60,
          width: (R + 160) * 2,
          height: (R * SQ + 60) * 2,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(0,0,0,.07), rgba(0,0,0,0) 70%)',
        }}
      />
      {/* the channel */}
      <div style={{position: 'absolute', left: SIGN.x, top: SIGN.y, transform: 'translate(-50%, -50%)'}}>
        <div style={{width: 2, height: 200, background: '#bbb', position: 'absolute', left: '50%', bottom: '100%'}} />
        <div
          style={{
            background: '#fff',
            border: '3px solid #2b2230',
            borderRadius: 14,
            padding: '16px 34px',
            fontSize: 46,
            fontWeight: 800,
            color: '#2b2230',
            boxShadow: '0 12px 30px rgba(0,0,0,.12)',
            transform: `rotate(${Math.sin(f / 22) * 1.5}deg)`,
          }}
        >
          # eng-primebites
        </div>
      </div>
      {order.map((name) => {
        const p = P[name];
        const sh = shoulder(p);
        return (
          <div
            key={name}
            style={{position: 'absolute', left: p.x - 100, top: p.y - 430, width: 200, height: 430}}
          >
            <Figure name={name} color={PEOPLE[name].color} armAngle={aim(sh, target[name])} scale={p.s} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 64, top: 50, display: 'flex', flexDirection: 'column', gap: 10}}>
        {LINES.map((l, i) => (
          <div
            key={l}
            style={{
              fontSize: 36,
              fontWeight: 600,
              color: '#222',
              opacity: ip(f, [e.lines[i], e.lines[i] + 10], [0, 1]),
              transform: `translateY(${ip(f, [e.lines[i], e.lines[i] + 10], [10, 0])}px)`,
            }}
          >
            {l}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
