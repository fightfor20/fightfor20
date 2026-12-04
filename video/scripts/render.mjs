// Usage:
//   node scripts/render.mjs stills 100 400 900     -> out/stills/f<frame>.png (Film)
//   node scripts/render.mjs all                    -> out/*.mp4 (clean, captioned, vertical)
//   node scripts/render.mjs Film|FilmCaptioned|Vertical
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const browserExecutable = process.env.REMOTION_CHROME ||
  (fs.existsSync('/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell')
    ? '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell'
    : null);
const [mode, ...rest] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts'), publicDir: path.join(root, 'public')});
const outDir = path.join(root, 'out');
fs.mkdirSync(path.join(outDir, 'stills'), {recursive: true});

const OUT = {
  Film: 'please-see-the-channel.mp4',
  FilmCaptioned: 'please-see-the-channel-captioned.mp4',
  Vertical: 'please-see-the-channel-vertical.mp4',
};

if (mode === 'stills') {
  const id = process.env.COMP || 'FilmCaptioned';
  const composition = await selectComposition({serveUrl, id, browserExecutable});
  for (const fr of rest.map(Number)) {
    const output = path.join(outDir, 'stills', `${id}-f${String(fr).padStart(4, '0')}.png`);
    await renderStill({composition, serveUrl, frame: fr, output, browserExecutable});
    console.log(output);
  }
} else {
  const ids = mode === 'all' ? Object.keys(OUT) : [mode];
  for (const id of ids) {
    const composition = await selectComposition({serveUrl, id, browserExecutable});
    const output = path.join(outDir, OUT[id]);
    let last = -1;
    await renderMedia({
      composition, serveUrl, codec: 'h264', outputLocation: output, browserExecutable,
      crf: 18, pixelFormat: 'yuv420p', audioCodec: 'aac', concurrency: 4,
      onProgress: ({progress}) => {
        const p = Math.floor(progress * 10);
        if (p !== last) { last = p; console.log(`${id} ${p * 10}%`); }
      },
    });
    console.log('wrote', output);
  }
}
