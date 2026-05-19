import { SOUND_NAMES } from './GameTypes';

export default class AudioManager {
    private sounds: { [key: string]: cc.AudioClip } = {};
    private musicStarted = false;
    private userActivatedAudio = false;
    private musicEnabled = true;
    private soundEnabled = true;

    constructor() {
        this.loadSettings();
    }

    loadAudio() {
        SOUND_NAMES.forEach((name) => this.loadOneAudio(name));
    }

    startMusicIfNeeded() {
        this.userActivatedAudio = true;
        if (!this.musicEnabled || this.musicStarted) {
            return;
        }

        const music = this.sounds.bgm_alchemy_loop;
        if (!music) {
            this.loadOneAudio('bgm_alchemy_loop');
            return;
        }

        this.musicStarted = true;
        cc.audioEngine.playMusic(music, true);
        cc.audioEngine.setMusicVolume(0.32);
    }

    playSound(name: string, volume = 1) {
        if (!this.soundEnabled) {
            return;
        }

        const clip = this.sounds[name];
        if (!clip) {
            this.loadOneAudio(name);
            return;
        }

        const id = cc.audioEngine.playEffect(clip, false);
        if (typeof id === 'number' && id >= 0) {
            cc.audioEngine.setVolume(id, volume);
        }
    }

    setMusicEnabled(enabled: boolean) {
        this.musicEnabled = enabled;
        this.saveSettings();
        if (enabled) {
            this.startMusicIfNeeded();
        } else {
            cc.audioEngine.stopMusic();
            this.musicStarted = false;
        }
    }

    setSoundEnabled(enabled: boolean) {
        this.soundEnabled = enabled;
        this.saveSettings();
        if (enabled) {
            this.playSound('spawn', 0.45);
        }
    }

    isMusicEnabled() {
        return this.musicEnabled;
    }

    isSoundEnabled() {
        return this.soundEnabled;
    }

    private loadOneAudio(name: string) {
        const path = `Audio/${name}`;
        const onLoaded = (err: Error, clip: cc.AudioClip) => {
            if (!err && clip) {
                this.sounds[name] = clip;
                if (name === 'bgm_alchemy_loop' && this.userActivatedAudio) {
                    this.startMusicIfNeeded();
                }
                return;
            }

            const loader = (cc as any).loader;
            if (loader && loader.loadRes) {
                loader.loadRes(path, cc.AudioClip, (fallbackErr: Error, fallbackClip: cc.AudioClip) => {
                    if (!fallbackErr && fallbackClip) {
                        this.sounds[name] = fallbackClip;
                        if (name === 'bgm_alchemy_loop' && this.userActivatedAudio) {
                            this.startMusicIfNeeded();
                        }
                        return;
                    }

                    this.loadRawAudio(name, fallbackErr || err);
                });
            } else {
                this.loadRawAudio(name, err);
            }
        };

        if (cc.resources && cc.resources.load) {
            cc.resources.load(path, cc.AudioClip, onLoaded);
        } else {
            onLoaded(new Error('cc.resources is unavailable'), null);
        }
    }

    private loadRawAudio(name: string, previousErr: Error) {
        const loader = (cc as any).loader;
        const urlTool = (cc as any).url;
        if (!loader || !loader.load || !urlTool || !urlTool.raw) {
            cc.warn(`Missing audio: ${name}`, previousErr);
            return;
        }

        const rawPath = urlTool.raw(`resources/Audio/${name}.wav`);
        loader.load(rawPath, (err: Error, clip: cc.AudioClip) => {
            if (err || !clip) {
                cc.warn(`Missing audio raw: ${name}`, err || previousErr);
                return;
            }

            this.sounds[name] = clip;
            if (name === 'bgm_alchemy_loop' && this.userActivatedAudio) {
                this.startMusicIfNeeded();
            }
        });
    }

    private loadSettings() {
        const storage = cc.sys && cc.sys.localStorage;
        if (!storage) {
            return;
        }

        const music = storage.getItem('alchemy_music_enabled');
        const sound = storage.getItem('alchemy_sound_enabled');
        this.musicEnabled = music !== '0';
        this.soundEnabled = sound !== '0';
    }

    private saveSettings() {
        const storage = cc.sys && cc.sys.localStorage;
        if (!storage) {
            return;
        }

        storage.setItem('alchemy_music_enabled', this.musicEnabled ? '1' : '0');
        storage.setItem('alchemy_sound_enabled', this.soundEnabled ? '1' : '0');
    }
}
