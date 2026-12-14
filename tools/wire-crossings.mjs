// 统计实际绘制的管道中心线在活页桌面 xz 平面相交的导线对数。
// 默认查所有直接、间接引用 circuit.js 的活页。--list 列出 id，--shots 保存初态、接线变化与终态。
import fs from 'node:fs';
import path from 'node:path';
import { books, root } from './release-books.mjs';
import { dependenciesOf } from './changed-lessons.mjs';
import { requireTool } from './qa-deps.mjs';

const args = process.argv.slice(2);
const ids = args.filter((x) => !x.startsWith('--'));
const par = Number(args.find((x) => x.startsWith('--par='))?.slice(6) ?? 3);
if (!Number.isInteger(par) || par < 1) throw new Error('--par 需要正整数');
const jobs = books.flatMap((book) =>
  Object.keys(book.lessons)
    .filter((id) =>
      dependenciesOf(path.join(root, 'src/lessons', id + '.js')).has(
        path.join(root, 'src/lessons/kit/circuit.js'),
      ),
    )
    .map((id) => ({ book, id })),
);
if (args.includes('--list')) {
  console.log(jobs.map((j) => j.id).join(' '));
  process.exit(0);
}
for (const id of ids) if (!jobs.some((j) => j.id === id)) throw new Error('未知电路活页 ' + id);

// 没有 debug.qa 的自由探究课，调用页面已有的接法、测点及器材开关。
async function configurations(id) {
  const inst = window.__lb.live.active.inst,
    d = inst.debug;
  const actions = () => {
    const items = inst.pointer?.items?.() || [];
    const vector = (x, y, z) => inst.group.position.clone().set(x, y, z);
    const move = (item, to) => {
      const from = item.obj.position.clone();
      item.onStart?.(from);
      item.onDrag(to, from);
      item.onEnd?.(true);
    };
    const c = window.wireCircuit;
    const probePair = (part, a, b) => () => {
      for (const [name, terminal] of [
        ['红', a],
        ['黑', b],
      ]) {
        const item = items.find((it) => typeof it.hint === 'string' && it.hint.includes(name + '表笔'));
        move(item, c.terminalWorld(part + '.' + terminal));
      }
    };
    const click = (label) => {
      const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes(label));
      if (!b) throw new Error('找不到 ' + label);
      b.click();
    };
    if (id === 'seriesparallel') return ['series', 'parallel'].map((k) => () => d.demo(k));
    if (id === 'currentlaw' || id === 'voltagelaw')
      return ['series', 'parallel'].flatMap((mode) =>
        (id === 'currentlaw' ? ['A', 'B', 'C'] : [0, 1, 2]).map((pos) => () => d.set(mode, pos, 0)),
      );
    if (id === 'resistance') return [0, 1, 2, 3].map((k) => () => d.use(k));
    if (id === 'measurer' || id === 'dimmer') return [() => click('示范接法')];
    if (id === 'equivr') return [() => click('例题2（')];
    if (id === 'breath') return [() => click('气敏电阻 R₁ 两端')];
    if (id === 'joule') return [() => click('乙：5 Ω')];
    if (id === 'motor') return [() => d.setScene('coil'), () => click('装上换向器')];
    if (id === 'solenoid') return [() => d.flipBat()];
    if (id === 'relay') return [() => d.toggle(), () => d.setScene('relay')];
    if (id === 'fruitbattery')
      return [
        () => {
          for (const [a, b] of [
            ['E.+', 'R.a'],
            ['R.a', 'V.1.5'],
            ['R.b', 'V.-'],
          ])
            c.wire(a, b);
          c.solve();
        },
      ];
    if (id === 'fourconductors') {
      const sw = c.get('S');
      if (!sw.closed) {
        sw.toggle();
        c.solve();
      }
      return ['a', 'b', 'c', 'd'].map((part) => probePair(part, 'a', 'b'));
    }
    if (id === 'photoresistor') return ['P', 'R'].map((part) => probePair(part, 'b', 'a'));
    if (id === 'thermistor')
      return [
        probePair('N', 'b', 'a'),
        () => {
          const handle = items.find((it) => it.hint?.includes?.('移动下端感温头'));
          for (const [x, y] of [
            [0.08, 0.15],
            [0.16, 0.15],
            [0.16, 0.025],
          ])
            move(handle, vector(x, y, 0.055));
        },
      ];
    if (id === 'amperefactors')
      return [
        () => {
          move(items[0], vector(-0.06, 0.196, 0.012));
          move(items[1], vector(0.06, 0.196, 0.012));
        },
      ];
    if (id === 'amperedirection')
      return [
        () => {
          const plugs = items.filter((it) => it.hint === '拖下线头，接到另一电源端子');
          const [plus, minus] = plugs.map((it) => it.obj.position.clone());
          move(plugs[0], vector(0.12, 0.008, 0.16));
          move(plugs[1], plus);
          move(plugs[0], minus);
        },
      ];
    if (id === 'selfinductionon') return [() => items.find((it) => it.hint === '开合 S，观察同一对灯').onTap()];
    if (id === 'capacitorsharing')
      return [
        () => move(items[0], vector(-0.047, 0.024, -0.054)),
        () => move(items[0], vector(0.007, 0.024, -0.054)),
      ];
    if (id === 'ohm') return [() => d.set(0.35), () => d.record()];
    if (id === 'bulbpower') return [() => click('开关'), () => d.R.setPos(0.6)];
    if (d?.demo) return [() => d.demo()];
    throw new Error('缺少接线检查情景 ' + id);
  };
  if (['fruitbattery', 'thermistor', 'photoresistor', 'fourconductors'].includes(id)) {
    const url = performance
      .getEntriesByType('resource')
      .find((e) => new URL(e.name).pathname.endsWith('/kit/circuit.js')).name;
    const { Circuit } = await import(url);
    const update = Circuit.prototype.update;
    // 只在这一次测试帧中取到当前装置，兼容没有公开 debug.C 的 Rig。
    try {
      Circuit.prototype.update = function (dt) {
        window.wireCircuit = this;
        return update.call(this, dt);
      };
      inst.update(0);
    } finally {
      Circuit.prototype.update = update;
    }
  }
  window.wireCases = actions();
  return window.wireCases.length;
}

function snapshot() {
  const group = window.__lb.live.active.inst.group;
  group.updateWorldMatrix(true, true);
  const inv = group.matrixWorld.clone().invert(),
    wires = [];
  group.traverseVisible((mesh) => {
    const g = mesh.geometry,
      wire = mesh.userData.wire;
    if (g?.type !== 'TubeGeometry' || mesh.material.visible === false) return;
    if (
      !wire &&
      g.name !== 'bench-wire' &&
      !['circuit-lead', 'sharing-wire', 'red-probe-lead', 'black-probe-lead'].includes(mesh.name)
    )
      return;
    const { path, tubularSegments } = g.parameters;
    const points = Array.from({ length: tubularSegments + 1 }, (_, i) => path.getPointAt(i / tubularSegments)).map(
      (p) => p.applyMatrix4(mesh.matrixWorld).applyMatrix4(inv).toArray(),
    );
    wires.push({ name: wire ? wire.a + '—' + wire.b : (mesh.name || 'lead') + '#' + wires.length, points });
  });
  return wires;
}

function crosses(first, second) {
  const eps = 1e-8;
  const samePost = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < eps;
  const common = [first[0], first.at(-1)].filter((a) => [second[0], second.at(-1)].some((b) => samePost(a, b)));
  const junction = (x, z) => common.some((p) => Math.hypot(p[0] - x, p[2] - z) < eps);
  const det = (x, z, u, v) => x * v - z * u;
  const onSegment = (a, b, p) => {
    const x = b[0] - a[0],
      z = b[2] - a[2],
      len = x * x + z * z;
    const t = len ? Math.max(0, Math.min(1, ((p[0] - a[0]) * x + (p[2] - a[2]) * z) / len)) : 0;
    return Math.hypot(p[0] - a[0] - t * x, p[2] - a[2] - t * z) < eps;
  };
  for (let i = 1; i < first.length; i++)
    for (let j = 1; j < second.length; j++) {
      const a = first[i - 1],
        b = first[i],
        c = second[j - 1],
        d = second[j];
      if (
        [0, 2].some(
          (k) =>
            Math.max(a[k], b[k]) + eps < Math.min(c[k], d[k]) || Math.max(c[k], d[k]) + eps < Math.min(a[k], b[k]),
        )
      )
        continue;
      const x = b[0] - a[0],
        z = b[2] - a[2],
        u = d[0] - c[0],
        v = d[2] - c[2];
      const len = Math.hypot(x, z),
        other = Math.hypot(u, v);
      if (len < eps || other < eps) {
        const hit = len < eps ? a : c;
        if ((len < eps ? onSegment(c, d, a) : onSegment(a, b, c)) && !junction(hit[0], hit[2])) return true;
        continue;
      }
      const dx = c[0] - a[0],
        dz = c[2] - a[2],
        den = det(x, z, u, v);
      if (Math.abs(den) <= 1e-10 * len * other) {
        if (Math.abs(det(dx, dz, x, z)) > eps * len) continue;
        const start = (dx * x + dz * z) / (len * len),
          end = start + (x * u + z * v) / (len * len);
        const lo = Math.max(0, Math.min(start, end)),
          hi = Math.min(1, Math.max(start, end));
        if ((hi - lo) * len > eps || (lo <= hi + eps / len && !junction(a[0] + lo * x, a[2] + lo * z)))
          return true;
        continue;
      }
      const t = det(dx, dz, u, v) / den,
        s = det(dx, dz, x, z) / den;
      if (
        t >= -eps / len &&
        t <= 1 + eps / len &&
        s >= -eps / other &&
        s <= 1 + eps / other &&
        !junction(a[0] + t * x, a[2] + t * z)
      )
        return true;
    }
  return false;
}

const { chromium } = requireTool('playwright-core');
const browser = await chromium.launch({
  executablePath: chromium.executablePath(),
  args: ['--use-angle=metal', '--enable-gpu'],
});
const queue = jobs.filter((j) => !ids.length || ids.includes(j.id));
const folder = '/tmp/lbqa/wires';
if (args.includes('--shots')) fs.mkdirSync(folder, { recursive: true });
let failed = false;
async function check({ id, book }) {
  const p = await browser.newPage({ viewport: { width: 1528, height: 800 } });
  try {
    await p.addInitScript(() => {
      window.WebSocket = class {
        addEventListener() {}
        removeEventListener() {}
        send() {}
        close() {}
      };
    });
    p.on('pageerror', (e) => {
      failed = true;
      console.error(id, e.message);
    });
    await p.goto(
      'http://127.0.0.1:' +
        (process.env.LB_PORT || 5188) +
        '/?book=' +
        book.id +
        (book.draft ? '&draft' : '') +
        '#live=' +
        id,
    );
    await p.waitForFunction(
      (id) =>
        window.__lb?.live.active?.spot.lesson === id && window.__lb.live.active.inst && !window.__lb.live.opening,
      id,
    );
    await p.evaluate(() =>
      [...document.querySelectorAll('button')].find((b) => b.textContent.includes('不猜了'))?.click(),
    );
    await p.waitForTimeout(2200);
    let previous;
    const sample = async (label) => {
      const wires = await p.evaluate(snapshot),
        hits = [];
      const shape = JSON.stringify(wires, (k, v) => (typeof v === 'number' ? Math.round(v * 10000) : v));
      if (label.startsWith('step') && shape === previous) return;
      previous = shape;
      for (let i = 0; i < wires.length; i++)
        for (let j = 0; j < i; j++)
          if (crosses(wires[i].points, wires[j].points)) hits.push(wires[j].name + ' × ' + wires[i].name);
      console.log(id, label, wires.length + '根', hits.length + '对', hits.join('；'));
      if (args.includes('--shots')) await p.screenshot({ path: path.join(folder, id + '-' + label + '.png') });
      if (hits.length) failed = true;
    };
    await sample('initial');
    const n = await p.evaluate(() => window.__lb.live.active.inst.debug?.qa?.length || 0);
    if (n) {
      for (let i = 0; i < n; i++) {
        const wait = await p.evaluate((i) => {
          const q = window.__lb.live.active.inst.debug.qa[i];
          window.__lbTimeScale = q.scale || 4;
          q.run();
          return ((q.wait ?? 1) * 1000) / window.__lbTimeScale;
        }, i);
        await p.waitForTimeout(wait + 900);
        if (i + 1 < n) await sample('step' + (i + 1));
      }
      const pending = await p.evaluate(() => window.__lb.live.active.inst.debug?.bar?.current);
      if (pending) throw new Error('流程未完成 ' + pending);
    } else {
      const count = await p.evaluate(configurations, id);
      for (let i = 0; i < count; i++) {
        await p.evaluate((i) => window.wireCases[i](), i);
        await p.waitForTimeout(150);
        if (i < count - 1) await sample('case' + (i + 1));
      }
    }
    await sample('final');
  } finally {
    await p.close();
  }
}
try {
  await Promise.all(
    Array.from({ length: Math.min(par, queue.length) }, async () => {
      while (queue.length) {
        const job = queue.shift();
        try {
          await check(job);
        } catch (e) {
          failed = true;
          console.error(job.id, e.message);
        }
      }
    }),
  );
} finally {
  await browser.close();
}
process.exitCode = Number(failed);
