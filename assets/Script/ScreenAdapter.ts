export function applyScreenFit() {
    const canvas = cc.find('Canvas');
    const canvasComp = canvas ? canvas.getComponent(cc.Canvas) : null;
    if (!canvasComp) {
        return;
    }

    const frame = cc.view.getFrameSize();
    const frameRatio = frame.width / frame.height;
    const designRatio = 1080 / 1920;
    canvasComp.designResolution = cc.size(1080, 1920);
    canvasComp.fitWidth = frameRatio < designRatio;
    canvasComp.fitHeight = frameRatio >= designRatio;
}
