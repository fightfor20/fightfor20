import {interpolate, Easing} from 'remotion';

export const ip = (
  f: number,
  input: number[],
  output: number[],
  easing?: (t: number) => number,
) =>
  interpolate(f, input, output, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });

export const easeOut = Easing.out(Easing.cubic);
export const easeInOut = Easing.inOut(Easing.cubic);

/** Characters revealed at `cpf` characters per frame, starting at `start`. */
export const typed = (text: string, f: number, start: number, cpf: number) =>
  f < start ? '' : text.slice(0, Math.floor((f - start) * cpf) + 1);

/** Words revealed one at a time, `fpw` frames per word. */
export const typedWords = (text: string, f: number, start: number, fpw: number) => {
  if (f < start) return '';
  const w = text.split(' ');
  return w.slice(0, Math.min(w.length, Math.floor((f - start) / fpw) + 1)).join(' ');
};

export const caretOn = (f: number) => Math.floor(f / 15) % 2 === 0;
