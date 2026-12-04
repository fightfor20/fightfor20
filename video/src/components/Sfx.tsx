import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';

export const Sfx: React.FC<{at: number; name: string; vol?: number}> = ({at, name, vol = 0.5}) => (
  <Sequence from={Math.round(at)} durationInFrames={150} layout="none" name={`sfx:${name}`}>
    <Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={vol} />
  </Sequence>
);

/** One soft key click per revealed character group. */
export const Keys: React.FC<{start: number; count: number; every: number; vol?: number}> = ({
  start,
  count,
  every,
  vol = 0.35,
}) => (
  <>
    {Array.from({length: count}, (_, i) => (
      <Sfx key={i} at={start + i * every} name={`key${i % 4}`} vol={vol} />
    ))}
  </>
);
