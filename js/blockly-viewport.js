// 与内嵌编辑器使用同一个 Blockly 实例，让滚动条、命中测试和图形共享坐标。
import { b as Blockly } from '../vendor/original-blockly/assets/blockly-b10616ab.js';

function positionProgram(workspace) {
    const { contentLeft, contentTop, viewWidth, viewHeight } = workspace.getMetrics();
    if (!viewWidth || !viewHeight || !workspace.getTopBlocks(false).length) return false;
    const inset = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ds-panel-inset')) || 8;
    workspace.scroll(inset - contentLeft, inset - contentTop);
    return true;
}

function installZoomIcons(workspace) {
    const icons = [
        ['Reset', '复位视图', 'M16 6v5m0 10v5M6 16h5m10 0h5M23 16a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 16h2'],
        ['In', '放大', 'M9 16h14M16 9v14'],
        ['Out', '缩小', 'M9 16h14']
    ];
    for (const [name, label, path] of icons) {
        const group = workspace.getParentSvg().querySelector('.blocklyZoom' + name);
        if (!group) continue;
        // 保留原有组的指针事件和 32px 点击范围，替换被 CSS 剪断的位图。
        group.innerHTML = `<title>${label}</title><rect width="32" height="32" rx="4"/><path d="${path}"/>`;
        if (name === 'Reset') {
            group.addEventListener('pointerdown', () => positionProgram(workspace));
        }
    }
}

let current;
let needsPosition;
let hiddenPosition;
const resize = new ResizeObserver(([entry]) => {
    if (!current?.getParentSvg()?.isConnected) return;
    if (!entry.contentRect.width || !entry.contentRect.height) {
        // 隐藏时原编辑器仍会响应窗口 resize，零尺寸使 Blockly 将滚动量钳制到内容左上角。
        if (!needsPosition) hiddenPosition ??= [current.scrollX, current.scrollY];
        return;
    }
    Blockly.svgResize(current);
    if (needsPosition) needsPosition = !positionProgram(current);
    else if (hiddenPosition) current.scroll(...hiddenPosition);
    hiddenPosition = null;
});

// 切换程序会重建工作区，加载积木可能晚于 SVG 挂载。
function syncWorkspace() {
    const workspace = window.workspace;
    if (!workspace || (workspace === current && !needsPosition)) return;
    const svg = workspace.getParentSvg();
    if (!svg?.isConnected) return;
    if (workspace !== current) {
        resize.disconnect();
        current = workspace;
        hiddenPosition = null;
        needsPosition = true;
        resize.observe(svg.parentElement);
        installZoomIcons(workspace);
    }
    if (svg.parentElement.clientWidth && svg.parentElement.clientHeight) needsPosition = !positionProgram(workspace);
}

new MutationObserver(syncWorkspace).observe(document.getElementById('app'), { childList: true, subtree: true });
syncWorkspace();
