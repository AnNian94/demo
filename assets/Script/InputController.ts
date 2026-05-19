import { Direction } from './GameTypes';

export default class InputController {
    private touchStart: cc.Vec2 = null;
    private canvas: cc.Node = null;
    private startAudio: () => void = null;
    private canMove: () => boolean = null;
    private move: (direction: Direction) => void = null;

    constructor(
        startAudio: () => void,
        canMove: () => boolean,
        move: (direction: Direction) => void,
    ) {
        this.startAudio = startAudio;
        this.canMove = canMove;
        this.move = move;
    }

    bind(canvas: cc.Node) {
        this.canvas = canvas;
        if (this.canvas) {
            this.canvas.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
            this.canvas.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
            this.canvas.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
        }

        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
    }

    dispose() {
        if (this.canvas) {
            this.canvas.off(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
            this.canvas.off(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
            this.canvas.off(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
            this.canvas = null;
        }

        cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
    }

    private onTouchStart(event: cc.Event.EventTouch) {
        this.startAudio();
        if (!this.canMove()) {
            this.touchStart = null;
            return;
        }

        this.touchStart = event.getLocation();
    }

    private onTouchEnd(event: cc.Event.EventTouch) {
        if (!this.touchStart) {
            return;
        }

        const delta = event.getLocation().sub(this.touchStart);
        this.touchStart = null;

        if (delta.mag() < 40) {
            return;
        }

        if (Math.abs(delta.x) > Math.abs(delta.y)) {
            this.move(delta.x > 0 ? 'right' : 'left');
        } else {
            this.move(delta.y > 0 ? 'up' : 'down');
        }
    }

    private onKeyDown(event: cc.Event.EventKeyboard) {
        this.startAudio();
        if (!this.canMove()) {
            return;
        }

        switch (event.keyCode) {
            case cc.macro.KEY.left:
            case cc.macro.KEY.a:
                this.move('left');
                break;
            case cc.macro.KEY.right:
            case cc.macro.KEY.d:
                this.move('right');
                break;
            case cc.macro.KEY.up:
            case cc.macro.KEY.w:
                this.move('up');
                break;
            case cc.macro.KEY.down:
            case cc.macro.KEY.s:
                this.move('down');
                break;
        }
    }
}
