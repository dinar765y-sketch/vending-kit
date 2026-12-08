// Host composition for 03_vending_kembalian_pas — the 7 shipped files are pure
// components (segment timeline, stage state, SVG set, camera presets, look).
// This file wires them into a Remotion Video: frame -> segment -> stage/look/
// camera -> SetScene (zoom/pan/shake) + overlay badge + word-by-word captions
// + Piper narration. 1080x1920 @30fps.
import '@fontsource/archivo-black';
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {TIMELINE_SEGMENTS, type SegmentId} from './videos/03_vending_kembalian_pas/timeline';
import {computeStageState} from './videos/03_vending_kembalian_pas/stage';
import {getLookForSegment} from './videos/03_vending_kembalian_pas/look';
import {resolveCameraTake} from './videos/03_vending_kembalian_pas/takes';
import {SetScene} from './videos/03_vending_kembalian_pas/set';
import {WORDS, CAPS} from './videos/03_vending_kembalian_pas/words';
import {REAL_SEGMENTS} from './videos/03_vending_kembalian_pas/meta';

const fontsReady = typeof document !== 'undefined'
  ? document.fonts.load('400 80px "Archivo Black"').then(() => document.fonts.ready)
  : Promise.resolve();

export const Video: React.FC = () => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const [ready, setReady] = useState(false);
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => { fontsReady.then(() => { setReady(true); continueRender(h); }); }, [h]);
  if (!ready) return null;

  const t = f / 30;
  const seg = REAL_SEGMENTS.find((s) => t >= s.startSec && t < s.endSec) ?? REAL_SEGMENTS[REAL_SEGMENTS.length - 1];
  const id = seg.id as SegmentId;
  const elapsed = Math.max(0, t - seg.startSec);
  const shipped = TIMELINE_SEGMENTS.find((s) => s.id === id)!;
  const stage = computeStageState(id, elapsed);
  const look = getLookForSegment(id);
  const take = resolveCameraTake(shipped, elapsed);

  // deterministic per-frame shake (stable across renders)
  const hash = (n: number) => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };
  const shX = (hash(f) - 0.5) * 2 * take.shakePx;
  const shY = (hash(f + 1000) - 0.5) * 2 * take.shakePx;

  // caption: current 2-3 word group (lowercase, kit style)
  let ci = -1;
  for (let i = 0; i < CAPS.length; i++) if (WORDS[CAPS[i][0]][1] <= t) ci = i;
  let caption = '';
  if (ci >= 0) {
    const [a, b] = CAPS[ci];
    const end = WORDS[b][2] + 0.6;
    const next = CAPS[ci + 1] ? WORDS[CAPS[ci + 1][0]][1] : 1e9;
    if (t <= Math.min(end, next)) {
      caption = WORDS.slice(a, b + 1).map((w) => w[0]).join(' ').replace(/["\u201d\u201c]/g, '').toLowerCase();
    }
  }

  const k = width / 1080;
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Audio src={staticFile('vo_track.mp3')} />
      <div style={{position: 'absolute', inset: 0, transform: `translate(${take.panX + shX}px, ${take.panY + shY}px) scale(${take.zoom})`, transformOrigin: 'center'}}>
        <SetScene stage={stage} look={look} />
      </div>
      {take.overlayBadge && (
        <div style={{position: 'absolute', top: 64 * k, left: 0, right: 0, textAlign: 'center'}}>
          <span style={{display: 'inline-block', fontFamily: '"Archivo Black", Impact, sans-serif', fontSize: 34 * k, letterSpacing: 1 * k, color: '#fff', backgroundColor: 'rgba(17,24,39,0.85)', padding: `${10 * k}px ${26 * k}px`, borderRadius: 999}}>{take.overlayBadge}</span>
        </div>
      )}
      {caption && (
        <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.703, transform: 'translateY(-50%)', textAlign: 'center', fontFamily: '"Archivo Black", Impact, sans-serif', fontSize: 74 * k, lineHeight: 1.1, color: '#fff', letterSpacing: 0.5 * k, WebkitTextStroke: `${11 * k}px #000`, paintOrder: 'stroke fill', textShadow: `0 ${4 * k}px 0 rgba(0,0,0,.5)`, padding: `0 ${50 * k}px`}}>{caption}</div>
      )}
    </AbsoluteFill>
  );
};
