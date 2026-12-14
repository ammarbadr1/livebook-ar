import * as THREE from 'three';
import { flatFace } from './kit/criticalAngle.js';
import { protractorTexture } from './kit/protractor.js';
import { laserPen } from './kit/optics.js';
import { draggable, clamp, deg } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, table, buttons } from './kit/ui.js';
import { paint } from '../live/ink.js';

const R = 0.17,
  BRICK = 0.069,
  FACE = 0.01,
  TOP = 0.022,
  PEN = 0.176;
const bearing = (p) => Math.atan2(-p.x, -p.z) / deg;

export default {
  id: 'totalreflection',
  fig: '',
  title: 'رصد ظاهرة الانعكاس الكلي',
  stampText: 'رصد',
  predict: {
    q: 'ينتقل الضوء من الزجاج نحو الهواء، فإذا زدنا زاوية الورود تدريجياً، ماذا يحدث لأثر الضوء في جهة الهواء؟',
    options: ['ينحرف دائماً لكنه يبقى مرئياً', 'يقترب تدريجياً من السطح، ثم يختفي', 'يعود إلى اتجاه الناظم'],
    answer: 1,
  },
  conclusion: {
    page: 95, rect: [64.29, 56.12, 379.36, 224.23],
    quote: 'عندما ينتقل الضوء من وسط أكثر كثافة ضوئية إلى وسط أقل كثافة ضوئية، يحدث الانكسار والانعكاس معاً. وإذا زادت زاوية الورود تدريجياً، يبتعد الشعاع المنكسر عن الناظم أكثر فأكثر ويضعف، ويشتد الشعاع المنعكس. وعندما تبلغ زاوية الورود قيمة تجعل زاوية الانكسار \u206690°\u2069، يختفي الشعاع المنكسر كلياً، ولا يبقى إلا الشعاع المنعكس، وتُسمّى هذه الظاهرة الانعكاس الكلي، وتُسمّى زاوية الورود عندئذ الزاوية الحدّية. فعندما ينتقل الضوء من وسط أكثر كثافة ضوئية إلى وسط أقل كثافة ضوئية، وكانت زاوية الورود مساوية للزاوية الحدّية أو أكبر منها، تحدث ظاهرة الانعكاس الكلي.',
    why: 'تُقاس زاوية الورود من ناظم السطح المستوي. وعندما تقترب زاوية الانكسار من \u206690°\u2069، تقترب استطاعة الضوء العابر للسطح من الصفر. نأخذ قرينة انكسار الزجاج \u20661.50\u2069 والهواء \u20661.00\u2069، ومن \u2066sin C = 1/1.50\u2069 نجد أن C نحو \u206641.8°\u2069.',
    src: 'البصريات · الانعكاس الكلي',
  },
  create(ctx) {
    const group = new THREE.Group();
    const disk = new THREE.Mesh(new THREE.CylinderGeometry(R, R, FACE, 96), paint(0xdbc9a7));
    disk.position.y = FACE / 2;
    group.add(disk);
    const texture = protractorTexture();
    const scale = new THREE.Mesh(
      new THREE.PlaneGeometry(2 * R, 2 * R),
      new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }),
    );
    scale.rotation.x = -Math.PI / 2;
    scale.position.y = FACE + 0.0002;
    group.add(scale);
    const glassShape = new THREE.Shape();
    glassShape.absarc(0, 0, BRICK, 0, Math.PI, false);
    glassShape.closePath();
    const glass = new THREE.Mesh(
      new THREE.ExtrudeGeometry(glassShape, { depth: 0.022, bevelEnabled: false, curveSegments: 70 }),
      new THREE.MeshPhongMaterial({ color: 0x99c7d2, transparent: true, opacity: 0.37, depthWrite: false }),
    );
    glass.rotation.x = -Math.PI / 2;
    glass.position.y = FACE + 0.0004;
    group.add(glass);
    const outline = new THREE.LineSegments(
      new THREE.EdgesGeometry(glass.geometry, 15),
      new THREE.LineBasicMaterial({ color: 0x637c82 }),
    );
    glass.add(outline);
    function line(points, color, dashed = false) {
      const mat = dashed
        ? new THREE.LineDashedMaterial({ color, dashSize: 0.004, gapSize: 0.003 })
        : new THREE.LineBasicMaterial({ color });
      const mesh = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(points.map(([x, z]) => new THREE.Vector3(x, FACE + 0.0005, z))),
        mat,
      );
      mesh.computeLineDistances();
      group.add(mesh);
    }
    line(
      [
        [0, -R * 0.92],
        [0, R * 0.92],
      ],
      0x70787b,
      true,
    );
    line(
      [
        [-R * 0.92, 0],
        [R * 0.92, 0],
      ],
      0x8c8980,
    );
    const pen = laserPen();
    group.add(pen);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.028, TOP - 0.006, 0.018), paint(0x888783));
    foot.position.set(-0.045, -(TOP + 0.006) / 2, 0);
    pen.add(foot);
    // 光迹来自盘面散射；仅描教材关注的一次平面反射和折射。
    function ray() {
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.00095, 0.00095, 1, 10),
        new THREE.MeshBasicMaterial({ color: 0xeb3426, transparent: true, depthWrite: false }),
      );
      mesh.renderOrder = 3;
      group.add(mesh);
      return mesh;
    }
    const incoming = ray(),
      reflected = ray(),
      transmitted = ray(),
      emerging = ray();
    function trace(mesh, x1, z1, x2, z2, power) {
      mesh.visible = power > 0;
      if (!mesh.visible) return;
      const dx = x2 - x1,
        dz = z2 - z1,
        l = Math.hypot(dx, dz);
      mesh.position.set((x1 + x2) / 2, TOP, (z1 + z2) / 2);
      mesh.scale.y = l;
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx / l, 0, dz / l));
      mesh.material.opacity = Math.sqrt(power);
    }
    let angle = 20,
      low = null,
      high = null,
      near = false,
      identifying = false,
      start,
      held,
      point,
      rows,
      ui;
    const records = new Set();
    const target = () => (!near && !identifying && records.has(angle) ? pen : null);
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        {
          id: 'split',
          title: 'ارصد الحزمتين',
          todo: 'اقرأ تدريج القرص على امتداد الشعاع الوارد، وسجّل أثري الضوء في جهتي الزجاج والهواء.',
          target,
        },
        {
          id: 'total',
          title: 'جِد الانعكاس الكلي',
          todo: 'اسحب القلم الضوئي على امتداد حافة القرص، وزد زاوية الورود، حتى تجد الزاوية التي لا يبقى عندها إلا الشعاع المنعكس.',
          target,
        },
        {
          id: 'bound',
          title: 'حصر الزاوية الحدّية',
          todo: 'حرّك القلم الضوئي ذهاباً وإياباً بدقة، وسجّل التدريجتين المتجاورتين على جانبي الزاوية الحدّية.',
          target,
        },
      ],
    });
    function draw() {
      const a = angle * deg,
        s = Math.sin(a),
        c = Math.cos(a),
        opt = flatFace(angle);
      pen.position.set(-PEN * s, TOP, -PEN * c);
      pen.rotation.y = a - Math.PI / 2;
      trace(incoming, -PEN * s, -PEN * c, 0, 0, 1);
      trace(reflected, 0, 0, BRICK * s, -BRICK * c, opt.reflectance);
      trace(emerging, BRICK * s, -BRICK * c, R * 0.94 * s, -R * 0.94 * c, opt.reflectance * 0.96);
      const r = opt.refracted ?? 0;
      trace(transmitted, 0, 0, R * 0.94 * Math.sin(r), R * 0.94 * Math.cos(r), opt.transmittance);
    }
    function guide() {
      if (bar.finished)
        return bar.say('عند ⁦' + low + '°⁩ يوجد شعاع منكسر، وعند ⁦' + high + '°⁩ يحدث انعكاس كلي. فالزاوية الحدّية بين هذين القياسين.');
      if (near) return bar.say('تتبّع الحزمة الصادرة عن القلم الضوئي، وانقر على خط تدريج حافة القرص الذي تمر به. وابدأ العدّ من \u20660°\u2069 على الناظم.');
      if (identifying)
        return bar.say('زاوية الورود ⁦' + angle + '°⁩. إذا كان في جهة الهواء شعاع منكسر، فانقر على جزئه القريب من حافة القرص؛ وإذا لم يبقَ إلا الشعاع المنعكس، فانقر على جزئه القريب من حافة القرص.');
      if (low !== null && high !== null && (angle <= low || angle >= high))
        return bar.say('حُصرت بين ⁦' + low + '°⁩ و⁦' + high + '°⁩. انقل القلم الضوئي إلى ما بينهما، وانقر على القرص المدرّج لتقرأ، حتى يصبح الفرق \u20661°\u2069 فقط.');
      if (records.has(angle))
        return bar.say(
          low === null
            ? 'أدِر القلم الضوئي على امتداد حافة القرص نحو الناظم، لتستعيد الشعاع المنكسر في جهة الهواء.'
            : 'اسحب القلم الضوئي على امتداد حافة القرص، ليبتعد الشعاع الوارد عن الناظم تدريجياً، وارصد جهة الهواء.',
        );
      return bar.say('انظر إلى أثري الضوء على جانبي السطح المستوي. انقر على القرص المدرّج لتقترب، وسجّل زاوية الورود الآن.');
    }
    function leave() {
      near = false;
      ctx.back();
      bar.near(false);
      guide();
    }
    function inspect() {
      near = true;
      bar.near(true);
      const a = angle * deg;
      ctx.look(
        [-R * 0.9 * Math.sin(a), FACE, -R * 0.9 * Math.cos(a)],
        [0, 1, 0.035],
        ctx.camera.aspect < 1 ? 0.115 : 0.18,
        leave,
      );
      guide();
    }
    function read(p) {
      if (!near) {
        if (identifying) identify(p);
        else inspect();
        return;
      }
      const value = Math.round(bearing(p));
      if (value !== angle || Math.abs(Math.hypot(p.x, p.z) - R * 0.91) > 0.013)
        return bar.say('صوّب نحو خط تدريج حافة القرص الذي يعبره الشعاع الوارد. اقرأ في جهة القلم الضوئي، مقيساً من الناظم.');
      identifying = !records.has(value);
      leave();
    }
    function identify(p) {
      const value = angle,
        optical = flatFace(value);
      const split = optical.refracted !== null;
      const direction = split ? optical.refracted : Math.PI - angle * deg;
      const along = p.x * Math.sin(direction) + p.z * Math.cos(direction);
      const across = p.x * Math.cos(direction) - p.z * Math.sin(direction);
      if (along < R * 0.56 || along > R * 1.05 || Math.abs(across) > 0.017)
        return bar.say('انظر من المركز نحو الجهتين: إذا كان في جهة الهواء ضوء فانقر على امتداد الشعاع المنكسر نحو حافة القرص؛ وإذا لم يكن هناك ضوء فانقر على امتداد الشعاع المنعكس نحو حافة القرص.');
      identifying = false;
      records.add(value);
      rows.add([value + '°', split ? 'يوجد شعاع منكسر' : 'لا يوجد شعاع منكسر', 'يوجد شعاع منعكس']);
      if (split) {
        low = low === null ? value : Math.max(low, value);
        bar.done('split');
      } else {
        high = high === null ? value : Math.min(high, value);
        bar.done('total');
      }
      if (low !== null && high !== null && high - low <= 1) bar.done('bound');
      guide();
    }
    const pointer = draggable(
      group,
      [
        {
          obj: pen,
          plane: 'xz',
          offset: TOP,
          hint: 'أدِر القلم الضوئي على امتداد حافة القرص، لتغيّر زاوية الورود',
          onStart(p) {
            start = p ? bearing(p) : angle;
            held = angle;
          },
          onDrag(p) {
            identifying = false;
            angle = clamp(held + bearing(p) - start, 0, 80);
            draw();
          },
          onEnd() {
            angle = Math.round(angle);
            draw();
            if (near) inspect();
            else guide();
          },
        },
        {
          obj: scale,
          plane: 'xz',
          offset: FACE,
          hint: 'اقترب من القرص، واقرأ خط التدريج الذي يعبره الشعاع الوارد',
          onStart(p) {
            point = p?.clone();
          },
          onTap() {
            if (point) read(point);
          },
        },
      ],
      { highlight: true },
    );
    function reset() {
      if (near) leave();
      identifying = false;
      angle = 20;
      low = high = null;
      records.clear();
      rows?.clear();
      bar.undo('split', 'total', 'bound');
      draw();
      guide();
    }
    draw();
    return {
      group,
      size: { w: 0.55, d: 0.55, h: 0.045 },
      view: { elev: 59, azim: 0, margin: 1.06, lookY: 0.3 },
      toggles: ['steps'],
      pointer: {
        ...pointer,
        down(ray, e) {
          if (document.body.classList.contains('predicting')) ui?.go(1);
          return pointer.down(ray, e);
        },
      },
      mount(panel) {
        ui = panel;
        bar.attach(panel);
        rows = table(['زاوية الورود', 'جهة الهواء', 'جهة الزجاج']);
        panel.data.append(rows.el);
        panel.notes.append(
          note(
            'يدخل الضوء نصف الأسطوانة الزجاجية على امتداد نصف القطر، فيمر اتجاه الورود دائماً بالمركز؛ وتُقاس الزوايا من ناظم السطح المستوي. وآثار الضوء المتبعثر على القرص تُستعمل لرصد الاتجاه والشدة النسبية، ونهمل الانعكاس الضعيف عن السطح المنحني. وعند الإفلات يتجه القلم الضوئي نحو أقرب خط تدريج بالدرجات الصحيحة.',
          ),
          buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el,
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
      },
      dispose() {
        pointer.dispose();
        bar.dispose();
        texture.dispose();
      },
    };
  },
};
