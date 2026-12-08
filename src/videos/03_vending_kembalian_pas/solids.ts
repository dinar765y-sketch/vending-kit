export interface SceneSolid {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  kind: 'vending_body' | 'canteen_counter' | 'cctv_cam' | 'secret_chute' | 'side_locker';
}

export const SCENE_SOLIDS: SceneSolid[] = [
  {
    id: 'vending_machine_01',
    x: 360,
    y: 520,
    width: 310,
    height: 620,
    kind: 'vending_body',
  },
  {
    id: 'canteen_counter_01',
    x: 70,
    y: 1120,
    width: 380,
    height: 220,
    kind: 'canteen_counter',
  },
  {
    id: 'corridor_cctv_01',
    x: 830,
    y: 360,
    width: 140,
    height: 90,
    kind: 'cctv_cam',
  },
  {
    id: 'secret_chute_pipe_01',
    x: 420,
    y: 780,
    width: 280,
    height: 110,
    kind: 'secret_chute',
  },
  {
    id: 'side_room_locker_01',
    x: 700,
    y: 740,
    width: 230,
    height: 320,
    kind: 'side_locker',
  },
];
