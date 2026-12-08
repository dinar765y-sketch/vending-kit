import { SegmentId } from './timeline';

export interface ThemePalette {
  wallTop: string;
  wallBottom: string;
  floorColor: string;
  inkColor: string;
  primaryAccent: string;
  alertAccent: string;
  captionBg: string;
  captionText: string;
}

export const SHARP_HD_PALETTE: ThemePalette = {
  wallTop: '#F8FAFC',
  wallBottom: '#E2E8F0',
  floorColor: '#CBD5E1',
  inkColor: '#0F172A',
  primaryAccent: '#0284C7',
  alertAccent: '#DC2626',
  captionBg: '#0F172A',
  captionText: '#FACC15',
};

export function getSegmentPalette(segmentId: SegmentId): ThemePalette {
  switch (segmentId) {
    case 'herring':
      return {
        ...SHARP_HD_PALETTE,
        wallTop: '#F1F5F9',
        wallBottom: '#CBD5E1',
        primaryAccent: '#475569',
      };
    case 'turn':
      return {
        ...SHARP_HD_PALETTE,
        wallTop: '#FFFBEB',
        wallBottom: '#FEF3C7',
        primaryAccent: '#D97706',
      };
    case 'reveal':
      return {
        ...SHARP_HD_PALETTE,
        wallTop: '#EFF6FF',
        wallBottom: '#DBEAFE',
        primaryAccent: '#2563EB',
        alertAccent: '#DC2626',
      };
    case 'punchline':
      return {
        ...SHARP_HD_PALETTE,
        wallTop: '#FEF2F2',
        wallBottom: '#FEE2E2',
        primaryAccent: '#DC2626',
        alertAccent: '#B91C1C',
      };
    default:
      return SHARP_HD_PALETTE;
  }
}
