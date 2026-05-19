import AudioManager from './AudioManager';
import HudView from './HudView';
import InputController from './InputController';
import PopupManager from './PopupManager';
import { GameTextKey, getGameText } from './GameText';
import { applyScreenFit } from './ScreenAdapter';
import { Direction, ElementType, TileData, MoveResult, MergeResult, ELEMENTS } from './GameTypes';

const { ccclass } = cc._decorator;

@ccclass
export default class Helloworld extends cc.Component {
    private readonly size = 5;
    private readonly elements = ELEMENTS;

    private grid: Array<Array<TileData | null>> = [];
    private cells: cc.Node[][] = [];
    private tilePrefab: cc.Prefab = null;
    private tileLayer: cc.Node = null;
    private fxLayer: cc.Node = null;

    private audioManager: AudioManager = null;
    private popupManager: PopupManager = null;
    private hudView: HudView = null;
    private inputController: InputController = null;

    private score = 0;
    private best = 0;
    private chain = 0;
    private inputLocked = false;
    private tipKey: GameTextKey = 'intro';

    onLoad() {
        this.audioManager = new AudioManager();
        this.hudView = new HudView();
        applyScreenFit();
        this.initGridData();
        this.bindSceneNodes();
        this.bindRestartButton();
        this.popupManager = new PopupManager(this.audioManager, () => this.refreshLanguage());
        this.popupManager.bind();
        this.audioManager.loadAudio();
        this.loadTilePrefab();
    }

    onDestroy() {
        if (this.inputController) {
            this.inputController.dispose();
        }
    }

    private initGridData() {
        this.grid = [];
        for (let row = 0; row < this.size; row++) {
            this.grid[row] = [];
            for (let col = 0; col < this.size; col++) {
                this.grid[row][col] = null;
            }
        }
    }

    private bindSceneNodes() {
        const canvas = cc.find('Canvas');
        const cellRoot = cc.find('Canvas/element_node');
        if (!cellRoot) {
            cc.error('Missing Canvas/element_node');
            return;
        }

        this.tileLayer = new cc.Node('tile_layer');
        this.tileLayer.setContentSize(0, 0);
        this.tileLayer.setPosition(cc.v2(0, 0));
        cellRoot.addChild(this.tileLayer, 10);

        this.fxLayer = new cc.Node('fx_layer');
        this.fxLayer.setContentSize(0, 0);
        this.fxLayer.setPosition(cc.v2(0, 0));
        cellRoot.addChild(this.fxLayer, 20);

        for (let row = 0; row < this.size; row++) {
            this.cells[row] = [];
            for (let col = 0; col < this.size; col++) {
                const name = `${row + 1}${col + 1}`;
                this.cells[row][col] = cc.find(name, cellRoot);
            }
        }

        this.hudView.bind();

        if (canvas) {
            this.inputController = new InputController(
                () => this.audioManager.startMusicIfNeeded(),
                () => !this.inputLocked && !(this.popupManager && this.popupManager.isAnyPanelOpen()),
                (direction) => this.move(direction),
            );
            this.inputController.bind(canvas);
        }

    }

    private bindRestartButton() {
        const restart = cc.find('Canvas/btn_primary');
        if (restart) {
            restart.on(cc.Node.EventType.TOUCH_END, () => {
                this.audioManager.startMusicIfNeeded();
                this.restartGame();
            }, this);
        }
    }

    private loadTilePrefab() {
        cc.resources.load('prefab/tile_base', cc.Prefab, (err: Error, prefab: cc.Prefab) => {
            if (err) {
                cc.error(err);
                return;
            }

            this.tilePrefab = prefab;
            this.restartGame();
        });
    }

    private restartGame() {
        if (!this.tilePrefab || !this.tileLayer) {
            return;
        }

        this.inputLocked = false;
        this.score = 0;
        this.best = 0;
        this.chain = 0;
        this.tileLayer.removeAllChildren();
        this.fxLayer.removeAllChildren();
        this.initGridData();
        this.spawnRandomTile(false);
        this.spawnRandomTile(false);
        this.refreshHud();
        this.setTip('intro');
    }

    private spawnRandomTile(animated = true, forcedValue?: number) {
        const emptyCells: cc.Vec2[] = [];
        for (let row = 0; row < this.size; row++) {
            for (let col = 0; col < this.size; col++) {
                if (!this.grid[row][col]) {
                    emptyCells.push(cc.v2(col, row));
                }
            }
        }

        if (emptyCells.length === 0) {
            return;
        }

        const target = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        const value = forcedValue || (Math.random() < 0.8 ? 2 : 4);
        const tile = this.createTile(value, this.randomElement());
        this.grid[target.y][target.x] = tile;
        this.best = Math.max(this.best, value);
        tile.node.setPosition(this.getCellPosition(target.y, target.x));

        if (animated) {
            this.audioManager.playSound('spawn', 0.5);
            tile.node.scale = 0.2;
            tile.node.opacity = 0;
            cc.tween(tile.node)
                .to(0.14, { scale: 1, opacity: 255 }, { easing: 'backOut' })
                .start();
        }
    }

    private createTile(value: number, element: ElementType): TileData {
        const node = cc.instantiate(this.tilePrefab);
        node.parent = this.tileLayer;
        node.scale = 1;
        node.opacity = 255;

        const tile: TileData = {
            value,
            element,
            shield: false,
            node,
        };

        this.refreshTile(tile);
        return tile;
    }

    private refreshTile(tile: TileData) {
        const node = tile.node;
        const labelNode = node.getChildByName('num_lab');
        if (labelNode) {
            const label = labelNode.getComponent(cc.Label);
            if (label) {
                label.string = String(tile.value);
                label.fontSize = tile.value >= 1024 ? 38 : tile.value >= 128 ? 44 : 50;
            }
        }

        const highlight = node.getChildByName('tile_highlight');
        if (highlight) {
            highlight.active = tile.value >= 128;
        }

        const shield = node.getChildByName('tile_shield_overlay');
        if (shield) {
            shield.active = tile.shield;
        }

        this.elements.forEach((element) => {
            const icon = node.getChildByName(`element_${element}`);
            if (icon) {
                icon.active = element === tile.element;
            }
        });

        ['fx_fire_burst', 'fx_water_ripple', 'fx_wind_trail', 'fx_earth_shield'].forEach((name) => {
            const fx = node.getChildByName(name);
            if (fx) {
                fx.active = false;
                fx.opacity = 255;
                fx.scale = 1;
            }
        });
    }

    private move(direction: Direction) {
        if (this.inputLocked || !this.tilePrefab || (this.popupManager && this.popupManager.isAnyPanelOpen())) {
            return;
        }

        this.inputLocked = true;
        const result = this.applyMove(direction);

        if (!result.moved) {
            this.inputLocked = false;
            return;
        }

        this.audioManager.playSound('move', 0.45);
        this.chain = result.elementTriggered ? this.chain + 1 : 0;
        this.refreshHud();

        this.scheduleOnce(() => {
            if (!result.skipSpawn) {
                this.spawnRandomTile(true);
            }

            this.refreshHud();
            if (this.isGameOver()) {
                this.setTip('gameOver');
                this.audioManager.playSound('game_over', 0.8);
            } else {
                this.setTip(result.elementTriggered ? 'element' : 'normal');
            }
            this.inputLocked = false;
        }, 0.18);
    }

    private applyMove(direction: Direction): MoveResult {
        let moved = false;
        let elementTriggered = false;
        let skipSpawn = false;
        const mergedTiles: TileData[] = [];
        const effectTiles: TileData[] = [];

        for (let index = 0; index < this.size; index++) {
            const coords = this.getLineCoords(direction, index);
            const sourceTiles = coords
                .map((coord) => {
                    return {
                        row: coord.y,
                        col: coord.x,
                        tile: this.grid[coord.y][coord.x],
                    };
                })
                .filter((entry) => !!entry.tile);

            const packed: TileData[] = [];
            for (let cursor = 0; cursor < sourceTiles.length; cursor++) {
                const current = sourceTiles[cursor].tile;
                const next = sourceTiles[cursor + 1] && sourceTiles[cursor + 1].tile;

                if (next && current.value === next.value) {
                    const merged = this.mergeTiles(current, next);
                    packed.push(merged.tile);
                    mergedTiles.push(merged.tile);
                    elementTriggered = elementTriggered || merged.triggered;
                    if (merged.triggered) {
                        effectTiles.push(merged.tile);
                    }
                    cursor++;
                } else {
                    packed.push(current);
                }
            }

            coords.forEach((coord) => {
                this.grid[coord.y][coord.x] = null;
            });

            for (let targetIndex = 0; targetIndex < packed.length; targetIndex++) {
                const coord = coords[targetIndex];
                const tile = packed[targetIndex];
                const newPos = this.getCellPosition(coord.y, coord.x);
                if (tile.node.x !== newPos.x || tile.node.y !== newPos.y) {
                    moved = true;
                }

                this.grid[coord.y][coord.x] = tile;
                cc.tween(tile.node)
                    .to(0.12, { x: newPos.x, y: newPos.y }, { easing: 'sineOut' })
                    .start();
            }

            if (sourceTiles.length !== packed.length) {
                moved = true;
            }
        }

        effectTiles.forEach((tile) => {
            skipSpawn = this.applyElementEffect(tile) || skipSpawn;
        });

        mergedTiles.forEach((tile) => {
            cc.tween(tile.node)
                .delay(0.1)
                .to(0.06, { scale: 1.16 })
                .to(0.08, { scale: 1 })
                .start();
        });

        return { moved, elementTriggered, skipSpawn };
    }

    private mergeTiles(first: TileData, second: TileData): MergeResult {
        const triggered = first.element === second.element;
        const element = triggered ? first.element : (Math.random() < 0.5 ? first.element : second.element);

        second.node.destroy();
        first.value *= 2;
        first.element = element;
        first.shield = first.shield || second.shield;
        this.score += Math.floor(first.value * this.getChainMultiplier(triggered));
        this.best = Math.max(this.best, first.value);
        this.refreshTile(first);
        this.audioManager.playSound('merge', 0.65);

        return { tile: first, triggered };
    }

    private applyElementEffect(tile: TileData): boolean {
        switch (tile.element) {
            case 'fire':
                this.playTileFx(tile, 'fx_fire_burst', 1.35, 0.32);
                this.playElementBurst(tile, cc.color(255, 90, 60), cc.color(255, 177, 59));
                this.audioManager.playSound('fire', 0.8);
                this.clearAround(tile);
                this.setTip('fire');
                return false;
            case 'water':
                this.playTileFx(tile, 'fx_water_ripple', 1.25, 0.36);
                this.playElementBurst(tile, cc.color(57, 169, 255), cc.color(125, 227, 255));
                this.audioManager.playSound('water', 0.8);
                this.scheduleOnce(() => {
                    this.spawnRandomTile(true, Math.max(2, Math.floor(tile.value / 4)));
                }, 0.2);
                this.setTip('water');
                return false;
            case 'wind':
                this.playTileFx(tile, 'fx_wind_trail', 1.15, 0.34);
                this.playElementBurst(tile, cc.color(100, 230, 177), cc.color(215, 255, 242));
                this.audioManager.playSound('wind', 0.75);
                this.setTip('wind');
                return true;
            case 'earth':
                tile.shield = true;
                this.refreshTile(tile);
                this.playTileFx(tile, 'fx_earth_shield', 1.2, 0.36);
                this.playElementBurst(tile, cc.color(200, 148, 82), cc.color(255, 224, 163));
                this.audioManager.playSound('earth', 0.85);
                this.setTip('earth');
                return false;
            default:
                return false;
        }
    }

    private clearAround(center: TileData) {
        const pos = this.findTile(center);
        if (!pos) {
            return;
        }

        const offsets = [cc.v2(0, 1), cc.v2(1, 0), cc.v2(0, -1), cc.v2(-1, 0)];
        offsets.forEach((offset) => {
            const row = pos.y + offset.y;
            const col = pos.x + offset.x;
            if (!this.isInside(row, col)) {
                return;
            }

            const target = this.grid[row][col];
            if (!target || target.value > center.value / 2) {
                return;
            }

            if (target.shield) {
                target.shield = false;
                this.refreshTile(target);
                this.playTileFx(target, 'fx_earth_shield', 1.15, 0.28);
                this.playElementBurst(target, cc.color(200, 148, 82), cc.color(255, 224, 163));
                this.audioManager.playSound('earth', 0.65);
                return;
            }

            this.grid[row][col] = null;
            cc.tween(target.node)
                .to(0.12, { scale: 0.2, opacity: 0 })
                .call(() => target.node.destroy())
                .start();
        });
    }

    private playTileFx(tile: TileData, fxName: string, targetScale = 1.2, duration = 0.3) {
        if (!this.fxLayer) {
            return;
        }

        const fxSource = tile.node.getChildByName(fxName);
        if (!fxSource) {
            return;
        }

        const fx = cc.instantiate(fxSource);
        fx.parent = this.fxLayer;
        const gridPos = this.findTile(tile);
        fx.setPosition(gridPos ? this.getCellPosition(gridPos.y, gridPos.x) : tile.node.position);
        fx.active = true;
        fx.stopAllActions();
        fx.opacity = 255;
        fx.scale = 0.2;

        if (fxName === 'fx_wind_trail') {
            fx.angle = -8;
            fx.x += 28;
        }

        cc.tween(fx)
            .to(duration, { scale: targetScale, opacity: 0 }, { easing: 'sineOut' })
            .call(() => {
                fx.destroy();
            })
            .start();
    }

    private playElementBurst(tile: TileData, mainColor: cc.Color, lightColor: cc.Color) {
        if (!this.fxLayer) {
            return;
        }

        const gridPos = this.findTile(tile);
        const pos = gridPos ? this.getCellPosition(gridPos.y, gridPos.x) : tile.node.position;
        const burst = new cc.Node('element_burst');
        burst.parent = this.fxLayer;
        burst.setPosition(pos);
        burst.opacity = 255;
        burst.scale = 0.35;

        const graphics = burst.addComponent(cc.Graphics);
        graphics.lineWidth = 8;
        graphics.strokeColor = lightColor;
        graphics.circle(0, 0, 66);
        graphics.stroke();

        graphics.lineWidth = 3;
        graphics.strokeColor = mainColor;
        graphics.circle(0, 0, 45);
        graphics.stroke();

        graphics.fillColor = cc.color(mainColor.r, mainColor.g, mainColor.b, 70);
        graphics.circle(0, 0, 54);
        graphics.fill();

        for (let i = 0; i < 8; i++) {
            const angle = Math.PI * 2 * i / 8;
            const inner = cc.v2(Math.cos(angle) * 36, Math.sin(angle) * 36);
            const outer = cc.v2(Math.cos(angle) * 90, Math.sin(angle) * 90);
            graphics.moveTo(inner.x, inner.y);
            graphics.lineTo(outer.x, outer.y);
        }
        graphics.stroke();

        cc.tween(burst)
            .to(0.08, { scale: 1.05, opacity: 255 }, { easing: 'sineOut' })
            .to(0.22, { scale: 1.55, opacity: 0 }, { easing: 'sineOut' })
            .call(() => burst.destroy())
            .start();

        cc.tween(tile.node)
            .to(0.05, { scale: 1.22 })
            .to(0.1, { scale: 1 })
            .start();
    }

    private getLineCoords(direction: Direction, index: number): cc.Vec2[] {
        const coords: cc.Vec2[] = [];
        for (let i = 0; i < this.size; i++) {
            if (direction === 'left') {
                coords.push(cc.v2(i, index));
            } else if (direction === 'right') {
                coords.push(cc.v2(this.size - 1 - i, index));
            } else if (direction === 'up') {
                coords.push(cc.v2(index, i));
            } else {
                coords.push(cc.v2(index, this.size - 1 - i));
            }
        }
        return coords;
    }

    private getCellPosition(row: number, col: number): cc.Vec2 {
        return this.cells[row][col].position;
    }

    private findTile(tile: TileData): cc.Vec2 {
        for (let row = 0; row < this.size; row++) {
            for (let col = 0; col < this.size; col++) {
                if (this.grid[row][col] === tile) {
                    return cc.v2(col, row);
                }
            }
        }
        return null;
    }

    private isInside(row: number, col: number) {
        return row >= 0 && row < this.size && col >= 0 && col < this.size;
    }

    private isGameOver() {
        for (let row = 0; row < this.size; row++) {
            for (let col = 0; col < this.size; col++) {
                if (!this.grid[row][col]) {
                    return false;
                }

                const value = this.grid[row][col].value;
                const down = row + 1 < this.size ? this.grid[row + 1][col] : null;
                const right = col + 1 < this.size ? this.grid[row][col + 1] : null;
                if (down && down.value === value) {
                    return false;
                }
                if (right && right.value === value) {
                    return false;
                }
            }
        }

        return true;
    }

    private refreshHud() {
        this.hudView.refresh(this.score, this.best, this.chain > 0 ? this.getChainMultiplier(true) : 1);
    }

    private refreshLanguage() {
        this.hudView.bind();
        if (this.popupManager) {
            this.popupManager.refreshTexts();
        }
        this.hudView.setTip(getGameText()[this.tipKey]);
        this.refreshHud();
    }

    private setTip(key: GameTextKey) {
        this.tipKey = key;
        this.hudView.setTip(getGameText()[key]);
    }

    private getChainMultiplier(triggered: boolean) {
        if (!triggered) {
            return 1;
        }

        const nextChain = this.chain + 1;
        if (nextChain >= 4) {
            return 2;
        }
        if (nextChain === 3) {
            return 1.5;
        }
        if (nextChain === 2) {
            return 1.2;
        }
        return 1;
    }

    private randomElement(): ElementType {
        return this.elements[Math.floor(Math.random() * this.elements.length)];
    }

}
