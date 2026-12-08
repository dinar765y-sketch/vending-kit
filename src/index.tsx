import {Composition, registerRoot} from 'remotion';
import React from 'react';
import {Video} from './Video';
import {TOTAL_FRAMES} from './videos/03_vending_kembalian_pas/meta';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Video" component={Video} durationInFrames={TOTAL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Preview" component={Video} durationInFrames={TOTAL_FRAMES} fps={30} width={540} height={960} />
    </>
  );
};

registerRoot(RemotionRoot);
