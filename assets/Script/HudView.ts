import { getGameText } from './GameText';

export default class HudView {
    private scoreLabel: cc.Label = null;
    private bestLabel: cc.Label = null;
    private chainLabel: cc.Label = null;
    private tipLabel: cc.Label = null;

    bind() {
        const text = getGameText();
        this.scoreLabel = this.findLabel('Canvas/fraction/num');
        this.bestLabel = this.findLabel('Canvas/highest/num');
        this.chainLabel = this.findLabel('Canvas/chain/num');
        this.tipLabel = this.findLabel('Canvas/tips');

        this.setLabel('Canvas/title_logo', text.title);
        this.setLabel('Canvas/fraction/title', text.score);
        this.setLabel('Canvas/highest/title', text.best);
        this.setLabel('Canvas/chain/title', text.chain);
        this.setLabel('Canvas/btn_primary/Background/Label', text.restart);
        this.setLabel('Canvas/fire/lab', text.fireLabel);
        this.setLabel('Canvas/element_water/lab', text.waterLabel);
        this.setLabel('Canvas/element_wind/lab', text.windLabel);
        this.setLabel('Canvas/element_earth/lab', text.earthLabel);
    }

    refresh(score: number, best: number, chainMultiplier: number) {
        if (this.scoreLabel) {
            this.scoreLabel.string = String(score);
        }
        if (this.bestLabel) {
            this.bestLabel.string = String(best);
        }
        if (this.chainLabel) {
            this.chainLabel.string = `x${chainMultiplier.toFixed(1)}`;
        }
    }

    setTip(text: string) {
        if (this.tipLabel) {
            this.tipLabel.string = text;
        }
    }

    private findLabel(path: string): cc.Label {
        const node = cc.find(path);
        return node ? node.getComponent(cc.Label) : null;
    }

    private setLabel(path: string, text: string) {
        const label = this.findLabel(path);
        if (label) {
            label.string = text;
        }
    }
}
