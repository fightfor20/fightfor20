import React from 'react';
import {C, FONT} from '../theme';
import {caretOn} from '../util';

export const STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia',
  'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland',
  'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey',
  'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina',
  'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming',
];
const ITEM = 46;
const VISIBLE = 7;
export const MAX_SCROLL = (STATES.length - VISIBLE) * ITEM;

const Label: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontSize: 21, fontWeight: 600, color: '#3a3a3a', marginBottom: 8}}>{children}</div>
);
const Box: React.FC<{children?: React.ReactNode; focus?: boolean; error?: boolean; style?: React.CSSProperties}> = ({
  children,
  focus,
  error,
  style,
}) => (
  <div
    style={{
      height: 62,
      borderRadius: 10,
      border: `2px solid ${error ? '#e0352b' : focus ? '#4a6fa5' : '#d4d4d4'}`,
      boxShadow: error ? '0 0 0 4px rgba(224,53,43,.18)' : focus ? '0 0 0 4px rgba(74,111,165,.15)' : 'none',
      display: 'flex',
      alignItems: 'center',
      padding: '0 18px',
      fontSize: 25,
      color: C.ink,
      background: '#fff',
      ...style,
    }}
  >
    {children}
  </div>
);

export const SignupForm: React.FC<{
  f: number;
  dropdownOpen: boolean;
  scroll: number; // px
  zip: string;
  zipFocus: boolean;
  error: boolean;
  errorOpacity?: number;
  hint?: number; // opacity of "Please see the channel."
  pointer?: {x: number; y: number} | null;
}> = ({f, dropdownOpen, scroll, zip, zipFocus, error, errorOpacity = 1, hint = 0, pointer}) => (
  <div style={{position: 'absolute', inset: 0, background: C.desk, fontFamily: FONT, isolation: 'isolate'}}>
    <div
      style={{
        position: 'absolute',
        left: 460,
        top: 70,
        width: 1000,
        height: 860,
        background: '#fff',
        borderRadius: 22,
        boxShadow: '0 30px 80px rgba(0,0,0,.12)',
        padding: '56px 70px',
        boxSizing: 'border-box',
      }}
    >
      <div style={{fontSize: 18, color: '#8a8a8a', fontWeight: 600, letterSpacing: 1.5, marginBottom: 10}}>ONBOARDING</div>
      <div style={{fontSize: 48, fontWeight: 800, color: C.ink, marginBottom: 44}}>Tell us about your restaurant</div>
      <Label>Restaurant name</Label>
      <Box style={{marginBottom: 28, color: '#aaa'}}>&nbsp;</Box>
      <Label>Street address</Label>
      <Box style={{marginBottom: 28, color: '#aaa'}}>&nbsp;</Box>
      <div style={{display: 'flex', gap: 22}}>
        <div style={{flex: 1.2}}>
          <Label>City</Label>
          <Box>&nbsp;</Box>
        </div>
        <div style={{flex: 1, position: 'relative'}}>
          <Label>State</Label>
          <Box focus={dropdownOpen} style={{justifyContent: 'space-between', color: '#9a9a9a'}}>
            <span>Select a state</span>
            <span style={{fontSize: 18, color: '#666'}}>{dropdownOpen ? '▲' : '▼'}</span>
          </Box>
          {dropdownOpen && (
            <div
              style={{
                position: 'absolute',
                top: 108,
                left: 0,
                width: '100%',
                height: ITEM * VISIBLE,
                background: '#fff',
                borderRadius: 10,
                boxShadow: '0 18px 40px rgba(0,0,0,.2), 0 0 0 1px rgba(0,0,0,.08)',
                overflow: 'hidden',
                zIndex: 5,
              }}
            >
              <div style={{transform: `translateY(${-scroll}px)`}}>
                {STATES.map((s) => (
                  <div key={s} style={{height: ITEM, display: 'flex', alignItems: 'center', padding: '0 18px', fontSize: 23, color: C.ink}}>
                    {s}
                  </div>
                ))}
              </div>
              <div
                style={{
                  position: 'absolute',
                  right: 4,
                  top: 4 + (scroll / MAX_SCROLL) * (ITEM * VISIBLE - 8 - 60),
                  width: 7,
                  height: 60,
                  borderRadius: 4,
                  background: '#c4c4c4',
                }}
              />
            </div>
          )}
        </div>
        <div style={{flex: 0.9}}>
          <Label>ZIP code</Label>
          <Box focus={zipFocus && !error} error={error}>
            <span style={{fontFamily: FONT, letterSpacing: 1}}>{zip}</span>
            {zipFocus ? <span style={{opacity: caretOn(f) ? 1 : 0, marginLeft: 1, fontWeight: 300}}>|</span> : null}
          </Box>
          <div style={{height: 40, paddingTop: 10, fontSize: 21}}>
            {error ? <span style={{color: '#d4251b', fontWeight: 700, opacity: errorOpacity}}>Invalid ZIP code.</span> : null}
            {hint > 0 ? <span style={{color: '#8a8a8a', opacity: hint}}>Please see the channel.</span> : null}
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', right: 70, bottom: 56, display: 'flex', gap: 16}}>
        <div style={{padding: '18px 40px', borderRadius: 12, background: '#cfd6e0', color: '#fff', fontWeight: 700, fontSize: 24}}>Continue</div>
      </div>
    </div>
    {pointer ? (
      <svg style={{position: 'absolute', left: pointer.x, top: pointer.y, zIndex: 20}} width="34" height="48" viewBox="0 0 17 24">
        <path d="M1 1 L1 19 L5.5 14.5 L8.5 22 L11.5 20.8 L8.6 13.6 L15 13.6 Z" fill="#111" stroke="#fff" strokeWidth="1.3" />
      </svg>
    ) : null}
  </div>
);
