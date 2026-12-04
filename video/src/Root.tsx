import React, {useEffect, useState} from 'react';
import {Composition, continueRender, delayRender} from 'remotion';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/inter/900.css';
import '@fontsource/inter/400-italic.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import '@fontsource/jetbrains-mono/800.css';
import {Film} from './Film';
import {Vertical} from './Vertical';
import {TOTAL, VERTICAL_TOTAL} from './timeline';
import {FPS} from './theme';

const FontGate: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    const specs = ['400', '500', '600', '700', '800', '900'].map((w) => `${w} 32px Inter`);
    specs.push('italic 400 32px Inter', '500 32px "JetBrains Mono"', '600 32px "JetBrains Mono"', '800 32px "JetBrains Mono"');
    Promise.all(specs.map((s) => document.fonts.load(s))).then(() => continueRender(handle));
  }, [handle]);
  return <>{children}</>;
};

const FilmClean: React.FC = () => (
  <FontGate>
    <Film captions={false} />
  </FontGate>
);
const FilmCaptioned: React.FC = () => (
  <FontGate>
    <Film captions />
  </FontGate>
);
const VerticalCut: React.FC = () => (
  <FontGate>
    <Vertical />
  </FontGate>
);

export const Root: React.FC = () => (
  <>
    <Composition id="Film" component={FilmClean} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
    <Composition id="FilmCaptioned" component={FilmCaptioned} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
    <Composition id="Vertical" component={VerticalCut} durationInFrames={VERTICAL_TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
