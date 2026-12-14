import * as THREE from 'three';
import { tangentPath, tangentTrial, TANGENT_START } from './kit/tangentTrack.js';
import { tangentTrackRig, PAPER_Y, BALL_R, BALL_HOME, INK_HOME, SEGMENT_RACK } from './kit/tangentTrackRig.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, buttons } from './kit/ui.js';

export default {
  id: 'tangenttrack',
  fig: '',
  title: 'رصد جهة خروج الكرة الفولاذية من المنعطف',
  stampText: 'رصد',
  predict: {
    q: 'إذا نزعنا الجزء الأخير من السكة، لتغادر الكرة السكة مبكراً من B، فما جهة الخط المستقيم الذي تتركه على الورق؟',
    options: ['على امتداد مماس المنعطف في B', 'تبقى بجهة المخرج الأصلي A', 'تتابع الانعطاف على المنعطف الأصلي'],
    answer: 0,
  },
  conclusion: {
    page: 7, rect: [63.74, 420.28, 378.66, 462.39],
    quote: 'من التحليل السابق نستنتج أن: جهة سرعة النقطة المادية في نقطة ما هي جهة مماس المسار المنحني في هذه النقطة.',
    why: 'الكرة الفولاذية نفسها تغادر السكة أولاً من A، ثم من B. وبعد زوال قيد السكة، يتابع الأثر المستقيم على الورق جهة المخرج. فإذا تغيّر المخرج تغيّرت جهة المغادرة. ومقاومة الورق تبطئ الكرة، لكنها لا تجعلها تتابع الانعطاف على المنعطف الأصلي.',
    src: 'القوى · الحركة الدائرية',
  },
  create(ctx) {
    const rig = tangentTrackRig(),
      { group, ball } = rig,
      piece = rig.segments[2];
    let ui,
      coated = false,
      armed = false,
      removed = false,
      run = null,
      age = 0,
      line = null,
      near = false;
    let pushing = false,
      held = false,
      samples = [],
      pushed = 0,
      inkTraceEnd = 0,
      lastDistance = 0,
      dragHome;
    const observed = new Set();
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'ink', title: 'بلّل بالحبر', todo: 'اسحب الكرة الفولاذية إلى الحبر الأحمر، ثم انقلها إلى المدخل C.', target: () => ball },
        { id: 'full', title: 'اترك أثراً من A', todo: 'ادفع الكرة على امتداد المدخل نحو اليسار وأفلتها، وارصد الأثر خارج A.', target: () => ball },
        { id: 'remove', title: 'انزع الجزء الأخير', todo: 'اسحب مقبض الجزء الأخير إلى خلف الورقة، لتصبح B هي المخرج الجديد.', target: () => piece.grip },
        { id: 'short', title: 'اترك أثراً من B', todo: 'أعِد الكرة نفسها إلى C، وادفعها مرة أخرى، وقارن الأثرين.', target: () => ball },
      ],
    });
    function guide() {
      if (run) return bar.say('شاهد الكرة الفولاذية تتدحرج على المنعطف، ثم انظر إلى أثرها الأحمر بعد مغادرة السكة.');
      if (bar.finished) return bar.say('تركت الكرة خارج A وB خطين مستقيمين بجهتين مختلفتين، كل منهما يتابع مماس مخرجه. انقر على الورقة لتقترب.');
      if (!coated) return bar.say('أمسك الكرة الفولاذية في مقدمة الورقة يميناً، واسحبها إلى الحبر الأحمر في الخلف يميناً لتتلوّن.');
      if (observed.has(3) && !removed) return bar.say('بقي الأثر الأول على الورقة. أمسك المقبض الداكن على الجهة الخارجية للجزء الأخير، واسحبه إلى المكان الفارغ خلف الورقة.');
      if (!armed) return bar.say('اسحب الكرة الملوّنة إلى المدخل المعلَّم C، وأفلتها هناك؛ الأثر الأصلي على الورقة سيبقى.');
      return bar.say('ادفع الكرة على امتداد مدخل المنعطف نحو اليسار مسافة قصيرة، وأفلتها أثناء الدفع. إذا دفعت ببطء شديد تتوقف داخل المنعطف.');
    }
    function leave() {
      near = false;
      ctx.back();
      bar.near(false);
      guide();
    }
    function inspect() {
      if (run || held) return;
      near = true;
      bar.near(true);
      ctx.look([-0.015, PAPER_Y, -0.015], [0, 1, 0.2], 0.65, leave);
      guide();
    }
    function position(p) {
      ball.position.set(p.x, PAPER_Y + BALL_R, p.z);
    }
    function reset() {
      if (near) leave();
      run = null;
      coated = armed = removed = held = pushing = false;
      rig.ink.visible = false;
      ball.position.set(...BALL_HOME);
      ball.quaternion.identity();
      piece.root.position.copy(piece.home);
      observed.clear();
      rig.clearTraces();
      line = null;
      bar.undo('ink', 'full', 'remove', 'short');
      guide();
    }
    function nearestEntry(p) {
      let best = 0,
        error = Infinity;
      for (let i = 0; i <= 120; i++) {
        const s = i * 0.0005,
          q = tangentPath().at(s),
          d = Math.hypot(p.x - q.x, p.z - q.z);
        if (d < error) {
          error = d;
          best = s;
        }
      }
      return best;
    }
    const pointer = draggable(
      group,
      [
        {
          obj: ball,
          plane: 'xz',
          offset: PAPER_Y + BALL_R,
          keepOffset: true,
          enabled: () => !run,
          hint: () => (armed ? 'ادفع الكرة على امتداد مدخل المنعطف ثم أفلتها' : 'التقط الكرة نفسها'),
          onStart() {
            held = true;
            pushing = armed;
            pushed = 0;
            inkTraceEnd = 0;
            samples = [{ s: 0, t: performance.now() }];
            if (pushing) {
              line = coated ? rig.makeTrace() : null;
            }
          },
          onDrag(p) {
            if (pushing) {
              // A perpendicular lift takes the ball out of the guide, permitting error recovery.
              const s = nearestEntry(p),
                q = tangentPath().at(s);
              if (Math.hypot(p.x - q.x, p.z - q.z) > 0.045) {
                pushing = false;
                armed = false;
              } else {
                pushed = s;
                inkTraceEnd = Math.max(inkTraceEnd, s);
                position(q);
                samples.push({ s, t: performance.now() });
                samples = samples.filter((v) => performance.now() - v.t < 140);
                if (line)
                  rig.drawTrace(
                    line,
                    Array.from({ length: Math.ceil(inkTraceEnd / 0.001) + 1 }, (_, i) => ({
                      ...tangentPath().at(Math.min(i * 0.001, inkTraceEnd)),
                      distance: Math.min(i * 0.001, inkTraceEnd),
                    })),
                  );
                return;
              }
            }
            ball.position.set(clamp(p.x, -0.28, 0.28), PAPER_Y + BALL_R + 0.025, clamp(p.z, -0.22, 0.22));
            if (Math.hypot(p.x - INK_HOME[0], p.z - INK_HOME[2]) < 0.024) {
              coated = true;
              rig.ink.visible = true;
              ball.position.y = INK_HOME[1] + BALL_R + 0.0015;
              bar.done('ink');
            }
          },
          onEnd(moved) {
            held = false;
            if (pushing) {
              pushing = false;
              armed = false;
              const now = performance.now(),
                first = samples[0],
                last = samples.at(-1);
              const speed =
                last && first && now - last.t < 150
                  ? clamp((last.s - first.s) / Math.max(0.015, (last.t - first.t) / 1000), 0, 0.17)
                  : 0;
              if (!moved || speed < 0.01) {
                position(tangentPath().at(pushed));
                return bar.say('توقفت الكرة هنا. انقلها إلى المدخل C، ثم ادفعها نحو اليسار وأفلتها.');
              }
              run = tangentTrial({ count: removed ? 2 : 3, speed, startDistance: pushed, resistance: 0.03 });
              age = 0;
              lastDistance = pushed;
              guide();
              return;
            }
            const atC = Math.hypot(ball.position.x - TANGENT_START.x, ball.position.z - TANGENT_START.z) < 0.025;
            armed = atC;
            if (atC) position(TANGENT_START);
            else
              ball.position.y =
                Math.hypot(ball.position.x - INK_HOME[0], ball.position.z - INK_HOME[2]) < 0.024
                  ? INK_HOME[1] + BALL_R + 0.0015
                  : PAPER_Y + BALL_R;
            guide();
          },
        },
        {
          obj: piece.grip,
          anchor: piece.root,
          keepOffset: true,
          plane: 'xz',
          offset: PAPER_Y + 0.024,
          enabled: () => !run,
          hint: () => (removed ? 'بعد إعادة تركيب الجزء الأخير عند B' : 'أمسك المقبض، وانزع الجزء الأخير'),
          onStart() {
            dragHome = piece.root.position.clone();
          },
          onDrag(p) {
            piece.root.position.set(clamp(p.x, -0.2, 0.23), 0.035, clamp(p.z, -0.19, 0.16));
          },
          onEnd(moved) {
            const p = piece.root.position;
            if (!moved) {
              piece.root.position.copy(dragHome);
              return guide();
            }
            if (Math.hypot(p.x - SEGMENT_RACK[0], p.z - SEGMENT_RACK[2]) < 0.07) {
              removed = true;
              piece.root.position.set(...SEGMENT_RACK);
              if (observed.has(3)) bar.done('remove');
            } else if (Math.hypot(p.x - piece.home.x, p.z - piece.home.z) < 0.05) {
              removed = false;
              piece.root.position.copy(piece.home);
            } else {
              piece.root.position.copy(dragHome);
              return bar.say('ضع الجزء الأخير في المكان الفارغ المعلَّم خلف الورقة، أو أعِد تركيبه بمحاذاة الوصلة خلف B.');
            }
            guide();
          },
        },
      ],
      { highlight: true, taps: [{ obj: rig.paper, hint: 'اقترب من الأثر الأصلي على الورقة', onTap: inspect }] },
    );
    return {
      group,
      size: { w: 0.64, d: 0.53, h: 0.12 },
      view: { elev: 57, azim: 0, margin: 1.06 },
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
        panel.notes.append(
          note(
            'بلّل الكرة بالحبر أولاً، ثم ضعها في C. وفي المرة الثانية أمسك الكرة وادفعها على امتداد المدخل نحو اليسار وأفلتها؛ وسرعة الدفع تحدد سرعة الإفلات. ونزع الجزء الأخير يحرّك السكة الأصلية فقط، وتبقى الكرة نفسها والأثران الأحمران.',
          ),
          buttons([
            { text: 'اقترب من الأثر', onClick: inspect },
            { text: 'أعِد كل شيء', onClick: reset },
          ]).el,
          note(
            'المجرى الأفقي الضيق قيد مثالي، ونهمل الاصطدام بالجدارين والانزلاق. ونعتمد على الورق تباطؤ تدحرج مكافئاً، وليست قيمته معامل احتكاك مقيساً للحبر. والأثر خط رفيع متصل تتركه الكرة حيث تلامس الورق.',
          ),
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        if (!run) return;
        age += dt;
        const p = run.at(age);
        position(p);
        const ds = p.distance - lastDistance;
        ball.rotateOnWorldAxis(new THREE.Vector3(Math.sin(p.heading), 0, -Math.cos(p.heading)), ds / BALL_R);
        lastDistance = p.distance;
        if (coated && line) {
          const catchingUp = p.distance < inkTraceEnd;
          const end = catchingUp ? inkTraceEnd : pushed;
          const hand = Array.from({ length: Math.ceil(end / 0.001) + 1 }, (_, i) => ({
            ...run.path.at(Math.min(i * 0.001, end)),
            distance: Math.min(i * 0.001, end),
          }));
          rig.drawTrace(line, [...hand, ...(catchingUp ? [] : run.trace(age))]);
        }
        if (p.stopped) {
          const finished = run.reachesExit && p.distance - run.path.length > 0.035 && coated,
            count = run.path.count;
          run = null;
          if (finished) {
            observed.add(count);
            if (observed.has(3)) bar.done('full');
            if (observed.has(3) && removed) bar.done('remove');
            if (observed.has(3) && observed.has(2)) bar.done('short');
            guide();
          } else
            bar.say(
              coated
                ? 'دفعت هذه المرة ببطء، فلا يُرى الأثر بما يكفي لمعرفة جهة المغادرة. أعِد الكرة نفسها إلى C، وادفعها أسرع قليلاً.'
                : 'هذه الكرة لم تتلوّن بالحبر بعد، فلا شيء مسجّل على الورقة. خذها أولاً إلى الحبر الأحمر، ثم أعِدها إلى C.',
            );
        }
      },
      dispose() {
        pointer.dispose();
        bar.dispose();
        rig.dispose();
      },
    };
  },
};
