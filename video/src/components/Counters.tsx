import React from 'react';
import {CounterState} from '../timeline';
import {C, MONO} from '../theme';

const pop = (since: number) => (since < 18 ? 1 + 0.28 * Math.exp(-since / 5) * Math.cos(since / 3) : 1);

const Panel: React.FC<{
  label: string;
  value: string;
  sub?: string;
  scale?: number;
  ring?: number;
  color?: string;
  big?: boolean;
}> = ({label, value, sub, scale = 1, ring = 0, color = C.amber, big}) => (
  <div
    style={{
      background: '#0e1013',
      border: '2px solid #2b3038',
      borderRadius: 12,
      padding: big ? '18px 26px' : '10px 16px 8px',
      minWidth: big ? 300 : 150,
      boxShadow: `0 6px 18px rgba(0,0,0,.25), 0 0 0 ${ring * 7}px rgba(255,90,79,${ring * 0.8})`,
      fontFamily: MONO,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
    }}
  >
    <div style={{color: '#9aa3ad', fontSize: big ? 22 : 13, letterSpacing: 2, fontWeight: 600}}>{label}</div>
    <div style={{display: 'flex', alignItems: 'baseline', gap: 10}}>
      <div
        style={{
          color,
          fontSize: big ? 110 : 46,
          fontWeight: 800,
          lineHeight: 1.05,
          transform: `scale(${scale})`,
          transformOrigin: 'left center',
          textShadow: `0 0 14px ${color}55`,
        }}
      >
        {value}
      </div>
      {sub ? <div style={{color: '#cfd5db', fontSize: big ? 28 : 16, fontWeight: 600}}>{sub}</div> : null}
    </div>
  </div>
);

export const Counters: React.FC<{s: CounterState; layout?: 'row' | 'column'; big?: boolean}> = ({
  s,
  layout = 'row',
  big,
}) => {
  if (!s.visible) return null;
  return (
    <div style={{display: 'flex', flexDirection: layout, gap: big ? 18 : 12, opacity: s.dim}}>
      <Panel label="TIMES ASKED" value={String(s.asked)} scale={pop(s.askedSince)} big={big} />
      <Panel
        label="DAYS WAITING"
        value={s.day ? String(s.day) : '–'}
        sub={s.date}
        scale={pop(s.daySince)}
        big={big}
      />
      <Panel label="LOE ANSWERS RECEIVED" value={String(s.loe)} ring={s.loeRing} color={C.red} big={big} />
    </div>
  );
};
