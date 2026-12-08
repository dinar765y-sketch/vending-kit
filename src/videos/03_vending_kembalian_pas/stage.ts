import { SegmentId } from './timeline';

export type CharacterId =
  | 'buyer'
  | 'canteen_keeper'
  | 'technician'
  | 'security_guard';

export type FacialExpression =
  | 'curious_wide_eyes'
  | 'calm_smug_grin'
  | 'focused_brow'
  | 'shocked_gasp'
  | 'nervous_sweat_drop'
  | 'deadpan_stare';

export type CostumeStyle =
  | 'campus_hoodie_cap'
  | 'canteen_apron_tee'
  | 'tech_polo_vest_id'
  | 'guard_uniform_hat';

export type CharacterProp =
  | 'coin_change'
  | 'coffee_mug'
  | 'clipboard_log'
  | 'access_keycard'
  | 'empty_can_tray';

export interface CharacterEntity {
  id: CharacterId;
  roleLabel: string;
  x: number;
  y: number;
  scale: number;
  costume: CostumeStyle;
  expression: FacialExpression;
  actionPose: 'buying_can' | 'sipping_leaning' | 'inspecting_lock' | 'counting_ledger' | 'holding_keycard_caught';
  prop?: CharacterProp;
  motionLines?: boolean;
}

export interface PropsState {
  vendingMachineX: number;
  vendingMachineY: number;
  changeDispensed: string;
  cansSold: number;
  cansMissing: number;
  coinsInDrawer: number;
  chuteOpen: boolean;
  lockerLockedByCard: boolean;
}

export interface StageState {
  segmentId: SegmentId;
  shotId: string;
  timeSec: number;
  characters: CharacterEntity[];
  props: PropsState;
  extraCharacterAdded: boolean;
}

export function computeStageState(
  segmentId: SegmentId,
  shotId: string,
  timeSec: number
): StageState {
  const t = Math.max(0, timeSec);
  const bob = Math.sin(t * 4) * 6;

  switch (segmentId) {
    case 'hook':
      return {
        segmentId,
        shotId,
        timeSec,
        extraCharacterAdded: false,
        props: {
          vendingMachineX: 350,
          vendingMachineY: 520,
          changeDispensed: 'Rp 0 (PAS)',
          cansSold: 12,
          cansMissing: 24,
          coinsInDrawer: 12,
          chuteOpen: false,
          lockerLockedByCard: true,
        },
        characters: [
          {
            id: 'buyer',
            roleLabel: 'Pembeli',
            x: 760,
            y: 1120 + bob * 0.4,
            scale: 1.05,
            costume: 'campus_hoodie_cap',
            expression: 'curious_wide_eyes',
            actionPose: 'buying_can',
            prop: 'coin_change',
            motionLines: false,
          },
        ],
      };

    case 'setup':
      return {
        segmentId,
        shotId,
        timeSec,
        extraCharacterAdded: false,
        props: {
          vendingMachineX: 430,
          vendingMachineY: 540,
          changeDispensed: 'Rp 0 (PAS)',
          cansSold: 18,
          cansMissing: 32,
          coinsInDrawer: 18,
          chuteOpen: false,
          lockerLockedByCard: true,
        },
        characters: [
          {
            id: 'canteen_keeper',
            roleLabel: 'Penjaga Kantin',
            x: 240,
            y: 1140,
            scale: 1.0,
            costume: 'canteen_apron_tee',
            expression: 'deadpan_stare',
            actionPose: 'sipping_leaning',
            prop: 'coffee_mug',
            motionLines: false,
          },
          {
            id: 'technician',
            roleLabel: 'Teknisi Mesin',
            x: 820,
            y: 1140 + bob * 0.25,
            scale: 1.04,
            costume: 'tech_polo_vest_id',
            expression: 'calm_smug_grin',
            actionPose: 'sipping_leaning',
            prop: 'empty_can_tray',
            motionLines: false,
          },
        ],
      };

    case 'herring':
      return {
        segmentId,
        shotId,
        timeSec,
        extraCharacterAdded: false,
        props: {
          vendingMachineX: 380,
          vendingMachineY: 530,
          changeDispensed: 'Rp 0 (PAS)',
          cansSold: 22,
          cansMissing: 38,
          coinsInDrawer: 22,
          chuteOpen: false,
          lockerLockedByCard: true,
        },
        characters: [
          {
            id: 'canteen_keeper',
            roleLabel: 'Penjaga Kantin',
            x: 260,
            y: 1140,
            scale: 1.05,
            costume: 'canteen_apron_tee',
            expression: 'focused_brow',
            actionPose: 'inspecting_lock',
            prop: 'clipboard_log',
            motionLines: true,
          },
        ],
      };

    case 'turn':
      return {
        segmentId,
        shotId,
        timeSec,
        extraCharacterAdded: false,
        props: {
          vendingMachineX: 430,
          vendingMachineY: 540,
          changeDispensed: 'Rp 0 (PAS)',
          cansSold: 25,
          cansMissing: 47,
          coinsInDrawer: 25,
          chuteOpen: true,
          lockerLockedByCard: true,
        },
        characters: [
          {
            id: 'canteen_keeper',
            roleLabel: 'Penjaga Kantin',
            x: 270,
            y: 1140,
            scale: 1.02,
            costume: 'canteen_apron_tee',
            expression: 'shocked_gasp',
            actionPose: 'counting_ledger',
            prop: 'clipboard_log',
            motionLines: true,
          },
          {
            id: 'buyer',
            roleLabel: 'Pembeli',
            x: 800,
            y: 1140,
            scale: 1.02,
            costume: 'campus_hoodie_cap',
            expression: 'shocked_gasp',
            actionPose: 'counting_ledger',
            prop: 'empty_can_tray',
            motionLines: true,
          },
        ],
      };

    case 'reveal':
      return {
        segmentId,
        shotId,
        timeSec,
        extraCharacterAdded: true,
        props: {
          vendingMachineX: 250,
          vendingMachineY: 620,
          changeDispensed: 'Rp 0 (PAS)',
          cansSold: 28,
          cansMissing: 54,
          coinsInDrawer: 28,
          chuteOpen: true,
          lockerLockedByCard: false,
        },
        characters: [
          {
            id: 'technician',
            roleLabel: 'Teknisi Mesin',
            x: 790,
            y: 1230,
            scale: 0.92,
            costume: 'tech_polo_vest_id',
            expression: 'nervous_sweat_drop',
            actionPose: 'holding_keycard_caught',
            prop: 'access_keycard',
            motionLines: false,
          },
          {
            id: 'security_guard',
            roleLabel: 'Petugas Keamanan',
            x: 230,
            y: 1240,
            scale: 0.9,
            costume: 'guard_uniform_hat',
            expression: 'focused_brow',
            actionPose: 'inspecting_lock',
            prop: 'clipboard_log',
            motionLines: false,
          },
        ],
      };

    case 'punchline':
    default:
      return {
        segmentId: 'punchline',
        shotId,
        timeSec,
        extraCharacterAdded: true,
        props: {
          vendingMachineX: 430,
          vendingMachineY: 550,
          changeDispensed: 'Rp 0 (PAS)',
          cansSold: 30,
          cansMissing: 60,
          coinsInDrawer: 30,
          chuteOpen: true,
          lockerLockedByCard: false,
        },
        characters: [
          {
            id: 'technician',
            roleLabel: 'Teknisi Mesin',
            x: 540,
            y: 1120 + bob * 0.7,
            scale: 1.22,
            costume: 'tech_polo_vest_id',
            expression: 'nervous_sweat_drop',
            actionPose: 'holding_keycard_caught',
            prop: 'access_keycard',
            motionLines: true,
          },
          {
            id: 'security_guard',
            roleLabel: 'Petugas Keamanan',
            x: 890,
            y: 1160,
            scale: 0.95,
            costume: 'guard_uniform_hat',
            expression: 'deadpan_stare',
            actionPose: 'inspecting_lock',
            prop: null,
            motionLines: false,
          },
        ],
      };
  }
}
