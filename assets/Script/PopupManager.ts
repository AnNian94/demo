import AudioManager from './AudioManager';
import { getGameText, toggleLanguage } from './GameText';

export default class PopupManager {
    private rulePanel: cc.Node = null;
    private setPanel: cc.Node = null;
    private bgmToggleOn: cc.Node = null;
    private bgmToggleOff: cc.Node = null;
    private audioToggleOn: cc.Node = null;
    private audioToggleOff: cc.Node = null;
    private audio: AudioManager = null;
    private onLanguageChanged: () => void = null;

    constructor(audio: AudioManager, onLanguageChanged?: () => void) {
        this.audio = audio;
        this.onLanguageChanged = onLanguageChanged || null;
    }

    bind() {
        this.rulePanel = cc.find('Canvas/rule_panel');
        this.setPanel = cc.find('Canvas/set_panel');
        this.bgmToggleOn = cc.find('Canvas/set_panel/bgm_toggle_on');
        this.bgmToggleOff = cc.find('Canvas/set_panel/bgm_toggle_off');
        this.audioToggleOn = cc.find('Canvas/set_panel/audio_toggle_on');
        this.audioToggleOff = cc.find('Canvas/set_panel/audio_toggle_off');

        this.refreshTexts();

        this.bindClick('Canvas/rule_btn', () => this.showPanel(this.rulePanel));
        this.bindClick('Canvas/set_btn', () => this.showPanel(this.setPanel));
        this.bindClick('Canvas/rule_panel/btn_close', () => this.hidePanel(this.rulePanel));
        this.bindClick('Canvas/set_panel/btn_close', () => this.hidePanel(this.setPanel));
        this.bindClick('Canvas/set_panel/bgm_toggle_on', () => this.setMusicEnabled(false));
        this.bindClick('Canvas/set_panel/bgm_toggle_off', () => this.setMusicEnabled(true));
        this.bindClick('Canvas/set_panel/audio_toggle_on', () => this.setSoundEnabled(false));
        this.bindClick('Canvas/set_panel/audio_toggle_off', () => this.setSoundEnabled(true));
        this.bindClick('Canvas/set_panel/btn_exit', () => this.exitGame());
        this.bindClick('Canvas/set_panel/btn_language', () => this.switchLanguage());

        this.hideAllPanels();
        this.updateSettingsToggles();
    }

    refreshTexts() {
        const text = getGameText();
        this.setLabel('Canvas/rule_panel/scrollView/view/content/item', text.rules);
        this.setLabel('Canvas/set_panel/lab_bgm', text.music);
        this.setLabel('Canvas/set_panel/lab_audio', text.sound);
        this.setLabel('Canvas/set_panel/btn_exit/New Label', text.exit);
        this.setLabel('Canvas/set_panel/btn_language/New Label', text.language);
    }

    isAnyPanelOpen() {
        return !!((this.rulePanel && this.rulePanel.active) || (this.setPanel && this.setPanel.active));
    }

    private bindClick(path: string, callback: () => void) {
        const node = cc.find(path);
        if (node) {
            node.on(cc.Node.EventType.TOUCH_END, () => {
                this.audio.startMusicIfNeeded();
                callback();
            });
        }
    }

    private hideAllPanels() {
        this.hidePanel(this.rulePanel);
        this.hidePanel(this.setPanel);
    }

    private showPanel(panel: cc.Node) {
        if (!panel) {
            return;
        }

        if (panel === this.rulePanel) {
            this.hidePanel(this.setPanel);
        } else if (panel === this.setPanel) {
            this.hidePanel(this.rulePanel);
        }

        panel.active = true;
        panel.opacity = 0;
        panel.scale = 0.96;
        cc.tween(panel)
            .to(0.14, { opacity: 255, scale: 1 }, { easing: 'sineOut' })
            .start();
    }

    private hidePanel(panel: cc.Node) {
        if (panel) {
            panel.active = false;
        }
    }

    private setMusicEnabled(enabled: boolean) {
        this.audio.setMusicEnabled(enabled);
        this.updateSettingsToggles();
    }

    private setSoundEnabled(enabled: boolean) {
        this.audio.setSoundEnabled(enabled);
        this.updateSettingsToggles();
    }

    private switchLanguage() {
        toggleLanguage();
        this.refreshTexts();
        if (this.onLanguageChanged) {
            this.onLanguageChanged();
        }
    }

    private updateSettingsToggles() {
        if (this.bgmToggleOn) {
            this.bgmToggleOn.active = this.audio.isMusicEnabled();
        }
        if (this.bgmToggleOff) {
            this.bgmToggleOff.active = !this.audio.isMusicEnabled();
        }
        if (this.audioToggleOn) {
            this.audioToggleOn.active = this.audio.isSoundEnabled();
        }
        if (this.audioToggleOff) {
            this.audioToggleOff.active = !this.audio.isSoundEnabled();
        }
    }

    private setLabel(path: string, text: string) {
        const node = cc.find(path);
        const label = node ? node.getComponent(cc.Label) : null;
        if (label) {
            label.string = text;
        }
    }

    private exitGame() {
        const wx = (window as any).wx;
        if (wx && wx.exitMiniProgram) {
            wx.exitMiniProgram({});
            return;
        }

        cc.game.end();
    }
}
