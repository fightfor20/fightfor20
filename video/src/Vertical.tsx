import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Scenes} from './Film';
import {SC, VERTICAL_SEGMENTS, counterState} from './timeline';
import {Counters} from './components/Counters';
import {Caption} from './components/Captions';
import {FONT} from './theme';

const Segment: React.FC<{origin: number}> = ({origin}) => {
  const f = useCurrentFrame();
  const story = origin + f;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 62, letterSpacing: 1}}>
        PLEASE SEE THE CHANNEL
      </div>
      <div style={{position: 'absolute', top: 260, width: '100%', display: 'flex', justifyContent: 'center'}}>
        <div style={{transform: 'scale(1.12)', transformOrigin: 'top center'}}>
          <Counters s={{...counterState(story), visible: true}} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, top: 560, width: 1920, height: 1080, transform: 'scale(0.5625)', transformOrigin: 'top left', overflow: 'hidden'}}>
        <Sequence from={-origin} layout="none">
          <div style={{position: 'absolute', width: 1920, height: 1080}}>
            <Scenes />
          </div>
        </Sequence>
      </div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1260, display: 'flex', justifyContent: 'center'}}>
        <Caption f={story} maxWidth={960} size={48} />
      </div>
    </AbsoluteFill>
  );
};

export const Vertical: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {VERTICAL_SEGMENTS.map((s) => (
      <Sequence key={s.scene} from={s.from} durationInFrames={s.dur} name={`v:${s.scene}`}>
        <Segment origin={SC[s.scene].from} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
