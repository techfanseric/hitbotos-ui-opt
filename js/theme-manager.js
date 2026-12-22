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
            const files = frame.id === 'action-editor-frame'
                ? ['palette', 'spacing', 'action-editor']
                : doc.location.pathname.includes('/flow-path/') ? ['palette', 'flow-editor'] : ['palette'];
            for (const file of files) {
                const link = doc.createElement('link');
                link.rel = 'stylesheet';
                link.href = new URL(`css/${file}.css?v=1.7.3.19`, document.baseURI).href;
                doc.head.appendChild(link);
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
                body[arco-theme="light"] .ace_marker-layer .ace_active-line {
                    background: #fcebec !important;
                }
                /* Ace 的文本与选区分层渲染，词法颜色需同时适用于普通底和选中底。 */
                body[arco-theme] .ace_marker-layer :is(.ace_selection, .ace_selected-word) {
                    background: var(--ui-control-selected) !important;
                    border: none !important;
                    box-shadow: none !important;
                }
                body[arco-theme="light"] .ace_line :where(span) { color: inherit !important; }
                body[arco-theme="light"] .ace_line :is(.ace_function, .ace_entity, .ace_support, .ace_variable) {
                    color: #5c3a81 !important;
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
                    color: #165d37 !important;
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
                body[arco-theme="dark"] .ace_marker-layer .ace_active-line {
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
                body[arco-theme="light"] .ace_comment { color: #4b5563 !important; }
            `;
            style.textContent += `
                html[data-theme="light"], body[arco-theme="light"] { --hitbot-frame-canvas: #eef0f2; --hitbot-frame-border: #d7dce2; --hitbot-frame-muted: #566173; }
                html[data-theme="dark"], body[arco-theme="dark"] { --hitbot-frame-canvas: #242424; --hitbot-frame-border: #474747; --hitbot-frame-muted: #bcbcbc; }
                html[data-theme="light"], body[arco-theme="light"], html[data-theme="dark"], body[arco-theme="dark"] { background: var(--hitbot-frame-canvas) !important; color: var(--ui-text) !important; }
                body[arco-theme] #app,
                body[arco-theme] .top-bar,
                body[arco-theme] .menu-bar,
                body[arco-theme] .program-tab,
                body[arco-theme] .log-bar,
                body[arco-theme] .arco-layout,
                body[arco-theme] .arco-layout-content,
                body[arco-theme] .arco-layout-sider,
                body[arco-theme] .arco-layout-footer { background-color: var(--ui-surface-2) !important; color: var(--ui-text) !important; border-color: var(--hitbot-frame-border) !important; }
                body[arco-theme] .arco-menu,
                body[arco-theme] .arco-card,
                body[arco-theme] .arco-resizebox,
                body[arco-theme] .arco-tabs-nav,
                body[arco-theme] .arco-tabs-content,
                body[arco-theme] .ace_editor,
                body[arco-theme] .ace_scroller,
                body[arco-theme] .ace_gutter,
                body[arco-theme] .ace_content { background: var(--ui-surface-1) !important; color: var(--ui-text) !important; border-color: var(--hitbot-frame-border) !important; }
                /* 动作编辑与流程编辑复用同一套状态色，积木、代码语法保留专用颜色。 */
                body[arco-theme] :is(.arco-modal-header, .arco-drawer-header) {
                    background: var(--ui-window-header) !important;
                    border: 0 !important;
                }
                /* 窗内操作区独立于宿主窗口标题，左侧程序栏、工具栏、代码和日志同级。 */
                body[arco-theme] :is(.arco-card-header, .arco-layout-header),
                body[arco-theme] :is(.arco-card-header, .arco-layout-header, .arco-resizebox) .arco-tabs-nav {
                    background: var(--ui-surface-2) !important;
                    border: 0 !important;
                }
                body[arco-theme] :is(.arco-btn, .arco-input-wrapper, .arco-select-view, .arco-textarea-wrapper,
                    .arco-menu-item, .arco-menu-inline-header, .arco-tabs-tab, .arco-dropdown-option, .arco-select-option) {
                    border: 0 !important;
                    box-shadow: none !important;
                    color: var(--ui-text) !important;
                }
                body[arco-theme] :is(.arco-btn, .arco-input-wrapper, .arco-select-view, .arco-textarea-wrapper) {
                    background-color: var(--ui-control) !important;
                }
                body[arco-theme] :is(.arco-btn, .arco-menu-item, .arco-menu-inline-header, .arco-tabs-tab,
                    .arco-dropdown-option, .arco-select-option):is(:hover, :focus-visible),
                body[arco-theme] :is(.arco-input-wrapper, .arco-select-view, .arco-textarea-wrapper):focus-within {
                    background-color: var(--ui-control-hover) !important;
                    color: var(--ui-text-strong) !important;
                }
                body[arco-theme] :is(.arco-menu-item, .arco-menu-inline-header, .arco-tabs-tab, .arco-dropdown-option,
                    .arco-select-option):is(.arco-menu-selected, .arco-tabs-tab-active, .arco-dropdown-option-selected, .arco-select-option-selected) {
                    background-color: var(--ui-control-selected) !important;
                    color: var(--ui-text-selected) !important;
                    font-weight: 600;
                }
                body[arco-theme] .arco-menu-item .arco-menu-icon .arco-icon,
                body[arco-theme] :is(.arco-tabs-tab-title, .arco-menu-icon, .arco-menu-item-inner, .arco-input, .arco-select-view-value) {
                    color: inherit !important;
                }
                body[arco-theme] .arco-tabs-tab-title { background: transparent !important; }
                body[arco-theme] .arco-tabs-nav-ink { display: none !important; }
                body[arco-theme] :is(button, [tabindex], .arco-switch):focus-visible {
                    outline: 2px solid var(--ui-text-strong) !important;
                    outline-offset: -2px;
                }
                body[arco-theme] .arco-checkbox-icon {
                    background: var(--ui-text-disabled) !important;
                    border: 0 !important;
                    box-shadow: none !important;
                }
                body[arco-theme] .arco-switch:not(.arco-switch-checked) { background: var(--ui-text-disabled) !important; }
                body[arco-theme] :is(.arco-switch-checked, .arco-checkbox-checked .arco-checkbox-icon) {
                    color: white !important;
                    background: var(--ui-brand-selected) !important;
                    border: 0 !important;
                }
                body[arco-theme] :is(.arco-switch-checked.arco-switch-disabled, .arco-checkbox-checked.arco-checkbox-disabled .arco-checkbox-icon) {
                    background: var(--ui-brand-disabled) !important;
                    opacity: 1;
                }
                body[arco-theme] .arco-btn.arco-btn-primary {
                    color: #fff !important;
                    background: var(--ui-brand) !important;
                    border: 0 !important;
                }
                body[arco-theme] .arco-btn-primary:is(:hover, :focus-visible) { background: var(--ui-brand-hover) !important; }
                body[arco-theme] .arco-btn-primary:active { background: var(--ui-brand-selected) !important; }
                body[arco-theme] :is(.arco-btn, .arco-menu-item, .arco-select-option, .arco-input-wrapper, .arco-select-view,
                    .arco-tabs-tab):is(:disabled, .arco-btn-disabled, .arco-menu-disabled, .arco-select-option-disabled,
                    .arco-input-disabled, .arco-select-view-disabled, .arco-tabs-tab-disabled) {
                    background-color: var(--ui-control-disabled) !important;
                    color: var(--ui-text-disabled) !important;
                    opacity: 1;
                }
                body[arco-theme] .arco-btn-primary:is(.arco-btn-disabled, :disabled) {
                    background: var(--ui-brand-disabled) !important;
                    color: #fff !important;
                }
                body[arco-theme] .ace_gutter { color: var(--hitbot-frame-muted) !important; }
                body[arco-theme] .blocklyMainBackground { fill: var(--ui-surface-1) !important; }
                body[arco-theme="dark"] .blocklyFlyoutBackground { fill: var(--ui-surface-2) !important; }
                body[arco-theme="light"] .arco-menu,
                body[arco-theme="light"] .arco-card,
                body[arco-theme="light"] .arco-resizebox,
                body[arco-theme="light"] .arco-tabs-nav,
                body[arco-theme="light"] .arco-tabs-content,
                body[arco-theme="dark"] .arco-menu,
                body[arco-theme="dark"] .arco-card,
                body[arco-theme="dark"] .arco-resizebox,
                body[arco-theme="dark"] .arco-tabs-nav,
                body[arco-theme="dark"] .arco-tabs-content { background-color: var(--ui-surface-1) !important; }
            `;
            doc.head?.appendChild(style);
            // 动作流程在切换侧栏后才挂载。首次加载即应用当前主题。
            if (frame.id === 'action-editor-frame') {
                doc.addEventListener('load', (event) => {
                    if (event.target.tagName === 'IFRAME') bindFrameTree(event.target, getTheme());
                }, true);
            }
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
