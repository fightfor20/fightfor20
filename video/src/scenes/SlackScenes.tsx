import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Msg, SlackFrame} from '../components/Slack';
import {Avatar} from '../components/Avatar';
import {DateStamp} from '../components/DateStamp';
import {Sfx} from '../components/Sfx';
import {SignupForm, MAX_SCROLL} from '../components/SignupForm';
import {C, FONT, MONO} from '../theme';
import {EV} from '../timeline';
import {easeInOut, easeOut, ip, typed} from '../util';
import * as Q from '../script';
import {Triangle} from './Triangle';

const BradCard: React.FC = () => (
  <div style={{marginTop: 10, borderLeft: '5px solid #d0d0d0', padding: '10px 22px', background: '#f8f8f8', borderRadius: 6, maxWidth: 1180}}>
    <div style={{fontSize: 19, color: C.ink2, fontWeight: 700, marginBottom: 6}}>Forwarded email</div>
    <div style={{fontSize: 24, lineHeight: 1.42, color: '#333'}}>{Q.BRAD_EMAIL}</div>
    <div style={{fontSize: 22, color: C.ink2, marginTop: 6, fontStyle: 'italic'}}>{Q.BRAD_SIG}</div>
  </div>
);

const JohnDM: React.ReactNode = (
  <>
    <div>{Q.JOHN_DM[0]}</div>
    <div style={{marginTop: 10}}>{Q.JOHN_DM[1]}</div>
  </>
);
const RagibMove: React.ReactNode = (
  <>
    {Q.RAGIB_MOVE_A}
    <b>{Q.RAGIB_MOVE_B}</b>
  </>
);

const ChannelTitle = (
  <span>
    <span style={{color: C.ink2, marginRight: 4}}>#</span>eng-primebites
  </span>
);

const MemberChip: React.FC<{n: number}> = ({n}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 10, border: `1px solid ${C.line}`, borderRadius: 10, padding: '6px 14px', fontSize: 22, color: C.ink2, fontWeight: 700}}>
    <span>{'\u{1F464}'}</span>
    {n}
  </div>
);

// ----------------------------------------------------------------- SCENE 1
export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const e = EV.s1;
  const full = Q.JOHN_DM.join('  ');
  const composer = f >= e.composeStart && f < e.post ? typed(full, f, e.composeStart, 6.6) : '';
  const msgs: Msg[] = [
    {id: 'j1', who: 'John', time: '9:06 PM', at: e.post, body: JohnDM},
    {id: 'j1c', who: 'John', at: e.card, cont: true, body: <BradCard />},
  ];
  return (
    <AbsoluteFill style={{background: C.desk}}>
      <DateStamp f={f} text={'NOVEMBER 25, 2026 — 9:06 PM'} />
      <SlackFrame f={f} title="Ragib" active="Ragib" messages={msgs} composer={composer} composerPlaceholder="Message Ragib" divider="Wednesday, November 25th" />
      <Sfx at={e.post} name="pop" />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------- SCENE 2
export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const e = EV.s2;
  const minute = Math.round(ip(f, [0, 24], [6, 19], easeInOut));
  const stamp = `NOVEMBER 25, 2026 — 9:${String(minute).padStart(2, '0')} PM`;
  const dmMsgs: Msg[] = [
    {id: 'j1', who: 'John', time: '9:06 PM', at: -100, body: JohnDM},
    {id: 'j1c', who: 'John', at: -100, cont: true, body: <BradCard />},
    {id: 'r1', who: 'Ragib', time: '9:19 PM', at: e.ragibPost, body: RagibMove},
  ];
  const chMsgs: Msg[] = dmMsgs.map((m) => ({...m, at: -100}));
  // The DM slides sideways and blows open into the public channel.
  const dmX = ip(f, [e.explode, e.explode + 16], [0, -900], easeInOut);
  const dmS = ip(f, [e.explode, e.explode + 16], [1, 0.7], easeInOut);
  const dmO = ip(f, [e.explode + 6, e.explode + 16], [1, 0]);
  const chS = ip(f, [e.explode + 8, e.explode + 30], [0.55, 1], easeOut);
  const chO = ip(f, [e.explode + 8, e.explode + 18], [0, 1]);
  const nAv = f < e.avatars ? 0 : Math.min(12, Math.floor((f - e.avatars) / 6) + 1);
  const members = (
    <div style={{width: 300, borderLeft: `1px solid ${C.line}`, padding: '22px 22px', flexShrink: 0}}>
      <div style={{fontWeight: 800, fontSize: 22, color: C.ink, marginBottom: 18}}>Members</div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18}}>
        {Array.from({length: 12}, (_, i) => {
          const t = f - (e.avatars + i * 6);
          if (t < 0) return <div key={i} />;
          const s = t < 10 ? 1 + 0.35 * Math.sin((t / 10) * Math.PI) : 1;
          return (
            <div key={i} style={{transform: `scale(${ip(t, [0, 3], [0.2, 1]) * s})`}}>
              <Avatar who="" label={'\u{1F464}'} color={['#8a7f99', '#6d8a96', '#9a8a6d', '#7f9a7a'][i % 4]} size={66} />
            </div>
          );
        })}
      </div>
    </div>
  );
  const followComposer = f >= e.followStart && f < e.followPost ? typed(Q.JOHN_FOLLOWUP, f, e.followStart, 3.1) : '';
  const followIn = ip(f, [e.followStart - 10, e.followStart], [0, 1], easeOut);
  return (
    <AbsoluteFill style={{background: C.desk}}>
      <DateStamp f={f + 100} text={stamp} />
      {f < e.explode + 18 && (
        <SlackFrame
          f={f}
          title="Ragib"
          active="Ragib"
          messages={dmMsgs}
          composerPlaceholder="Message Ragib"
          typing={f >= e.ragibTyping && f < e.ragibPost ? 'Ragib' : null}
          style={{transform: `translateX(${dmX}px) scale(${dmS})`, opacity: dmO}}
        />
      )}
      {f >= e.explode + 8 && (
        <SlackFrame
          f={f}
          title={ChannelTitle}
          subtitle={<MemberChip n={1 + nAv} />}
          active="eng"
          messages={chMsgs}
          composerPlaceholder="Message #eng-primebites"
          right={members}
          size={25}
          style={{transform: `scale(${chS})`, opacity: chO}}
        />
      )}
      {f >= e.followStart - 10 && (
        <div
          style={{
            position: 'absolute',
            left: 400,
            top: 560,
            width: 900,
            background: '#fff',
            borderRadius: 14,
            boxShadow: '0 24px 70px rgba(0,0,0,.28), 0 0 0 1px rgba(0,0,0,.08)',
            fontFamily: FONT,
            opacity: followIn,
            transform: `translateY(${(1 - followIn) * 30}px)`,
            overflow: 'hidden',
          }}
        >
          <div style={{padding: '14px 22px', borderBottom: `1px solid ${C.line}`, fontWeight: 800, fontSize: 24, display: 'flex', gap: 12, alignItems: 'center'}}>
            <Avatar who="Ragib" size={34} /> Ragib <span style={{color: C.ink2, fontWeight: 500, fontSize: 19}}>direct message</span>
          </div>
          <div style={{padding: '16px 22px 20px', minHeight: 120, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end'}}>
            {f >= e.followPost ? (
              <div style={{display: 'flex', gap: 16, opacity: ip(f - e.followPost, [0, 5], [0, 1])}}>
                <Avatar who="John" size={48} />
                <div>
                  <div style={{fontWeight: 800, fontSize: 23}}>John</div>
                  <div style={{fontSize: 25, lineHeight: 1.42, color: C.ink}}>{Q.JOHN_FOLLOWUP}</div>
                </div>
              </div>
            ) : (
              <div style={{border: '1.5px solid #8d8d8d', borderRadius: 10, padding: '12px 16px', fontSize: 23, lineHeight: 1.4, color: C.ink}}>
                {followComposer || <span style={{color: '#9a9a9a'}}>Message Ragib</span>}
              </div>
            )}
          </div>
        </div>
      )}
      <Sfx at={e.ragibPost} name="pop" />
      {Array.from({length: 12}, (_, i) => (
        <Sfx key={i} at={e.avatars + i * 6} name="pop" vol={0.32} />
      ))}
      <Sfx at={e.followPost} name="pop" />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------- SCENE 3
const Check: React.FC<{on: boolean; size?: number}> = ({on, size = 38}) => (
  <div
    style={{
      width: size,
      height: size,
      border: '3px solid #222',
      borderRadius: 6,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: size * 0.8,
      fontWeight: 900,
      flexShrink: 0,
    }}
  >
    {on ? '✓' : ''}
  </div>
);

export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const e = EV.s3;
  const msgs: Msg[] = [
    {id: 'r1', who: 'Ragib', time: '9:19 PM', at: -100, body: RagibMove},
    {id: 'c0', who: 'Ragib', at: e.chunks[0], body: Q.RAGIB_CHUNKS[0]},
    {id: 'c1', who: 'Ragib', at: e.chunks[1], cont: true, body: Q.RAGIB_CHUNKS[1]},
    {id: 'c2', who: 'Ragib', at: e.chunks[2], cont: true, body: Q.RAGIB_CHUNKS[2]},
    {id: 'jc', who: 'John', at: e.closePost, body: Q.JOHN_CLOSE},
  ];
  const closeComposer = f >= e.closeCompose && f < e.closePost ? typed(Q.JOHN_CLOSE, f, e.closeCompose, 9) : '';
  const padIn = ip(f, [e.notepad, e.notepad + 12], [0, 1], easeOut);
  // Push in on the empty checkbox row of the notepad, bringing it to centre frame.
  const zt = f < e.pushOut ? ip(f, [e.pushIn, e.pushIn + 46], [0, 1], easeInOut) : ip(f, [e.pushOut, e.pushOut + 20], [1, 0], easeInOut);
  const ZS = 1.8, BX = 1610, BY = 500;
  const zoom = 1 + (ZS - 1) * zt;
  const tx = zt * (960 - BX * ZS) * (zoom - 1) / (ZS - 1) / 1;
  const ty = zt * (520 - BY * ZS) * (zoom - 1) / (ZS - 1) / 1;
  const notepad = (
    <div style={{width: 470, borderLeft: `1px solid ${C.line}`, background: '#f4f3ef', flexShrink: 0, position: 'relative'}}>
      <div
        style={{
          position: 'absolute',
          left: 30,
          top: 90,
          width: 410,
          background: C.paper,
          borderRadius: 6,
          boxShadow: '0 10px 30px rgba(0,0,0,.15)',
          padding: '26px 28px 34px',
          fontFamily: MONO,
          color: '#222',
          transform: `translateX(${(1 - padIn) * 480}px) rotate(-1.2deg)`,
          backgroundImage: 'repeating-linear-gradient(#fbfaf6 0 45px, #dfe6ee 45px 47px)',
        }}
      >
        <div style={{fontSize: 22, fontWeight: 800, marginBottom: 22, letterSpacing: 1}}>THE QUESTION</div>
        <div style={{display: 'flex', gap: 16, alignItems: 'center', marginBottom: 26, opacity: ip(f, [e.notepad + 6, e.notepad + 12], [0, 1])}}>
          <Check on={f >= e.check1} />
          <span style={{fontSize: 24}}>What exists today</span>
        </div>
        <div style={{display: 'flex', gap: 16, alignItems: 'center', opacity: ip(f, [e.item2, e.item2 + 8], [0, 1])}}>
          <Check on={false} />
          <span style={{fontSize: 24, fontWeight: 800}}>What it would take to change it</span>
        </div>
      </div>
    </div>
  );
  const letGo = ip(f, [e.letGo, e.letGo + 10, e.brad - 4, e.brad], [0, 1, 1, 0]);
  return (
    <AbsoluteFill style={{background: C.desk}}>
      <AbsoluteFill style={{transform: `translate(${tx}px, ${ty}px) scale(${zoom})`, transformOrigin: '0 0'}}>
        <SlackFrame
          f={f}
          title={ChannelTitle}
          subtitle={<MemberChip n={13} />}
          active="eng"
          messages={msgs}
          composer={closeComposer}
          composerPlaceholder="Message #eng-primebites"
          typing={f < e.chunks[0] ? 'Ragib' : null}
          right={notepad}
          size={25}
        />
      </AbsoluteFill>
      {letGo > 0 && (
        <AbsoluteFill style={{background: `rgba(0,0,0,${letGo * 0.55})`, alignItems: 'center', justifyContent: 'center'}}>
          <div style={{opacity: letGo, background: '#111', color: '#fff', fontFamily: FONT, fontSize: 40, lineHeight: 1.45, padding: '34px 48px', borderRadius: 14, maxWidth: 1100, fontStyle: 'italic', textAlign: 'center'}}>
            He let it go. The customer did not go anywhere. Brad was still at the signup screen.
          </div>
        </AbsoluteFill>
      )}
      {f >= e.brad && (
        <AbsoluteFill>
          <SignupForm f={f} dropdownOpen={false} scroll={MAX_SCROLL} zip="P0G 1K0" zipFocus error pointer={null} />
        </AbsoluteFill>
      )}
      {e.chunks.map((c) => (
        <Sfx key={c} at={c} name="pop" />
      ))}
      <Sfx at={e.closePost} name="pop" />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------- SCENE 7
export const Scene7: React.FC = () => {
  const f = useCurrentFrame();
  const e = EV.s7;
  const minute = f < e.clockSpin ? 35 : Math.round(ip(f, [e.clockSpin, e.clockSpin + 18], [35, 41], easeInOut));
  const stamp = `DECEMBER 3, 2026 — 2:${minute} PM`;
  const msgs: Msg[] = [
    {id: 'c2', who: 'Ragib', at: -100, body: Q.RAGIB_CHUNKS[2]},
    {id: 'jc', who: 'John', at: -100, body: Q.JOHN_CLOSE},
    {id: 'jr', who: 'John', time: '2:35 PM', at: e.post, body: Q.JOHN_REPOST, dividerBefore: 'Thursday, December 3rd'},
    {id: 'ja', who: 'James', time: '2:41 PM', at: e.jamesPost, body: Q.JAMES},
  ];
  const composer = f >= e.composeStart && f < e.post ? typed(Q.JOHN_REPOST, f, e.composeStart, 4.2) : '';
  const back = ip(f, [e.pullBack, e.pullBack + 24], [0, 1], easeInOut);
  return (
    <AbsoluteFill style={{background: C.desk}}>
      {back < 1 && (
        <AbsoluteFill style={{transform: `scale(${1 - back * 0.6})`, opacity: 1 - back}}>
          <DateStamp f={f} text={stamp} />
          <SlackFrame
            f={f}
            title={ChannelTitle}
            subtitle={<MemberChip n={13} />}
            active="eng"
            messages={msgs}
            composer={composer}
            composerPlaceholder="Message #eng-primebites"
            typing={f >= e.jamesTyping && f < e.jamesPost ? 'James' : null}
          />
        </AbsoluteFill>
      )}
      {back > 0 && (
        <AbsoluteFill style={{opacity: back}}>
          <Triangle f={f} />
        </AbsoluteFill>
      )}
      <Sfx at={e.post} name="pop" />
      <Sfx at={e.jamesPost} name="pop" />
      <Sequence from={e.pullBack} durationInFrames={360 - e.pullBack} layout="none" name="muzak">
        <Audio src={staticFile('audio/sfx/muzak.wav')} loop volume={(t) => ip(t, [0, 20], [0, 0.42])} />
      </Sequence>
    </AbsoluteFill>
  );
};
