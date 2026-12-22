// 复用流程页的 Vue 与 X6 实例，仅在读入流程时校正负坐标造成的裁切。
import { w as watch } from '../flow-path/assets/arco-f635eb81.js';
import { b as graphRef } from '../flow-path/assets/index-bc09c6b8.js';

function revealNodes(graph) {
    if (!graph.getNodes().length) return;
    const { x, y } = graph.getContentBBox();
    const inset = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ds-panel-inset')) || 8;
    if (x < inset || y < inset) graph.translateBy(Math.max(0, inset - x), Math.max(0, inset - y));
}

watch(graphRef, (graph, previous, onCleanup) => {
    if (!graph) return;
    const onLoad = () => revealNodes(graph);
    graph.on('model:reseted', onLoad);
    onCleanup(() => graph.off('model:reseted', onLoad));
    onLoad();
}, { immediate: true });
