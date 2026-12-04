import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DateStamp} from '../components/DateStamp';
import {Sfx} from '../components/Sfx';
import {Avatar} from '../components/Avatar';
import {Figure} from '../components/Figure';
import {C, FONT, MONO} from '../theme';
import {EV} from '../timeline';
import {caretOn, easeInOut, easeOut, ip, typed, typedWords} from '../util';
import * as Q from '../script';
import {Scene9Form} from './Signup';

// ------------------------------------------------------------ Email client
const EmailWindow: React.FC<{
  from: string;
  to: string;
  date?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  folder: string;
}> = ({from, to, date, children, footer, folder}) => (
  <div
    style={{
      position: 'absolute',
      left: 60,
      top: 160,
      width: 1800,
      height: 870,
      background: '#fff',
      borderRadius: 16,
      overflow: 'hidden',
      boxShadow: '0 30px 80px rgba(0,0,0,.18), 0 0 0 1px rgba(0,0,0,.06)',
      display: 'flex',
      fontFamily: FONT,
    }}
  >
    <div style={{width: 250, background: '#f3f2f0', borderRight: `1px solid ${C.line}`, padding: '28px 0', flexShrink: 0}}>
      {['Inbox', 'Sent', 'Drafts', 'Archive'].map((x) => (
        <div
          key={x}
          style={{
            padding: '10px 30px',
            fontSize: 23,
            fontWeight: folder === x ? 800 : 500,
            color: folder === x ? C.ink : C.ink2,
            background: folder === x ? '#e4e2de' : 'transparent',
          }}
        >
          {x}
        </div>
      ))}
    </div>
    <div style={{flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0}}>
      <div style={{padding: '28px 44px 20px', borderBottom: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 18}}>
        <Avatar who={from} size={58} />
        <div style={{flex: 1}}>
          <div style={{fontSize: 26, fontWeight: 800, color: C.ink}}>{from}</div>
          <div style={{fontSize: 21, color: C.ink2}}>to {to}</div>
        </div>
        {date ? <div style={{fontSize: 21, color: C.ink2}}>{date}</div> : null}
      </div>
      <div style={{flex: 1, padding: '34px 44px', overflow: 'hidden'}}>{children}</div>
      {footer}
    </div>
  </div>
);

// ----------------------------------------------------------------- SCENE 4
const MONTHS = ['NOV', 'NOV', 'NOV', 'NOV', 'NOV', 'NOV', 'DEC', 'DEC'];
const DAYS = [25, 26, 27, 28, 29, 30, 1, 2];
const CalPage: React.FC<{i: number; style?: React.CSSProperties}> = ({i, style}) => (
  <div
    style={{
      position: 'absolute',
      left: 760,
      top: 250,
      width: 400,
      height: 460,
      background: '#fff',
      borderRadius: 14,
      boxShadow: '0 20px 50px rgba(0,0,0,.18)',
      overflow: 'hidden',
      fontFamily: FONT,
      textAlign: 'center',
      ...style,
    }}
  >
    <div style={{background: '#c8382e', color: '#fff', fontSize: 64, fontWeight: 800, padding: '22px 0', letterSpacing: 6}}>{MONTHS[i]}</div>
    <div style={{fontSize: 230, fontWeight: 900, color: '#222', lineHeight: 1.35}}>{DAYS[i]}</div>
  </div>
);

export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const e = EV.s4;
  const calOut = ip(f, [e.email - 8, e.email], [1, 0]);
  const pages: React.ReactNode[] = [];
  if (calOut > 0) {
    for (let i = 7; i >= 0; i--) {
      const tearAt = e.flipStart + (i + 1) * e.flipEvery; // page i is torn away at tearAt
      const t = f - tearAt;
      if (i < 7 && t > 10) continue;
      const torn = i < 7 && t >= 0;
      pages.push(
        <CalPage
          key={i}
          i={i}
          style={
            torn
              ? {transform: `translate(${t * 30}px, ${t * t * 5}px) rotate(${t * 6}deg)`, opacity: ip(t, [5, 10], [1, 0]), transformOrigin: 'top left', zIndex: 2}
              : {}
          }
        />,
      );
    }
  }
  const body = Q.JOHN_EMAIL.join('\n');
  const shown = typed(body, f, e.typeStart, 6.4);
  const sent = f >= e.send;
  const winIn = ip(f, [e.email, e.email + 12], [0, 1], easeOut);
  return (
    <AbsoluteFill style={{background: C.desk}}>
      <div style={{opacity: calOut}}>{pages}</div>
      {f >= e.email && (
        <>
          <DateStamp f={f} start={e.email + 2} text={'DECEMBER 2, 2026 — 9:26 PM'} />
          <div style={{opacity: winIn, transform: `translateY(${(1 - winIn) * 30}px)`}}>
            <EmailWindow
              from="John"
              to="Steve"
              folder={sent ? 'Sent' : 'Drafts'}
              date={sent ? 'Dec 2, 9:26 PM' : undefined}
              footer={
                <div style={{padding: '0 44px 30px', display: 'flex', alignItems: 'center', gap: 20}}>
                  <div
                    style={{
                      background: sent ? '#8fae8b' : '#1a73e8',
                      color: '#fff',
                      fontWeight: 800,
                      fontSize: 24,
                      padding: '14px 36px',
                      borderRadius: 30,
                      transform: `scale(${ip(f, [e.send - 4, e.send, e.send + 5], [1, 0.92, 1])})`,
                    }}
                  >
                    {sent ? 'Sent' : 'Send'}
                  </div>
                </div>
              }
            >
              <div style={{fontSize: 27, lineHeight: 1.5, color: C.ink, whiteSpace: 'pre-wrap'}}>
                {shown.split('\n').map((p, i) => (
                  <div key={i} style={{marginBottom: 18}}>
                    {p}
                    {!sent && i === shown.split('\n').length - 1 ? <span style={{opacity: caretOn(f) ? 1 : 0}}>|</span> : null}
                  </div>
                ))}
              </div>
            </EmailWindow>
          </div>
        </>
      )}
      <Sfx at={e.send} name="whoosh" vol={0.6} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------- SCENE 5
const RECEIPT: [string, string][] = [
  ['SECOND OPINION', 'NOT PROVIDED'],
  ['LOE', 'NOT PROVIDED'],
  ['EPIC OR SMALL', 'NOT PROVIDED'],
  ['DIRECTION TO THE CHANNEL', 'PROVIDED'],
];
const leader = (a: string, b: string, width = 46) => `${a} ${'.'.repeat(Math.max(3, width - a.length - b.length - 2))} ${b}`;

export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const e = EV.s5;
  const shown = typedWords(Q.STEVE, f, e.wordsStart, e.fpw);
  const done = shown.length === Q.STEVE.length;
  const push = ip(f, [e.sting, 360], [1, 1.16], easeInOut);
  const rIn = ip(f, [e.receipt - 10, e.receipt], [0, 1], easeOut);
  return (
    <AbsoluteFill style={{background: C.desk}}>
      <AbsoluteFill style={{transform: `scale(${push})`, transformOrigin: '960px 380px'}}>
        <EmailWindow from="Steve" to="John" folder="Inbox">
          <div style={{fontSize: 50, lineHeight: 1.4, color: C.ink, fontWeight: 600, maxWidth: 1350}}>
            {shown}
            <span style={{opacity: !done || caretOn(f) ? (f < e.wordsStart && !caretOn(f) ? 0 : 1) : 0, fontWeight: 300}}>|</span>
          </div>
        </EmailWindow>
      </AbsoluteFill>
      {f >= e.receipt - 10 && (
        <div
          style={{
            position: 'absolute',
            left: 960 - 470,
            top: 590,
            width: 940,
            background: C.paper,
            boxShadow: '0 18px 40px rgba(0,0,0,.22)',
            padding: '28px 40px 36px',
            fontFamily: MONO,
            fontSize: 30,
            color: '#1d1d1d',
            opacity: rIn,
            transform: `translateY(${(1 - rIn) * -40}px)`,
            clipPath: 'polygon(0 0, 100% 0, 100% 96%, 97% 100%, 94% 96%, 91% 100%, 88% 96%, 85% 100%, 82% 96%, 79% 100%, 76% 96%, 73% 100%, 70% 96%, 67% 100%, 64% 96%, 61% 100%, 58% 96%, 55% 100%, 52% 96%, 49% 100%, 46% 96%, 43% 100%, 40% 96%, 37% 100%, 34% 96%, 31% 100%, 28% 96%, 25% 100%, 22% 96%, 19% 100%, 16% 96%, 13% 100%, 10% 96%, 7% 100%, 4% 96%, 0 100%)',
          }}
        >
          {RECEIPT.map(([a, b], i) => (
            <div key={a} style={{whiteSpace: 'pre', lineHeight: 1.7, fontWeight: i === 3 ? 800 : 500}}>
              {typed(leader(a, b), f, e.receipt + i * 15, 4)}
            </div>
          ))}
        </div>
      )}
      <Sfx at={e.sting} name="sting" vol={0.75} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------- SCENE 6
export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const e = EV.s6;
  const draft = f < e.send ? typed(Q.JOHN_PHONE, f, e.typeStart, 0.85) : '';
  const sentT = f - e.send;
  return (
    <AbsoluteFill style={{background: C.desk, fontFamily: FONT}}>
      <div
        style={{
          position: 'absolute',
          left: 960 - 250,
          top: 90,
          width: 500,
          height: 940,
          borderRadius: 64,
          background: '#111',
          padding: 16,
          boxSizing: 'border-box',
          boxShadow: '0 30px 80px rgba(0,0,0,.3)',
        }}
      >
        <div style={{width: '100%', height: '100%', borderRadius: 50, background: '#fff', overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>
          <div style={{height: 40, display: 'flex', justifyContent: 'center', paddingTop: 12}}>
            <div style={{width: 120, height: 30, borderRadius: 20, background: '#111'}} />
          </div>
          <div style={{textAlign: 'center', padding: '14px 0 16px', borderBottom: '1px solid #eee'}}>
            <div style={{display: 'flex', justifyContent: 'center'}}>
              <Avatar who="Steve" size={56} />
            </div>
            <div style={{fontSize: 20, marginTop: 6, color: '#222'}}>Steve</div>
          </div>
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '18px 18px'}}>
            {sentT >= 0 && (
              <div
                style={{
                  alignSelf: 'flex-end',
                  background: '#0a7cff',
                  color: '#fff',
                  fontSize: 30,
                  padding: '14px 22px',
                  borderRadius: 28,
                  maxWidth: '85%',
                  transform: `translateY(${ip(sentT, [0, 6], [40, 0], easeOut)}px) scale(${ip(sentT, [0, 6], [0.8, 1], easeOut)})`,
                  transformOrigin: 'bottom right',
                }}
              >
                {Q.JOHN_PHONE}
              </div>
            )}
          </div>
          <div style={{padding: '12px 18px 34px', display: 'flex', gap: 10, alignItems: 'center'}}>
            <div style={{flex: 1, border: '1.5px solid #d0d0d0', borderRadius: 24, padding: '10px 18px', fontSize: 24, minHeight: 32, color: draft ? '#111' : '#aaa'}}>
              {draft || (sentT >= 0 ? 'Message' : '')}
              {sentT < 0 ? <span style={{opacity: caretOn(f) ? 1 : 0, color: '#0a7cff'}}>|</span> : null}
            </div>
            <div style={{width: 44, height: 44, borderRadius: 22, background: draft ? '#0a7cff' : '#cfd8e3', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 900}}>
              {'↑'}
            </div>
          </div>
        </div>
      </div>
      <Sfx at={e.send} name="phone" vol={0.6} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------- SCENE 8
export const Scene8: React.FC = () => {
  const f = useCurrentFrame();
  const e = EV.s8;
  return (
    <AbsoluteFill style={{background: '#000', fontFamily: FONT, alignItems: 'center'}}>
      <div style={{position: 'absolute', top: -150, opacity: ip(f, [0, 15], [0, 1])}}>
        <Figure name="John" color="#2f7d6d" scale={0.48} dark />
      </div>
      <div style={{position: 'absolute', top: 330, width: 1360, display: 'flex', flexDirection: 'column', gap: 30}}>
        {Q.JOHN_S8.map((line, i) => {
          const o = ip(f, [e.lines[i], e.lines[i] + 14], [0, 1]);
          const last = i === Q.JOHN_S8.length - 1;
          return (
            <div
              key={i}
              style={{
                color: '#fff',
                fontSize: last ? 38 : 34,
                fontWeight: last ? 700 : 400,
                lineHeight: 1.42,
                opacity: o,
                marginTop: last ? 14 : 0,
                transform: `translateY(${(1 - o) * 10}px)`,
              }}
            >
              {'“'}
              {line}
              {'”'}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------- SCENE 9
const BOARD: [string, string][] = [
  ['TIMES ASKED', '3'],
  ['DAYS WAITING', '9'],
  ['PEOPLE ASKED', '3'],
  ['LOE ANSWERS', '0'],
];
export const Scene9: React.FC = () => {
  const f = useCurrentFrame();
  const e = EV.s9;
  const boardIn = ip(f, [e.slam, e.slam + 4], [0, 1]);
  const slam = ip(f, [e.slam, e.slam + 6], [1.35, 1], easeOut);
  const endIn = ip(f, [e.end, e.end + 10], [0, 1]);
  const pulse = ip(f - (e.slam + 40), [0, 10, 30], [1, 1.25, 1]);
  return (
    <AbsoluteFill>
      <Scene9Form />
      {f >= e.slam && (
        <AbsoluteFill style={{background: `rgba(8,9,11,${0.94 * boardIn})`, alignItems: 'center', justifyContent: 'center'}}>
          <div style={{transform: `scale(${slam})`, fontFamily: MONO, fontSize: 76, fontWeight: 800, lineHeight: 1.5}}>
            {BOARD.map(([a, b], i) => (
              <div key={a} style={{whiteSpace: 'pre', color: i === 3 ? C.red : C.amber, textShadow: `0 0 18px ${i === 3 ? C.red : C.amber}55`}}>
                {a} {'.'.repeat(24 - a.length)}{' '}
                <span style={{display: 'inline-block', transform: i === 3 ? `scale(${pulse})` : undefined}}>{b}</span>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}
      {f >= e.end && (
        <AbsoluteFill style={{background: '#000', opacity: endIn, alignItems: 'center', justifyContent: 'center', fontFamily: FONT}}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
            <div style={{color: '#fff', fontSize: 96, fontWeight: 900, letterSpacing: 2}}>PLEASE SEE THE CHANNEL</div>
            <div style={{color: '#bdbdbd', fontSize: 40, fontStyle: 'italic'}}>
              Brad is still waiting.<span style={{fontStyle: 'normal', opacity: caretOn(f) ? 1 : 0, marginLeft: 4}}>|</span>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
