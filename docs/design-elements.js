'use strict';

const root = document.documentElement;
const byId = id => document.getElementById(id);
const modes = ['light', 'dark'];
const names = { light: '浅色', dark: '深色' };
const states = {
    normal: '常显', highlighted: '高亮', selected: '选中', disabled: '禁用'
};
const groupNames = { controlBackground: '控件背景', controlText: '控件文本', accent: '重点色' };
const panels = { titleBar: '标题栏', background: '背景', secondaryBackground: '二级背景' };
const fields = {
    controlBackground: ['control', 'control-hover', 'control-selected', 'control-disabled'],
    controlText: ['text', 'text-strong', 'text-selected', 'text-disabled'],
    accent: ['brand', 'brand-hover', 'brand-selected', 'brand-disabled'],
    panel: ['window-header', 'surface-1', 'surface-2']
};
const support = [
    ['workspace', '工作区底板', '多窗口之间的底色', 'grid-1x2'],
    ['canvas', '场景画布', '3D 仿真视口', 'box'],
    ['surface-3', '坐标分组', '机械臂坐标网格底色', 'grid-3x3-gap'],
    ['text-muted', '次要文字', '说明、单位、辅助信息', 'type'],
    ['blue', '信息', '下载、构建信息', 'download'],
    ['green', '运行', '运行中、已连接', 'play-circle'],
    ['yellow', '提示', '编译、暂停、等待', 'pause-circle'],
    ['danger', '异常', '错误、危险操作', 'exclamation-triangle']
];
const scenes = {
    editor: ['动作编辑', '标题栏和操作栏分层，积木首次加载及复位时距画布上、左各 8 px。'],
    python: ['Python 选区', '选区使用控件选中背景，语法色在普通背景和选区上都要清晰。'],
    flow: ['动作流程', '节点用填充色和文字标识选中，运行与报错状态优先。'],
    arms: ['机械臂属性', '坐标区保持 2 px 等距，关节值与滑块对齐。'],
    binding: ['模型绑定', '名称与说明随选中状态一起换色，保留设备状态提示。'],
    cart: ['场景购物车', '选中、禁用和不可下单分别处理，数量与小计靠右对齐。']
};

// 直接读取工作台样式。同步取完两个主题后再渲染，不写工作台的偏好设置。
const initial = new URL(location.href).searchParams.get('theme') === 'dark' ? 'dark' : 'light';
const palette = {};
for (const mode of modes) {
    root.dataset.theme = mode;
    const computed = getComputedStyle(root);
    const keys = [...Object.values(fields).flat(), ...support.map(item => item[0])];
    palette[mode] = Object.fromEntries(keys.map(key => [
        key, computed.getPropertyValue('--ui-' + key).trim().toUpperCase()
    ]));
}
root.dataset.theme = initial;


function channels(hex) {
    return hex.slice(1).match(/../g).map(s => parseInt(s, 16));
}

function contrast(a, b) {
    const luminance = hex => channels(hex).reduce((sum, channel, index) => {
        const n = channel / 255;
        return sum + [0.2126, 0.7152, 0.0722][index] * (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4);
    }, 0);
    const x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

function ratio(colors, key) {
    const index = Math.max(fields.controlText.indexOf(key), fields.controlBackground.indexOf(key));
    if (index >= 0) return contrast(colors[fields.controlText[index]], colors[fields.controlBackground[index]]);
    if (fields.accent.includes(key)) return contrast(colors[key], '#FFFFFF');
    return contrast(colors[key], colors.text);
}

function swatch(mode, key, label) {
    const hex = palette[mode][key];
    const ink = contrast(hex, '#FFFFFF') >= 4.5 ? '#FFFFFF' : '#15181D';
    return `<button class="swatch" style="--chip:${hex};--ink:${ink}" data-key="${key}"
        data-label="${names[mode]}${label}" data-hex="${hex}"></button>`;
}

function preview(mode, content) {
    const vars = Object.entries(palette[mode]).map(([key, value]) => '--ui-' + key + ':' + value);
    return `<article class="preview ${mode}" style="${vars.join(';')}">${content}</article>`;
}

function renderColors() {
    byId('palettes').innerHTML = modes.map(mode => {
        const titles = Object.values(groupNames).map(name => `<span>${name}</span>`).join('');
        const rows = Object.values(states).map((state, i) => {
            const cells = Object.keys(groupNames).map(group => swatch(mode, fields[group][i], groupNames[group] + state));
            return `<span>${state}</span>${cells.join('')}`;
        });
        const surfaces = Object.values(panels).map((label, i) =>
            `<div><span>${label}</span>${swatch(mode, fields.panel[i], label)}</div>`);
        return preview(mode, `
            <h3><i class="bi bi-${mode === 'light' ? 'sun' : 'moon-stars'}"></i>${names[mode]}主题</h3>
            <div class="color-table"><span>状态</span>${titles}${rows.join('')}</div>
            <div class="panel-colors"><span>面板</span>${surfaces.join('')}</div>`);
    }).join('');

    byId('mapping').innerHTML = Object.entries(fields).map(([group, keys]) =>
        keys.map((key, index) => {
            const state = Object.keys(group === 'panel' ? panels : states)[index];
            const ratios = modes.map(mode => ratio(palette[mode], key).toFixed(2) + '∶1');
            return `<tr><td>${group}.${state}</td><td>--ui-${key}</td><td>${ratios[0]}</td><td>${ratios[1]}</td></tr>`;
        }).join('')
    ).join('');

    byId('layers').innerHTML = modes.map(mode => preview(mode, `
        <div class="base">
          <div class="pane">
            <div class="pane-title"><i class="bi bi-code-square"></i>动作编辑<small>标题栏 · 28 px</small></div>
            <div class="pane-tools">当前程序 <strong>搬运区</strong><small>二级背景 · 36 px</small></div>
            <div class="pane-body"><span>搬运区</span>主区域<small>背景</small></div>
          </div>
        </div>`)).join('');
    byId('support').innerHTML = '<div>用途</div><div>CSS 变量</div><div>浅色</div><div>深色</div>' +
        support.map(([key, label, usage, icon]) =>
            `<div class="usage"><i class="bi bi-${icon}"></i><strong>${label}</strong><span>${usage}</span></div>
             <code>--ui-${key}</code>${swatch('light', key, label)}${swatch('dark', key, label)}`
        ).join('');
}

function showFormat(format) {
    root.dataset.formatDisplay = format;
    document.querySelectorAll('.swatch').forEach(button => {
        const { hex, label, key } = button.dataset;
        const rgb = channels(hex).join(',');
        button.textContent = format === 'hex' ? hex : rgb;
        button.dataset.value = format === 'hex' ? hex : 'rgb(' + rgb + ')';
        button.title = label + ' · --ui-' + key + ' · 点击复制 ' + button.dataset.value;
        button.setAttribute('aria-label', button.title);
    });
}

let timer;
async function copyColor(button) {
    const { value } = button.dataset;
    try {
        await navigator.clipboard.writeText(value);
    } catch {
        const input = document.createElement('textarea');
        input.value = value;
        input.style.position = 'fixed';
        input.style.top = '0';
        document.body.append(input);
        input.select();
        let copied = false;
        try { copied = document.execCommand('copy'); } catch { /* 使用手动复制 */ }
        input.remove();
        button.focus({ preventScroll: true });
        if (!copied) {
            window.prompt('请复制色值', value);
            return;
        }
    }
    byId('copied').textContent = '已复制 ' + value;
    clearTimeout(timer);
    timer = setTimeout(() => { byId('copied').textContent = ''; }, 1800);
}

function renderExamples() {
    const colors = palette[root.dataset.theme];
    const statesRow = Object.values(states).map(label => `<span>${label}</span>`).join('');
    const matrixRow = primary => Object.keys(states).map((_, index) => {
        const bg = colors[fields[primary ? 'accent' : 'controlBackground'][index]];
        const ink = primary ? '#FFFFFF' : colors[fields.controlText[index]];
        return `<span style="background:${bg};color:${ink}">${primary ? '保存' : '设备库'}</span>`;
    }).join('');
    byId('buttons-demo').innerHTML = `<span></span>${statesRow}<strong>普通控件</strong>${matrixRow(false)}
        <strong>主按钮</strong>${matrixRow(true)}`;
    const key = byId('scenes').querySelector('[aria-pressed="true"]').dataset.scene;
    const [name, description] = scenes[key];
    byId('scene').src = 'assets/themes-v1.7.3/' + key + '-' + root.dataset.theme + '.png';
    byId('scene').alt = names[root.dataset.theme] + ' · ' + name;
    byId('original').href = byId('scene').src;
    byId('scene-note').textContent = description;
}

function select(group, active) {
    group.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button === active)));
}

const links = [...document.querySelectorAll('nav a')];
function updateNavigation() {
    const top = parseFloat(getComputedStyle(root).scrollPaddingTop) + 12;
    const active = links.filter(link => document.querySelector(link.hash).getBoundingClientRect().top <= top).pop();
    const end = scrollY + innerHeight >= root.scrollHeight - 2;
    const target = links.find(link => link.hash === location.hash);
    // 最后几节可能无法滚到顶部，优先标出仍在视区内的跳转目标。
    const targetVisible = target && document.querySelector(target.hash).getBoundingClientRect().top >= top - 13;
    const selected = end ? (targetVisible ? target : links.at(-1)) : (active || links[0]);
    if (selected.hasAttribute('aria-current')) return;
    document.querySelector('nav [aria-current]')?.removeAttribute('aria-current');
    selected.setAttribute('aria-current', 'location');
    if (innerWidth <= 1000) {
        selected.parentElement.scrollLeft = selected.offsetLeft;
    }
}

renderColors();
showFormat('hex');
byId('coordinates').innerHTML = [
    ['世界坐标', '237.985', '525.006', '0.000', '0.000', '0.000', '0.000'],
    ['笛卡尔设置', '-520.00', '-202.00', '38.00', '90.00', '0.00', '0.00']
].map(([title, ...values]) => {
    const axes = ['X', 'Y', 'Z', 'RX', 'RY', 'RZ'].map((axis, i) =>
        `<label>${axis}<input aria-label="${title} ${axis}" inputmode="decimal" value="${values[i]}"></label>`);
    return `<div class="coord-title">${title}</div><div class="coords">${axes.join('')}</div>`;
}).join('');
byId('scenes').innerHTML = Object.entries(scenes).map(([key, [name]], index) =>
    `<button aria-pressed="${index === 0}" data-scene="${key}">${name}</button>`).join('');
select(byId('themes'), document.querySelector('[data-mode="' + initial + '"]'));
renderExamples();

byId('speed').addEventListener('input', event => {
    const slider = event.target;
    slider.style.setProperty('--range-fill', slider.value + '%');
    slider.nextElementSibling.value = slider.value + '%';
});

document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.matches('.swatch')) return copyColor(button);
    const group = button.closest('[role="group"]');
    if (!group) return;
    select(group, button);
    if (group.id === 'formats') showFormat(button.dataset.format);
    if (group.id === 'themes') {
        root.dataset.theme = button.dataset.mode;
        const locationUrl = new URL(location.href);
        locationUrl.searchParams.set('theme', root.dataset.theme);
        history.replaceState(null, '', locationUrl);
    }
    if (group.id === 'scenes' || group.id === 'themes') renderExamples();
    if (group.matches('.libraries')) {
        group.nextElementSibling.textContent = {
            公共库: '机械臂 · 电缸 · 电爪', 本地库: '定位治具转接板', 案例库: 'XYZ 演示'
        }[button.textContent];
    }
});
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('load', updateNavigation);
window.addEventListener('hashchange', updateNavigation);
