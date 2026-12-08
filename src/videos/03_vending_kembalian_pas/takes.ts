import { ShotSpec } from './timeline';

export interface CameraTransform {
  scale: number;
  translateX: number;
  translateY: number;
  jitterX: number;
  jitterY: number;
  badgeText?: string;
}

export function computeCameraTransform(shot: ShotSpec, localSec: number): CameraTransform {
  const progress = Math.max(0, localSec);

  switch (shot.cameraMovement) {
    case 'slow_push_in':
      return {
        scale: 1.08 + Math.min(0.14, progress * 0.03),
        translateX: -36,
        translateY: -70,
        jitterX: 0,
        jitterY: 0,
        badgeText: shot.captionGroup,
      };
    case 'static_two_shot':
      return {
        scale: 1.0,
        translateX: 0,
        translateY: -20,
        jitterX: 0,
        jitterY: 0,
        badgeText: shot.captionGroup,
      };
    case 'horizontal_pan_scan':
      return {
        scale: 1.12,
        translateX: Math.sin(progress * 0.85) * 150,
        translateY: -45,
        jitterX: 0,
        jitterY: 0,
        badgeText: shot.captionGroup,
      };
    case 'cut_counter_compare':
      return {
        scale: 1.05,
        translateX: 0,
        translateY: -30,
        jitterX: 0,
        jitterY: 0,
        badgeText: shot.captionGroup,
      };
    case 'overhead_cutaway_pan':
      return {
        scale: 1.0,
        translateX: 0,
        translateY: 0,
        jitterX: 0,
        jitterY: 0,
        badgeText: 'ILUSTRASI',
      };
    case 'snap_zoom_punch':
    default: {
      const punch = progress < 1.2 ? Math.sin(progress * 18) * (1.2 - progress) * 7 : 0;
      return {
        scale: 1.18 + Math.min(0.22, progress * 0.03),
        translateX: 0,
        translateY: -85,
        jitterX: punch,
        jitterY: punch * 0.5,
        badgeText: shot.captionGroup,
      };
    }
  }
}
