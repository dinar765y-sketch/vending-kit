// Real segment boundaries from the Piper voice. Total 38.994s = 1170 frames.
export const TOTAL_FRAMES = 1170;
export const REAL_SEGMENTS: { id: string; startSec: number; endSec: number }[] = [
  { id: 'hook', startSec: 0.0, endSec: 4.923 },
  { id: 'setup', startSec: 5.173, endSec: 11.872 },
  { id: 'herring', startSec: 12.122, endSec: 19.041 },
  { id: 'turn', startSec: 19.291, endSec: 24.597 },
  { id: 'reveal', startSec: 24.847, endSec: 32.8 },
  { id: 'punchline', startSec: 33.05, endSec: 38.994 },
];
