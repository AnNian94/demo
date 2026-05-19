export type ElementType = 'fire' | 'water' | 'wind' | 'earth';
export type Direction = 'left' | 'right' | 'up' | 'down';

export interface TileData {
    value: number;
    element: ElementType;
    shield: boolean;
    node: cc.Node;
}

export interface MoveResult {
    moved: boolean;
    elementTriggered: boolean;
    skipSpawn: boolean;
}

export interface MergeResult {
    tile: TileData;
    triggered: boolean;
}

export const ELEMENTS: ElementType[] = ['fire', 'water', 'wind', 'earth'];

export const SOUND_NAMES = [
    'bgm_alchemy_loop',
    'move',
    'spawn',
    'merge',
    'game_over',
    'fire',
    'water',
    'wind',
    'earth',
];
