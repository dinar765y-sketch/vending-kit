export type SegmentId =
  | 'hook'
  | 'setup'
  | 'herring'
  | 'turn'
  | 'reveal'
  | 'punchline';

export type CameraMovement =
  | 'slow_push_in'
  | 'static_two_shot'
  | 'horizontal_pan_scan'
  | 'cut_counter_compare'
  | 'overhead_cutaway_pan'
  | 'snap_zoom_punch';

export interface ShotSpec {
  id: string;
  segment: SegmentId;
  startSec: number;
  endSec: number;
  cameraMovement: CameraMovement;
  cameraPattern: 'medium_closeup' | 'wide_contrast' | 'detail_to_wide' | 'split_audit' | 'cutaway_diagram' | 'tight_reaction';
  composition: string;
  sfxCue: string;
  captionGroup: string;
}

export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const ASPECT_RATIO = '9:16';
export const FPS = 30;
export const TOTAL_DURATION_SEC = 54;
export const TOTAL_FRAMES = FPS * TOTAL_DURATION_SEC;

export const SHOT_LIST: ShotSpec[] = [
  {
    id: 's01_coin_drop',
    segment: 'hook',
    startSec: 0,
    endSec: 4,
    cameraMovement: 'slow_push_in',
    cameraPattern: 'medium_closeup',
    composition: 'Rule of thirds: mesin minuman & display kembalian pas di kiri-tengah, pembeli di kanan.',
    sfxCue: 'coin_clink_chime',
    captionGroup: 'KEMBALIAN PAS',
  },
  {
    id: 's02_stock_drop',
    segment: 'hook',
    startSec: 4,
    endSec: 8,
    cameraMovement: 'snap_zoom_punch',
    cameraPattern: 'detail_to_wide',
    composition: 'Fokus tajam pada indikator stok kaleng yang turun drastis tanpa blur latar.',
    sfxCue: 'whoosh_alarm_tick',
    captionGroup: 'STOK ILANG PULUHAN',
  },
  {
    id: 's03_canteen_vs_tech',
    segment: 'setup',
    startSec: 8,
    endSec: 17,
    cameraMovement: 'static_two_shot',
    cameraPattern: 'wide_contrast',
    composition: 'Kontras kiri-kanan: penjaga kantin nyeruput kopi di kiri, teknisi nyender santai di kanan.',
    sfxCue: 'sip_coffee_smug_hum',
    captionGroup: 'SENSOR AKURAT',
  },
  {
    id: 's04_scratch_padlock_cctv',
    segment: 'herring',
    startSec: 17,
    endSec: 26,
    cameraMovement: 'horizontal_pan_scan',
    cameraPattern: 'detail_to_wide',
    composition: 'Gerak menyamping mulus dari goresan kecil bodi ke gembok utuh dan sudut CCTV lorong.',
    sfxCue: 'tap_metal_lock_click',
    captionGroup: 'GEMBOK UTUH',
  },
  {
    id: 's05_coin_vs_can_audit',
    segment: 'turn',
    startSec: 26,
    endSec: 35,
    cameraMovement: 'cut_counter_compare',
    cameraPattern: 'split_audit',
    composition: 'Perbandingan dua panel tegas: laci koin sedikit vs daftar selisih kaleng harian.',
    sfxCue: 'coin_count_suspense',
    captionGroup: 'SELISIH JOMPLANG',
  },
  {
    id: 's06_hidden_chute_diagram',
    segment: 'reveal',
    startSec: 35,
    endSec: 46,
    cameraMovement: 'overhead_cutaway_pan',
    cameraPattern: 'cutaway_diagram',
    composition: 'Diagram cutaway bersih berlabel ILUSTRASI memperlihatkan jalur peluncur rahasia ke loker ruang sebelah.',
    sfxCue: 'slide_chute_reveal',
    captionGroup: 'JALUR LOKER RAHASIA',
  },
  {
    id: 's07_access_card_caught',
    segment: 'punchline',
    startSec: 46,
    endSec: 54,
    cameraMovement: 'snap_zoom_punch',
    cameraPattern: 'tight_reaction',
    composition: 'Close-up ekspresi teknisi memegang kartu akses dengan keringat dingin & garis gerak komedi.',
    sfxCue: 'record_scratch_sting',
    captionGroup: 'GUDANG PRIBADI',
  },
];

export function getActiveShot(sec: number): ShotSpec {
  const clamped = Math.max(0, Math.min(sec, TOTAL_DURATION_SEC - 0.001));
  return (
    SHOT_LIST.find((shot) => clamped >= shot.startSec && clamped < shot.endSec) ??
    SHOT_LIST[SHOT_LIST.length - 1]
  );
}
