// HitbotOS 主题管理
// 主题状态只负责视觉和偏好，不重置布局、面板或场景数据。
(function initHitbotThemeManager() {
    const STORAGE_KEY = 'hitbot-ui-theme';
    const THEMES = new Set(['light', 'dark']);
    const root = document.documentElement;

    function getSystemTheme() {
        return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function getTheme() {
        const current = root.dataset.theme;
        return THEMES.has(current) ? current : 'light';
    }

    function persistTheme(theme) {
        try {
            window.localStorage.setItem(STORAGE_KEY, theme);
        } catch (error) {
            console.warn('主题偏好无法保存:', error);
        }
    }

    function updateThemeControls(theme) {
        document.querySelectorAll('[data-theme-value]').forEach((control) => {
            const selected = control.dataset.themeValue === theme;
            control.setAttribute('aria-checked', String(selected));
        });

        document.querySelectorAll('[data-theme-icon]').forEach((icon) => {
            icon.classList.toggle('bi-sun', theme === 'light');
            icon.classList.toggle('bi-moon-stars', theme === 'dark');
        });
    }

    function applyThemeToFrame(frame, theme) {
        if (!frame?.contentDocument) return;
        const doc = frame.contentDocument;
        doc.documentElement.dataset.theme = theme;
        doc.documentElement.style.colorScheme = theme;
        doc.body?.setAttribute('arco-theme', theme);

        if (!doc.getElementById('hitbot-frame-theme')) {
            if (frame.id === 'action-editor-frame') {
                for (const file of ['spacing', 'action-editor']) {
                    const link = doc.createElement('link');
                    link.rel = 'stylesheet';
                    link.href = new URL(`css/${file}.css?v=1.7.3.16`, document.baseURI).href;
                    doc.head.appendChild(link);
                }
            }
            const style = doc.createElement('style');
            style.id = 'hitbot-frame-theme';
            style.textContent = `
                html[data-theme="light"], body[arco-theme="light"] {
                    color-scheme: light;
                    background: #f7f8fa !important;
                    color: #1f2329;
                }
                body[arco-theme="light"] #app,
                body[arco-theme="light"] .top-bar,
                body[arco-theme="light"] .menu-bar,
                body[arco-theme="light"] .program-tab,
                body[arco-theme="light"] .log-bar {
                    background-color: #f7f8fa !important;
                    color: #1f2329 !important;
                }
                body[arco-theme="light"] .ace_editor {
                    background: #ffffff !important;
                    color: #1f2329 !important;
                }
                body[arco-theme="light"] .ace_scroller,
                body[arco-theme="light"] .ace_gutter {
                    background: #ffffff !important;
                    color: #566173 !important;
                }
                body[arco-theme="light"] .ace_text-layer,
                body[arco-theme="light"] .ace_content,
                body[arco-theme="light"] .ace_line {
                    color: #1f2329 !important;
                }
                body[arco-theme="light"] .ace_cursor {
                    color: #bd1c22 !important;
                }
                body[arco-theme="light"] .ace_marker-layer .ace_active-line,
                body[arco-theme="light"] .ace_marker-layer .ace_selected-word {
                    background: #fcebec !important;
                }
                body[arco-theme="light"] .ace_marker-layer .ace_selection,
                body[arco-theme="light"] .ace_selection {
                    background: #dce8f7 !important;
                    color: #1f2329 !important;
                }
                body[arco-theme="light"] .ace_print-margin,
                body[arco-theme="light"] .ace_scrollbar-v,
                body[arco-theme="light"] .ace_scrollbar-h {
                    background: #eef1f4 !important;
                }
                body[arco-theme="light"] .ace_gutter-active-line {
                    background: #eef1f4 !important;
                }
                body[arco-theme="light"] .ace_gutter {
                    border-right: 1px solid #d7dce2 !important;
                }
                body[arco-theme="light"] .ace_keyword,
                body[arco-theme="light"] .ace_storage {
                    color: #9b252b !important;
                }
                body[arco-theme="light"] .ace_string,
                body[arco-theme="light"] .ace_constant {
                    color: #1b6b43 !important;
                }
                body[arco-theme="light"] .blocklyMainBackground {
                    fill: #ffffff !important;
                }
                html[data-theme="dark"], body[arco-theme="dark"] {
                    color-scheme: dark;
                    background: #242424 !important;
                    color: #dddddd;
                }
                body[arco-theme="dark"] #app,
                body[arco-theme="dark"] .top-bar,
                body[arco-theme="dark"] .menu-bar,
                body[arco-theme="dark"] .program-tab,
                body[arco-theme="dark"] .log-bar,
                body[arco-theme="dark"] .arco-layout,
                body[arco-theme="dark"] .arco-layout-content,
                body[arco-theme="dark"] .arco-layout-sider,
                body[arco-theme="dark"] .arco-layout-footer {
                    background-color: #2b2b2b !important;
                    color: #dddddd !important;
                    border-color: #474747 !important;
                }
                body[arco-theme="dark"] .arco-menu,
                body[arco-theme="dark"] .arco-card,
                body[arco-theme="dark"] .arco-resizebox,
                body[arco-theme="dark"] .arco-tabs-nav,
                body[arco-theme="dark"] .arco-tabs-content {
                    background-color: #303030 !important;
                    color: #dddddd !important;
                    border-color: #474747 !important;
                }
                body[arco-theme="dark"] .arco-menu-item,
                body[arco-theme="dark"] .arco-tabs-tab,
                body[arco-theme="dark"] .arco-tabs-tab-title {
                    color: #bcbcbc !important;
                }
                body[arco-theme="dark"] .arco-menu-item:hover,
                body[arco-theme="dark"] .arco-tabs-tab:hover {
                    background-color: #454545 !important;
                    color: #ffffff !important;
                }
                body[arco-theme="dark"] .arco-menu-item.arco-menu-selected,
                body[arco-theme="dark"] .arco-tabs-tab-active {
                    background-color: rgba(189, 28, 34, 0.22) !important;
                    color: #ffb6b9 !important;
                }
                body[arco-theme="dark"] .arco-menu-item.arco-menu-selected *,
                body[arco-theme="dark"] .arco-tabs-tab-active * {
                    color: #ffb6b9 !important;
                }
                body[arco-theme="dark"] .arco-btn {
                    color: #dddddd !important;
                    background-color: #3a3a3a !important;
                    border-color: #474747 !important;
                }
                body[arco-theme="dark"] .arco-btn:hover {
                    background-color: #454545 !important;
                    color: #ffffff !important;
                }
                body[arco-theme="dark"] .ace_editor,
                body[arco-theme="dark"] .ace_scroller,
                body[arco-theme="dark"] .ace_gutter,
                body[arco-theme="dark"] .ace_content {
                    background: #303030 !important;
                    color: #dddddd !important;
                }
                body[arco-theme="dark"] .ace_gutter {
                    color: #bcbcbc !important;
                    border-right: 1px solid #474747 !important;
                }
                body[arco-theme="dark"] .ace_text-layer,
                body[arco-theme="dark"] .ace_line {
                    color: #dddddd !important;
                }
                body[arco-theme="dark"] .ace_cursor {
                    color: #ff9a9e !important;
                }
                body[arco-theme="dark"] .ace_marker-layer .ace_active-line,
                body[arco-theme="dark"] .ace_marker-layer .ace_selected-word {
                    background: rgba(189, 28, 34, 0.22) !important;
                }
                body[arco-theme="dark"] .blocklyMainBackground {
                    fill: #303030 !important;
                }
                body[arco-theme="dark"] .blocklyToolboxDiv,
                body[arco-theme="dark"] .blocklyFlyoutBackground {
                    fill: #2b2b2b !important;
                    background: #2b2b2b !important;
                }

                body[arco-theme="light"] .arco-btn-text {
                    color: #343b46 !important;
                }
                body[arco-theme="light"] .arco-btn-disabled {
                    color: #596578 !important;
                }
                body[arco-theme="dark"] .arco-btn-disabled {
                    color: #bcbcbc !important;
                }
                body[arco-theme] .arco-switch:not(.arco-switch-checked) {
                    background: #747b85 !important;
                }
                body[arco-theme] .arco-switch-checked,
                body[arco-theme] .arco-btn-primary:not(.arco-btn-disabled) {
                    color: #fff !important;
                    background: #bd1c22 !important;
                }
                /* 选中菜单沿用品牌红；保留积木分类色与输入框本身的文字颜色。 */
                body[arco-theme="light"] .arco-menu-item.arco-menu-selected,
                body[arco-theme="light"] .arco-tabs-tab-active {
                    background-color: #fcebec !important;
                    color: #9b252b !important;
                }
                body[arco-theme="light"] .arco-menu-item.arco-menu-selected *,
                body[arco-theme="light"] .arco-tabs-tab-active * {
                    color: #9b252b !important;
                }
                body[arco-theme] .arco-tabs-nav-ink { background-color: #bd1c22 !important; }
                body[arco-theme] .blocklyPath:is([fill="#5ba5a5" i], [fill="#a5805b" i], [fill="#5ba55b" i])
                    ~ g:not([data-id]):not(.blocklyEditableText):not(.blocklyNonEditableText) > .blocklyText {
                    fill: #101215 !important;
                }
                body[arco-theme] .blocklyFieldRect + .blocklyText tspan { fill: #242424 !important; }
                body[arco-theme="dark"] .ace_keyword,
                body[arco-theme="dark"] .ace_storage { color: #ffb6b9 !important; }
                body[arco-theme="dark"] .ace_string,
                body[arco-theme="dark"] .ace_constant { color: #8be5ac !important; }
                body[arco-theme="dark"] .ace_comment { color: #bcbcbc !important; }
                body[arco-theme="light"] .ace_comment { color: #566173 !important; }
            `;
            style.textContent += `
                html[data-theme="light"], body[arco-theme="light"] { --hitbot-frame-canvas: #eef0f2; --hitbot-frame-surface-1: #ffffff; --hitbot-frame-surface-2: #f7f8fa; --hitbot-frame-border: #d7dce2; --hitbot-frame-text: #1f2329; --hitbot-frame-muted: #566173; --hitbot-frame-control: #eef1f4; }
                html[data-theme="dark"], body[arco-theme="dark"] { --hitbot-frame-canvas: #242424; --hitbot-frame-surface-1: #303030; --hitbot-frame-surface-2: #2b2b2b; --hitbot-frame-border: #474747; --hitbot-frame-text: #dddddd; --hitbot-frame-muted: #bcbcbc; --hitbot-frame-control: #3a3a3a; }
                html[data-theme="light"], body[arco-theme="light"], html[data-theme="dark"], body[arco-theme="dark"] { background: var(--hitbot-frame-canvas) !important; color: var(--hitbot-frame-text) !important; }
                body[arco-theme] #app,
                body[arco-theme] .top-bar,
                body[arco-theme] .menu-bar,
                body[arco-theme] .program-tab,
                body[arco-theme] .log-bar,
                body[arco-theme] .arco-layout,
                body[arco-theme] .arco-layout-content,
                body[arco-theme] .arco-layout-sider,
                body[arco-theme] .arco-layout-footer { background-color: var(--hitbot-frame-surface-2) !important; color: var(--hitbot-frame-text) !important; border-color: var(--hitbot-frame-border) !important; }
                body[arco-theme] .arco-menu,
                body[arco-theme] .arco-card,
                body[arco-theme] .arco-resizebox,
                body[arco-theme] .arco-tabs-nav,
                body[arco-theme] .arco-tabs-content,
                body[arco-theme] .ace_editor,
                body[arco-theme] .ace_scroller,
                body[arco-theme] .ace_gutter,
                body[arco-theme] .ace_content { background: var(--hitbot-frame-surface-1) !important; color: var(--hitbot-frame-text) !important; border-color: var(--hitbot-frame-border) !important; }
                body[arco-theme] .arco-btn { background-color: var(--hitbot-frame-control) !important; color: var(--hitbot-frame-text) !important; border-color: var(--hitbot-frame-border) !important; }
                body[arco-theme] .arco-menu-item,
                body[arco-theme] .arco-tabs-tab,
                body[arco-theme] .arco-tabs-tab-title,
                body[arco-theme] .ace_gutter { color: var(--hitbot-frame-muted) !important; }
                body[arco-theme] .blocklyMainBackground { fill: var(--hitbot-frame-surface-1) !important; }
                body[arco-theme="dark"] .blocklyFlyoutBackground { fill: var(--hitbot-frame-surface-2) !important; }
                body[arco-theme="light"] .arco-menu,
                body[arco-theme="light"] .arco-card,
                body[arco-theme="light"] .arco-resizebox,
                body[arco-theme="light"] .arco-tabs-nav,
                body[arco-theme="light"] .arco-tabs-content,
                body[arco-theme="dark"] .arco-menu,
                body[arco-theme="dark"] .arco-card,
                body[arco-theme="dark"] .arco-resizebox,
                body[arco-theme="dark"] .arco-tabs-nav,
                body[arco-theme="dark"] .arco-tabs-content { background-color: var(--hitbot-frame-surface-1) !important; }
            `;
            doc.head?.appendChild(style);
        }
    }

    function bindFrameTree(frame, theme) {
        applyThemeToFrame(frame, theme);
        if (frame.dataset.hitbotThemeListener !== 'true') {
            frame.dataset.hitbotThemeListener = 'true';
            frame.addEventListener('load', () => bindFrameTree(frame, getTheme()));
        }

        frame.contentDocument?.querySelectorAll('iframe').forEach((nestedFrame) => {
            bindFrameTree(nestedFrame, theme);
        });
    }

    function bindThemeFrames(theme) {
        document.querySelectorAll('iframe').forEach((frame) => {
            bindFrameTree(frame, theme);
        });
    }

    function setTheme(nextTheme, { persist = true } = {}) {
        const theme = THEMES.has(nextTheme) ? nextTheme : 'light';
        root.dataset.theme = theme;
        if (persist) persistTheme(theme);
        updateThemeControls(theme);
        bindThemeFrames(theme);
        window.dispatchEvent(new CustomEvent('hitbot:theme-changed', {
            detail: { theme, systemTheme: getSystemTheme() }
        }));
        return theme;
    }

    function bindThemeControls() {
        updateThemeControls(getTheme());
        bindThemeFrames(getTheme());
        document.querySelectorAll('[data-theme-value]').forEach((control) => {
            control.addEventListener('click', () => setTheme(control.dataset.themeValue));
        });

        const media = window.matchMedia?.('(prefers-color-scheme: dark)');
        media?.addEventListener?.('change', () => {
            let saved = null;
            try {
                saved = window.localStorage.getItem(STORAGE_KEY);
            } catch (error) {
                saved = null;
            }
            if (!THEMES.has(saved)) setTheme(getSystemTheme(), { persist: false });
        });
    }

    window.HitbotTheme = {
        getTheme,
        setTheme,
        getSystemTheme,
        applyFrameTheme: (frame) => applyThemeToFrame(frame, getTheme()),
        storageKey: STORAGE_KEY
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bindThemeControls, { once: true });
    } else {
        bindThemeControls();
    }
})();
