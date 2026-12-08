// Host composition v2 for 03_vending_kembalian_pas HD — the shipped files are
// pure components (shot timeline, stage state, SVG set with camera + badge +
// caption inside, camera transforms, palette). This file wires them into a
// Remotion Video: frame -> shot -> stage/palette/camera -> SetScene + Audio.
// 1080x1920 @30fps. The subtitle box + badge are drawn by SetScene itself,
// so this host adds no overlay of its own.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {SHOT_LIST, type SegmentId} from './videos/03_vending_kembalian_pas/timeline';
import {computeStageState} from './videos/03_vending_kembalian_pas/stage';
import {getSegmentPalette} from './videos/03_vending_kembalian_pas/look';
import {computeCameraTransform} from './videos/03_vending_kembalian_pas/takes';
import {SetScene} from './videos/03_vending_kembalian_pas/set';
import {WORDS, CAPS} from './videos/03_vending_kembalian_pas/words';
import {REAL_SEGMENTS, REAL_SHOTS} from './videos/03_vending_kembalian_pas/meta';

export const Video: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const shot = REAL_SHOTS.find((s) => t >= s.startSec && t < s.endSec) ?? REAL_SHOTS[REAL_SHOTS.length - 1];
  const seg = REAL_SEGMENTS.find((s) => s.id === shot.segment)!;
  const shipped = SHOT_LIST.find((s) => s.id === shot.id)!;
  const elapsedSeg = Math.max(0, t - seg.startSec);
  const elapsedShot = Math.max(0, t - shot.startSec);

  const stage = computeStageState(seg.id as SegmentId, shot.id, elapsedSeg);
  const palette = getSegmentPalette(seg.id as SegmentId);
  const camera = computeCameraTransform(shipped, elapsedShot);

  // caption: current 2-3 word group (lowercase), held 0.6s past its last word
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

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Audio src={staticFile('vo_track.mp3')} />
      <SetScene stage={stage} palette={palette} camera={camera} captionLine={caption} />
    </AbsoluteFill>
  );
};
