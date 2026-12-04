import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {SC, VO_AT, counterState} from './timeline';
import {Scene0} from './scenes/Signup';
import {TitleCard} from './scenes/Title';
import {Scene1, Scene2, Scene3, Scene7} from './scenes/SlackScenes';
import {Scene4, Scene5, Scene6, Scene8, Scene9} from './scenes/OtherScenes';
import {Counters} from './components/Counters';
import {Caption} from './components/Captions';
import {ip} from './util';

const SCENES: [keyof typeof SC, React.FC][] = [
  ['s0', Scene0],
  ['title', TitleCard],
  ['s1', Scene1],
  ['s2', Scene2],
  ['s3', Scene3],
  ['s4', Scene4],
  ['s5', Scene5],
  ['s6', Scene6],
  ['s7', Scene7],
  ['s8', Scene8],
  ['s9', Scene9],
];

/** Picture + all audio, 1920x1080, no overlays. */
export const Scenes: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {SCENES.map(([k, Comp]) => (
      <Sequence key={k} from={SC[k].from} durationInFrames={SC[k].dur} name={k}>
        <Comp />
      </Sequence>
    ))}
    {/* Faint clock under Scenes 1-7; stops dead at Scene 8. */}
    <Sequence from={SC.s1.from} durationInFrames={SC.s8.from - SC.s1.from} name="clock">
      <Audio src={staticFile('audio/sfx/tick.wav')} loop volume={(t) => ip(t, [0, 30], [0, 0.13])} />
    </Sequence>
    {(Object.keys(VO_AT) as (keyof typeof VO_AT)[]).map((k) => (
      <Sequence key={k} from={VO_AT[k]} name={`vo:${k}`}>
        <Audio src={staticFile(`audio/vo/${k}.wav`)} volume={1} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const Overlays: React.FC<{storyFrame: number; captions: boolean}> = ({storyFrame, captions}) => (
  <AbsoluteFill style={{pointerEvents: 'none', zIndex: 100}}>
    <div style={{position: 'absolute', right: 40, top: 28}}>
      <Counters s={counterState(storyFrame)} />
    </div>
    {captions && (
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, display: 'flex', justifyContent: 'center'}}>
        <Caption f={storyFrame} />
      </div>
    )}
  </AbsoluteFill>
);

export const Film: React.FC<{captions: boolean}> = ({captions}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Scenes />
      <Overlays storyFrame={f} captions={captions} />
    </AbsoluteFill>
  );
};
