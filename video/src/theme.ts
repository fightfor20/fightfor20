export const FPS = 30;
export const W = 1920;
export const H = 1080;

export const FONT = "'Inter', 'Noto Color Emoji', sans-serif";
export const MONO = "'JetBrains Mono', 'Noto Color Emoji', monospace";
export const SERIF = "'Lora', Georgia, serif";

export const C = {
  ink: '#1d1c1d',
  ink2: '#616061',
  line: '#e2e2e2',
  bg: '#ffffff',
  desk: '#e9e7e4', // backdrop behind app windows
  sidebar: '#2b2230',
  sidebarText: '#cfc6d3',
  sidebarActive: '#4a6fa5',
  link: '#1264a3',
  paper: '#fbfaf6',
  amber: '#ffb02e',
  red: '#ff5a4f',
  void: '#f6f5f2',
};

// First names only. Initials + colour stand in for avatars. No likenesses.
export const PEOPLE: Record<string, {initial: string; color: string}> = {
  John: {initial: 'J', color: '#2f7d6d'},
  Ragib: {initial: 'R', color: '#c2662d'},
  Steve: {initial: 'S', color: '#3d5a99'},
  James: {initial: 'J', color: '#7a8f2a'},
  Brad: {initial: 'B', color: '#a33b5c'},
};
