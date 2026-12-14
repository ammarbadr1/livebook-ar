import * as THREE from 'three';
import { paint } from '../../live/ink.js';
import { wireRoutes, roundedWire } from './wireRoutes.js';
import { clamp } from './interact.js';

export function meterProbeHandle(color, rotation) {
  const handle = new THREE.Group(),
    grip = new THREE.Group();
  handle.add(grip);
  grip.rotation.x = 0.98;
  grip.rotation.z = rotation;
  function piece(r, h, y, c) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 20), paint(c));
    m.position.y = y;
    grip.add(m);
  }
  piece(0.0008, 0.012, 0.006, 0xc7c9bc);
  piece(0.0038, 0.025, 0.0245, color);
  piece(0.0048, 0.003, 0.013, color);
  const pick = new THREE.Mesh(
    new THREE.CylinderGeometry(0.006, 0.006, 0.031, 12),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  pick.userData.pick = true;
  pick.position.y = 0.022;
  grip.add(pick);
  return { handle, grip };
}

// 表笔的原点就在金属尖端。接触才接入求解器，拖动中保持开路。
export function meterProbes(
  circuit,
  targets,
  {
    changed,
    allow,
    mayLift,
    dock = null,
    obstacles = [],
    bearing,  // 落笔时握柄绕竖轴的方向（弧度）
    guides,   // 特定测点的软线转折点，使用电路局部坐标
    bounds = { x: [-0.23, 0.24], z: [-0.17, 0.16] },
    homes = { red: [-0.025, 0.001, 0.078], black: [-0.052, 0.001, 0.078] },
  },
) {
  const probes = {},
    group = circuit.group;
  let shorted = false, returning = null;
  for (const [name, color] of [
    ['red', 0xb74738],
    ['black', 0x333d41],
  ]) {
    const { handle, grip } = meterProbeHandle(color, name === 'red' ? -0.35 : 0.35);
    group.add(handle);
    const lead = new THREE.Mesh(new THREE.BufferGeometry(), paint(color));
    lead.name = name + '-probe-lead';
    group.add(lead);
    lead.raycast = () => {};
    const home = new THREE.Vector3(...homes[name]);
    probes[name] = { handle, grip, lead, home, target: null };
  }
  function cableEnds(name, lifted = false) {
    const { handle, grip } = probes[name];
    if (bearing && !lifted) handle.rotation.y = bearing(name, probes[name].target);
    // 落笔后笔尾靠在桌面。接较高的柱时，从接点向下斜放。
    grip.rotation.x = lifted
      ? 1.1
      : Math.acos(clamp((0.013 - handle.position.y) / (0.037 * Math.cos(grip.rotation.z)), -1, 1));
    const socket = circuit.terminalWorld('M.' + name),
      end = group.worldToLocal(grip.localToWorld(new THREE.Vector3(0, 0.037, 0)));
    const digital = circuit.get('M').kind === 'voltmeter';
    if (digital) socket.y += 0.0045;
    const dx = digital ? (name === 'red' ? -0.022 : 0.022) : (name === 'red' ? 0.008 : -0.016);
    const bend = socket.clone().add(new THREE.Vector3(dx, 0, 0.034));
    const direction = end.clone().sub(handle.position);
    direction.y = 0;
    direction.normalize();
    const body = circuit.parts.get('M');
    const foot = circuit._footprint(body);
    if (shorted && name === 'red' && !digital) bend.set(foot.x1 + 0.014, socket.y, socket.z - 0.007);
    else bend.z = Math.max(bend.z, foot.z1 + 0.01);
    const tail = end.clone().addScaledVector(direction, 0.014);
    return { socket, bend, tail, end };
  }
  function cable(name, lifted = false) {
    if (lifted) {
      const { socket, bend, tail, end } = cableEnds(name, true);
      draw(probes[name], roundedWire([socket, bend, tail, end]));
    } else layCables();
  }
  function draw(probe, curve) {
    probe.lead.geometry.dispose();
    probe.lead.geometry = new THREE.TubeGeometry(curve, Math.max(40, Math.ceil(curve.getLength()/0.003)), 0.0013, 7, false);
  }
  function layCables() {
    // 先从笔尾顺着握柄退出一小段，再把两根软线一起铺到桌上。
    const parts = new Map(circuit.parts), endpoints = new Map(), wires = [], occupied = [];
    if (circuit._dirty) circuit._buildWires();
    obstacles.forEach((group,i) => parts.set('obstacle'+i,{group}));
    const reserve = curve => occupied.push(curve.getSpacedPoints(Math.ceil(curve.getLength()/0.0025)));
    for (const lead of circuit.curves || []) reserve(lead.curve);
    group.traverseVisible(mesh => {
      if (mesh.name === 'circuit-lead' && mesh.geometry?.parameters?.path) reserve(mesh.geometry.parameters.path);
    });
    for (const [name, probe] of Object.entries(probes)) {
      probe.ends = cableEnds(name);
      const {socket, bend, tail, end} = probe.ends;
      for (const [suffix, point] of [['socket',bend],['tail',tail]]) {
        const id = name + suffix;
        parts.set(id,{group:probe.handle, foot:{x0:point.x-0.001,x1:point.x+0.001,z0:point.z-0.001,z1:point.z+0.001}});
        endpoints.set(id+'.tip',point);
      }
      reserve(new THREE.LineCurve3(probe.handle.position, end));
      reserve(new THREE.LineCurve3(end, tail));
      reserve(new THREE.LineCurve3(socket,bend));
      const points = guides?.(name, probe.target, shorted);
      wires.push({a:name+'socket.tip',b:name+'tail.tip',probe,points,rounded:true});
    }
    const routes = wireRoutes({parts,wires,terminalWorld:id=>endpoints.get(id).clone(),_footprint:p=>p.foot||circuit._footprint(p)}, occupied);
    for (const [wire, middle] of routes) {
      const {socket,bend,tail,end}=wire.probe.ends;
      const path=new THREE.CurvePath();
      path.add(new THREE.LineCurve3(socket,bend));
      path.add(middle);
      path.add(new THREE.LineCurve3(tail,end));
      draw(wire.probe,path);
    }
  }
  function disconnect(name) {
    const p = probes[name];
    if (p.target) circuit.removeWire('M.' + name, p.target);
    if (shorted) circuit.removeWire('M.red', 'M.black');
    shorted = false;
    p.target = null;
    circuit.solve();
  }
  function reset() {
    returning = null;
    for (const name of Object.keys(probes)) {
      disconnect(name);
      probes[name].handle.position.copy(probes[name].home);
    }
    layCables();
  }
  const drags = Object.keys(probes).map((name) => {
    const p = probes[name],
      other = probes[name === 'red' ? 'black' : 'red'];
    let origin, originalTarget, wasShort, moved;
    return {
      obj: p.handle,
      plane: 'xz',
      offset: 0.008,
      keepOffset: true,
      hint: 'اسحب المسبار ' + (name === 'red' ? 'الأحمر' : 'الأسود') + '، لتلامس رأسه المعدني المربط',
      onStart() {
        origin = p.handle.position.clone();
        originalTarget = p.target;
        wasShort = shorted;
        moved = false;
      },
      onDrag(point) {
        if (dock && !moved && Math.hypot(point.x - origin.x, point.z - origin.z) < 0.0005) return;
        if (!moved) {
          const reason = mayLift(name);
          if (reason) {
            changed(reason);
            return;
          }
          disconnect(name);
          moved = true;
        }
        p.handle.position.set(clamp(point.x, ...bounds.x), 0.025, clamp(point.z, ...bounds.z));
        cable(name, true);
      },
      onEnd() {
        if (!moved) return;
        const pos = p.handle.position;
        const distance = (v) => Math.hypot(pos.x - v.x, pos.z - v.z);
        const nearest = targets
          .map((id) => [id, circuit.terminalWorld(id)])
          .sort((a, b) => distance(a[1]) - distance(b[1]))[0];
        let target = distance(nearest[1]) < 0.014 ? nearest[0] : null;
        let contact = !target && !other.target && distance(other.handle.position) < 0.013;
        let reason = allow(name, target, contact);
        if (dock) {
          if (!reason && !target && !contact && distance(p.home) > dock.radius) reason = dock.miss;
          if (reason) {
            const from = pos.clone();
            returning = { elapsed: 0, move(t) {
              pos.lerpVectors(from, origin, t);
              cable(name, t < 1);
              if (t === 1) {
                connect(originalTarget, wasShort);
                changed(reason);
              }
            } };
            changed(reason);
            return;
          }
          if (!target && !contact) pos.copy(p.home);
        }
        if (reason) {
          target = originalTarget;
          contact = wasShort;
          pos.copy(origin);
        }
        connect(target, contact);
        changed(reason);
      },
    };
    function connect(target, contact) {
      const pos = p.handle.position;
      if (target) {
        p.target = target;
        pos.copy(circuit.terminalWorld(target));
        circuit.wire('M.' + name, target, { draw: false });
      } else if (contact) {
        pos.copy(other.handle.position);
        shorted = true;
        circuit.wire('M.red', 'M.black', { draw: false });
      } else pos.y = 0.001;
      cable(name);
      circuit.solve();
    }
  });
  reset();
  return {
    probes,
    drags,
    get returning() { return !!returning; },
    update(dt) {
      if (!returning) return;
      returning.elapsed += dt;
      const t = Math.min(1, returning.elapsed / 0.4);
      returning.move(t * (2 - t));
      if (t === 1) returning = null;
    },
    follow(id) {
      for (const [name, p] of Object.entries(probes))
        if (p.target === id) {
          p.handle.position.copy(circuit.terminalWorld(id));
          cable(name);
        }
    },
    get shorted() {
      return shorted;
    },
    reset,
    dispose() {
      for (const p of Object.values(probes)) p.lead.geometry.dispose();
    },
  };
}
