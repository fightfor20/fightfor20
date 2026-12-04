import React from 'react';
import {Avatar} from './Avatar';
import {C, FONT} from '../theme';
import {caretOn, ip} from '../util';

export type Msg = {
  id: string;
  who: string;
  time?: string;
  at: number; // local frame the message lands
  body: React.ReactNode;
  cont?: boolean; // continuation row (same author, no header)
  dividerBefore?: string; // date divider rendered above this message
};

const Divider: React.FC<{text: string}> = ({text}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '6px 28px', color: C.ink2, fontSize: 18, fontWeight: 700}}>
    <div style={{flex: 1, height: 1, background: C.line}} />
    <div style={{border: `1px solid ${C.line}`, borderRadius: 20, padding: '4px 16px'}}>{text}</div>
    <div style={{flex: 1, height: 1, background: C.line}} />
  </div>
);

const MessageRow: React.FC<{m: Msg; f: number; size: number}> = ({m, f, size}) => {
  const t = f - m.at;
  if (t < 0) return null;
  if (m.dividerBefore) {
    const {dividerBefore, ...rest} = m;
    return (
      <>
        <Divider text={dividerBefore} />
        <MessageRow m={rest} f={f} size={size} />
      </>
    );
  }
  const o = ip(t, [0, 6], [0, 1]);
  const y = ip(t, [0, 6], [14, 0]);
  const flash = ip(t, [0, 4, 40], [0, 1, 0]);
  return (
    <div
      style={{
        display: 'flex',
        gap: 18,
        padding: m.cont ? '2px 28px 6px 102px' : '14px 28px 6px',
        opacity: o,
        transform: `translateY(${y}px)`,
        background: `rgba(255, 236, 170, ${flash * 0.35})`,
      }}
    >
      {!m.cont && <Avatar who={m.who} size={56} />}
      <div style={{flex: 1, minWidth: 0}}>
        {!m.cont && (
          <div style={{display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 2}}>
            <span style={{fontWeight: 800, fontSize: size, color: C.ink}}>{m.who}</span>
            {m.time ? <span style={{fontSize: size * 0.7, color: C.ink2}}>{m.time}</span> : null}
          </div>
        )}
        <div style={{fontSize: size, lineHeight: 1.42, color: C.ink}}>{m.body}</div>
      </div>
    </div>
  );
};

export const Sidebar: React.FC<{active: string}> = ({active}) => {
  const item = (label: string, key: string, prefix: string) => (
    <div
      key={key}
      style={{
        padding: '7px 22px',
        margin: '1px 10px',
        borderRadius: 8,
        background: active === key ? C.sidebarActive : 'transparent',
        color: active === key ? '#fff' : C.sidebarText,
        fontWeight: active === key ? 700 : 500,
        fontSize: 22,
        display: 'flex',
        gap: 10,
      }}
    >
      <span style={{opacity: 0.8, width: 18}}>{prefix}</span>
      {label}
    </div>
  );
  return (
    <div style={{width: 290, background: C.sidebar, paddingTop: 22, flexShrink: 0}}>
      <div style={{color: '#fff', fontWeight: 800, fontSize: 26, padding: '0 26px 22px', borderBottom: '1px solid #ffffff1c'}}>
        Workspace
      </div>
      <div style={{color: C.sidebarText, fontSize: 17, padding: '20px 26px 6px', letterSpacing: 0.5}}>Channels</div>
      {item('general', 'general', '#')}
      {item('eng-primebites', 'eng', '#')}
      <div style={{color: C.sidebarText, fontSize: 17, padding: '20px 26px 6px', letterSpacing: 0.5}}>Direct messages</div>
      {item('Ragib', 'Ragib', '●')}
      {item('Steve', 'Steve', '●')}
      {item('James', 'James', '●')}
    </div>
  );
};

export const SlackFrame: React.FC<{
  f: number;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  active: string;
  messages: Msg[];
  composer?: string;
  composerPlaceholder: string;
  typing?: string | null;
  right?: React.ReactNode;
  divider?: string;
  size?: number;
  style?: React.CSSProperties;
}> = ({f, title, subtitle, active, messages, composer, composerPlaceholder, typing, right, divider, size = 27, style}) => (
  <div
    style={{
      position: 'absolute',
      left: 60,
      top: 160,
      width: 1800,
      height: 870,
      borderRadius: 16,
      overflow: 'hidden',
      background: C.bg,
      boxShadow: '0 30px 80px rgba(0,0,0,.18), 0 0 0 1px rgba(0,0,0,.06)',
      display: 'flex',
      fontFamily: FONT,
      ...style,
    }}
  >
    <Sidebar active={active} />
    <div style={{flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0}}>
      <div
        style={{
          height: 76,
          borderBottom: `1px solid ${C.line}`,
          display: 'flex',
          alignItems: 'center',
          padding: '0 28px',
          gap: 18,
          flexShrink: 0,
        }}
      >
        <div style={{fontWeight: 800, fontSize: 28, color: C.ink}}>{title}</div>
        <div style={{flex: 1}} />
        {subtitle}
      </div>
      <div style={{flex: 1, display: 'flex', minHeight: 0}}>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0}}>
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              overflow: 'hidden',
              paddingBottom: 8,
            }}
          >
            {divider ? <Divider text={divider} /> : null}
            {messages.map((m) => (
              <MessageRow key={m.id} m={m} f={f} size={size} />
            ))}
          </div>
          <div style={{padding: '0 28px 10px', flexShrink: 0}}>
            <div
              style={{
                border: `1.5px solid ${composer ? '#8d8d8d' : C.line}`,
                borderRadius: 12,
                padding: '16px 20px',
                fontSize: 24,
                minHeight: 34,
                maxHeight: 190,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                color: composer ? C.ink : '#9a9a9a',
                lineHeight: 1.4,
              }}
            >
              <div>
                {composer || composerPlaceholder}
                {composer ? <span style={{opacity: caretOn(f) ? 1 : 0, color: C.ink}}>|</span> : null}
              </div>
            </div>
            <div style={{height: 26, fontSize: 18, color: C.ink2, paddingTop: 4}}>
              {typing ? (
                <span>
                  <b>{typing}</b> is typing{'.'.repeat(1 + (Math.floor(f / 8) % 3))}
                </span>
              ) : null}
            </div>
          </div>
        </div>
        {right}
      </div>
    </div>
  </div>
);
