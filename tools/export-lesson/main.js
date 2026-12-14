// 单独导出的一课：把打包进来的图片、模型和朗读交给课文的代码，然后直接打开这一课（没有书桌、课本和单元首页）
import ASSETS from './assets.gen.js';
import lesson from '../../src/lessons/starreach.js';

globalThis.__LB_ASSETS = ASSETS;
globalThis.__LB_EXPORT = true;
const inst = lesson.create();
inst.mount({ el: null });
globalThis.__lesson = inst;          // 测试脚本用来查看放到哪了
