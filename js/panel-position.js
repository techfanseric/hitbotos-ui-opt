// 设备库、变量优先留在仿真窗口。绑定和购物车需要更多空间，可跨窗口显示。
function anchorScenePanel(panel, { workspace = false, preferredHeight = 220 } = {}) {
    const toolbar = document.querySelector('.left-toolbar');
    const simulation = toolbar.closest('.simulation-window');
    const status = document.querySelector('.status-bar');
    const clamp = (value, min, max) => Math.max(min, Math.min(value, max));

    function position() {
        if (!panel.getClientRects().length || panel.classList.contains('dragging')) return;
        const anchor = toolbar.getBoundingClientRect();
        if (!anchor.width) return;
        const gap = parseFloat(getComputedStyle(panel).getPropertyValue('--ds-panel-gap'));
        const scene = simulation.getBoundingClientRect();
        const bottom = (status?.getBoundingClientRect().top || innerHeight) - gap;
        const manual = panel.dataset.moved === 'true';
        const available = scene.right - anchor.right - 2 * gap;
        const local = !manual && !workspace && available >= 200 && scene.height >= 200;
        const left = local ? scene.left + gap : gap;
        const right = local ? scene.right - gap : innerWidth - gap;
        const limit = local ? Math.min(bottom, scene.bottom - gap) : bottom;

        // 窄栏可略收窄列表。跨窗浮层右侧放不下时，优先换到工具栏左侧。
        const space = right - anchor.right - gap;
        const width = local ? space : right - left;
        panel.style.maxWidth = Math.floor(width) + 'px';
        let x = anchor.right + gap;
        if (space < panel.offsetWidth && anchor.left - gap - panel.offsetWidth >= left) {
            x = anchor.left - gap - panel.offsetWidth;
        }
        const y = manual ? panel.offsetTop : anchor.top;
        const height = manual ? panel.offsetHeight : preferredHeight;
        const top = clamp(y, gap, local ? limit : limit - height);
        panel.style.maxHeight = Math.max(0, Math.floor(limit - top)) + 'px';
        panel.style.left = Math.round(clamp(manual ? panel.offsetLeft : x, left, right - panel.offsetWidth)) + 'px';
        panel.style.top = Math.round(top) + 'px';
    }

    const observer = new ResizeObserver(position);
    observer.observe(simulation);
    observer.observe(toolbar);
    window.addEventListener('resize', position);
    return position;
}
