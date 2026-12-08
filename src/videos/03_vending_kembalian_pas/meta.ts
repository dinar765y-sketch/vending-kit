// Real shot boundaries from the Piper voice (38.994s = 1170 frames).
// Shots rescaled within each segment from the 54s spec (hook s01/s02 split 50/50).
export const TOTAL_FRAMES = 1170;
export const REAL_SEGMENTS: { id: string; startSec: number; endSec: number }[] = [
  { id: 'hook', startSec: 0.0, endSec: 4.923 },
  { id: 'setup', startSec: 5.173, endSec: 11.872 },
  { id: 'herring', startSec: 12.122, endSec: 19.041 },
  { id: 'turn', startSec: 19.291, endSec: 24.597 },
  { id: 'reveal', startSec: 24.847, endSec: 32.8 },
  { id: 'punchline', startSec: 33.05, endSec: 38.994 },
];
export const REAL_SHOTS: { id: string; segment: string; startSec: number; endSec: number }[] = [
  { id: 's01_coin_drop', segment: 'hook', startSec: 0.0, endSec: 2.461 },
  { id: 's02_stock_drop', segment: 'hook', startSec: 2.461, endSec: 4.923 },
  { id: 's03_canteen_vs_tech', segment: 'setup', startSec: 5.173, endSec: 11.872 },
  { id: 's04_scratch_padlock_cctv', segment: 'herring', startSec: 12.122, endSec: 19.041 },
  { id: 's05_coin_vs_can_audit', segment: 'turn', startSec: 19.291, endSec: 24.597 },
  { id: 's06_hidden_chute_diagram', segment: 'reveal', startSec: 24.847, endSec: 32.8 },
  { id: 's07_access_card_caught', segment: 'punchline', startSec: 33.05, endSec: 38.994 },
];
