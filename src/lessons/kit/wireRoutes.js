// 桌面坐标只用于画线。先留出器材轮廓和手工布好的线，再为其余导线找路。
import * as THREE from 'three';

const pitch = 0.005;
const clearance = 0.007;
const directions = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [1, 1],
  [-1, 1],
  [1, -1],
  [-1, -1],
];
const exits = Array.from({ length: 16 }, (_, i) => [Math.cos((i * Math.PI) / 8), Math.sin((i * Math.PI) / 8)]);
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const inside = (p, f) => p.x >= f.x0 && p.x <= f.x1 && p.z >= f.z0 && p.z <= f.z1;

export function roundedWire(points) {
  // 长直段只在转弯处倒圆，避免长短段相邻时样条甩出路径。
  const knots = [points[0]];
  for (let i = 1; i < points.length - 1; i++) {
    const p = points[i],
      a = points[i - 1],
      b = points[i + 1];
    const radius = Math.min(0.012, p.distanceTo(a) * 0.3, p.distanceTo(b) * 0.3);
    if (radius < 1e-6) continue;
    knots.push(p.clone().lerp(a, radius / p.distanceTo(a)), p, p.clone().lerp(b, radius / p.distanceTo(b)));
  }
  knots.push(points.at(-1));
  // 分段贝塞尔曲线用同一份弧长参数驱动网格、拾取和电流点。
  const path = new THREE.CurvePath();
  let prev = knots[0];
  for (let i = 1; i < knots.length - 1; i += 3) {
    path.add(new THREE.LineCurve3(prev, knots[i]));
    path.add(new THREE.QuadraticBezierCurve3(knots[i], knots[i + 1], knots[i + 2]));
    prev = knots[i + 2];
  }
  path.add(new THREE.LineCurve3(prev, knots.at(-1)));
  return path;
}

export function wireRoutes(circuit, occupied = []) {
  const wires = circuit.wires.filter((w) => w.draw !== false);
  const result = new Map();
  if (!wires.length) return result;
  const boxes = new Map([...circuit.parts].map(([id, p]) => [id, circuit._footprint(p)]));
  const boxValues = [...boxes.values()].filter((f) => Number.isFinite(f.x0));
  const terminal = (id) => circuit.terminalWorld(id);
  const part = (id) => id.slice(0, id.indexOf('.'));
  const fixed = occupied.slice(),
    automatic = [];
  for (const w of wires) {
    if (!w.points && !w.via) {
      automatic.push(w);
      continue;
    }
    const a = terminal(w.a),
      b = terminal(w.b);
    const middle = w.points?.map((p) => new THREE.Vector3(...p)) || [
      a
        .clone()
        .lerp(b, 0.5)
        .add(new THREE.Vector3(...w.via)),
    ];
    const curve = w.rounded ? roundedWire([a, ...middle, b]) : new THREE.CatmullRomCurve3([a, ...middle, b]);
    result.set(w, curve);
    fixed.push(curve.getSpacedPoints(Math.ceil(curve.getLength() / (pitch / 2))));
  }
  if (!automatic.length) return result;
  const ends = automatic.flatMap((w) => [terminal(w.a), terminal(w.b)]);
  const x0 = Math.min(...boxValues.map((f) => f.x0), ...ends.map((p) => p.x)) - 0.038;
  const z0 = Math.min(...boxValues.map((f) => f.z0), ...ends.map((p) => p.z)) - 0.038;
  const nx =
    Math.ceil((Math.max(...boxValues.map((f) => f.x1), ...ends.map((p) => p.x)) + 0.038 - x0) / pitch) + 1;
  const nz =
    Math.ceil((Math.max(...boxValues.map((f) => f.z1), ...ends.map((p) => p.z)) + 0.038 - z0) / pitch) + 1;
  const index = (p) => Math.round((p.z - z0) / pitch) * nx + Math.round((p.x - x0) / pitch);
  const at = (i) => new THREE.Vector3(x0 + (i % nx) * pitch, 0.005, z0 + Math.floor(i / nx) * pitch);
  const board = new Uint8Array(nx * nz);
  for (let i = 0; i < board.length; i++) {
    const p = at(i);
    board[i] = boxValues.some((f) => inside(p, f)) ? 1 : 0;
  }

  function reserve(mask, points) {
    for (const p of points) {
      const cx = Math.round((p.x - x0) / pitch),
        cz = Math.round((p.z - z0) / pitch);
      for (let z = Math.max(0, cz - 2); z <= Math.min(nz - 1, cz + 2); z++)
        for (let x = Math.max(0, cx - 2); x <= Math.min(nx - 1, cx + 2); x++) {
          if (Math.hypot(x0 + x * pitch - p.x, z0 + z * pitch - p.z) < clearance) mask[z * nx + x] = 1;
        }
    }
  }
  const pointOn = (a, b, t) => a.clone().lerp(b, t);
  function clearLine(a, b, test) {
    const n = Math.ceil(dist(a, b) / (pitch * 0.45));
    for (let i = 0; i <= n; i++) if (!test(pointOn(a, b, n ? i / n : 0))) return false;
    return true;
  }

  function ports(id, other, mask, lines) {
    const start = terminal(id),
      name = part(id),
      body = boxes.get(name),
      obj = circuit.parts.get(name);
    const meter = !!obj.group.face;
    const front = new THREE.Vector3(0, 0, 1).applyQuaternion(obj.group.quaternion);
    const candidates = [];
    for (const [dx, dz] of exits) {
      if (meter && dx * front.x + dz * front.z < 0.5) continue;
      const dir = new THREE.Vector3(dx, 0, dz).normalize();
      let p = start.clone();
      do {
        p.addScaledVector(dir, pitch);
      } while (inside(p, body));
      p.addScaledVector(dir, clearance);
      const i = index(p),
        end = at(i);
      if (mask[i]) continue;
      if (!clearLine(start, end, (q) => !boxValues.some((f) => f !== body && inside(q, f)))) continue;
      // 同一柱上的导线可以在柱头分开，向外后仍各自占一条线道。
      if (
        lines.some((line) => {
          const shared = dist(start, line[0]) < 1e-6 || dist(start, line.at(-1)) < 1e-6;
          return !clearLine(
            start,
            end,
            (q) =>
              (shared && dist(start, q) < 0.007) || !line.some((v) => dist(q, v) < (shared ? 0.0045 : clearance)),
          );
        })
      )
        continue;
      candidates.push({ i, length: dist(start, end), aim: dist(other, end) });
    }
    candidates.sort((a, b) => a.length - b.length || a.aim - b.aim);
    return candidates.filter((c) => c.length <= candidates[0].length + 0.014);
  }

  function route(w, mask, lines) {
    const a = terminal(w.a),
      b = terminal(w.b);
    const starts = ports(w.a, b, mask, lines),
      goals = ports(w.b, a, mask, lines);
    if (!starts.length || !goals.length) return null;
    const target = new Set(goals.map((g) => g.i));
    const prev = new Int32Array(board.length).fill(-1),
      queue = new Int32Array(board.length);
    let read = 0,
      write = 0,
      finish = -1;
    for (const s of starts)
      if (prev[s.i] === -1) {
        prev[s.i] = s.i;
        queue[write++] = s.i;
      }
    while (read < write) {
      const i = queue[read++];
      if (target.has(i)) {
        finish = i;
        break;
      }
      const x = i % nx,
        z = Math.floor(i / nx);
      for (const [dx, dz] of directions) {
        const j = i + dx + dz * nx;
        if (x + dx < 0 || x + dx >= nx || z + dz < 0 || z + dz >= nz || prev[j] !== -1 || mask[j]) continue;
        if (dx && dz && (mask[i + dx] || mask[i + dz * nx])) continue;
        prev[j] = i;
        queue[write++] = j;
      }
    }
    if (finish < 0) return null;
    const steps = [at(finish)];
    for (let i = finish; prev[i] !== i; ) {
      i = prev[i];
      steps.push(at(i));
    }
    steps.reverse();
    const middle = [steps[0]];
    for (let i = 0; i < steps.length - 1; ) {
      let j = steps.length - 1;
      while (j > i + 1 && !clearLine(steps[i], steps[j], (q) => !mask[index(q)])) j--;
      middle.push(steps[j]);
      i = j;
    }
    middle[0].y = a.y + 0.003;
    middle.at(-1).y = b.y + 0.003;
    // 离开接线柱才下垂到桌面，保留低而柔和的弧度。
    const path = [a];
    for (let i = 0; i < middle.length; i++) {
      const p = middle[i],
        q = middle[i + 1];
      path.push(p);
      if (q && dist(p, q) > 0.035) {
        const sag = pointOn(p, q, 0.5);
        sag.y = 0.005 + (w.lift || 0);
        path.push(sag);
      }
    }
    return roundedWire([...path, b]);
  }

  const base = board.slice();
  for (const line of fixed) reserve(base, line);
  let best = null,
    order = automatic.slice();
  // 一根线可能把另一对接线柱隔开。优先重铺刚才被堵住的线。
  for (let pass = 0; pass < Math.min(automatic.length * 3, 24); pass++) {
    const mask = base.slice(),
      lines = fixed.slice(),
      planned = new Map(),
      missing = [];
    for (const w of order) {
      const curve = route(w, mask, lines);
      if (!curve) {
        missing.push(w);
        continue;
      }
      planned.set(w, curve);
      const line = curve.getSpacedPoints(Math.ceil(curve.getLength() / (pitch / 2)));
      lines.push(line);
      reserve(mask, line);
    }
    if (!best || planned.size > best.size) best = planned;
    if (!missing.length) break;
    const rest = order.filter((w) => planned.has(w));
    if (pass % 2) rest.push(...rest.splice(0, Math.ceil(rest.length / 2)));
    else rest.reverse();
    order = [...missing, ...rest];
  }
  for (const w of automatic) {
    // 自由接线也允许接出非平面电路；仍绕开器材，并保留电气连接。
    const curve = best.get(w) || route(w, board, []) || roundedWire([terminal(w.a), terminal(w.b)]);
    result.set(w, curve);
  }
  return result;
}
