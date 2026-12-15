import { StaticInduction } from './kit/staticInduction.js';
import { staticInductionRig } from './kit/staticInductionRig.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, buttons, table, seg } from './kit/ui.js';
export default {
  id: 'staticinduction',
  fig: '',
  title: 'رصد التأثير الكهربائي الساكن',
  stampText: 'رصد',
  predict: {
    q: 'الجسم المشحون لم يلمس الناقلين. إذا فصلنا الناقلين ثم أبعدناه، فهل يبقى الناقلان مشحونين؟',
    options: ['يتعلق الأمر بأيهما يسبق: الفصل أم الإبعاد', 'لا، فلم يحدث تماس', 'حتماً'],
    answer: 0,
    hint: 'جرّب تبديل ترتيب هاتين العمليتين.',
  },
  conclusion: {
    page: 8, rect: [216.5, 468.1, 531.42, 531.21],
    quote: 'في التأثير الكهربائي الساكن تنتقل الشحنات الحرة في الناقل من جزء منه إلى جزء آخر فقط. أي أن الشحن بالدلك والشحن بالتأثير كليهما لا يخلقان شحنة، بل يتغير توزيع الشحنات فقط.',
    why: 'عند تقريب جسم مشحون بشحنة موجبة، تتجه الإلكترونات نحو الطرف القريب. فإذا فصلنا الناقلين أولاً، ثم أبعدنا الجسم المشحون، احتفظ كل منهما بشحنة صافية مخالفة؛ وإذا أبعدناه أولاً ثم فصلناهما، فلا تبقى بهذه العملية شحنة صافية واضحة. وعند إعادة التلامس يُعاد توزيع الشحنات. وانفراج الورقتين وحده لا يحدد نوع الشحنة.',
    src: 'تجارب إضافية · الكهرباء',
  },
  create(ctx) {
    const model = new StaticInduction(),
      rig = staticInductionRig();
    model.setSource(-0.28, 0.19);
    let ui,
      signControl,
      rows,
      showSigns = false,
      near = false,
      splitCharge = false,
      reverseNear = false,
      reverseAway = false,
      dragStart = null;
    const bar = lessonBar({
      ...ctx,
      group: rig.group,
      back: leave,
      steps: [
        {
          id: 'near',
          title: 'قرّب',
          todo: 'اسحب المقبض العازل لـ C، لتقترب الكرة المشحونة بشحنة موجبة من A، وارصد الورقتين المعدنيتين.',
          target: () => rig.source,
        },
        {
          id: 'split',
          title: 'افصل الناقلين',
          todo: 'اترك C قريبة، وأمسك العمود العازل لـ B واسحبه نحو اليمين، لتفصل A عن B.',
          target: () => rig.conductors[1].handle,
        },
        {
          id: 'away',
          title: 'أبعد C',
          todo: 'أبقِ A وB منفصلين، واسحب C عائداً إلى «ضع C بعيداً» في الأمام، وارصد الورقتين.',
          target: () => rig.source,
        },
        {
          id: 'join',
          title: 'أعِد التلامس',
          todo: 'أمسك العمود العازل، واجعل الوجهين المعدنيين لـ A وB يتلامسان من جديد.',
          target: () => rig.conductors[1].handle,
        },
        {
          id: 'compare',
          title: 'بدّل الترتيب',
          todo: 'قرّب C مرة أخرى؛ وهذه المرة أبعد C أولاً، ثم افصل A وB، وقارن النتيجة.',
          target: () => (reverseAway ? rig.conductors[1].handle : rig.source),
        },
      ],
    });
    const close = () => Math.hypot(model.source[0] - (model.centers[0] - 0.055), model.source[1]) < 0.075;
    const far = () => Math.hypot(model.source[0] - (model.centers[0] - 0.055), model.source[1]) > 0.23;
    const enter = () => {
      if (document.body.classList.contains('predicting')) ui?.go(1);
    };
    function guide() {
      if (bar.finished)
        return bar.say('قُورن الترتيبان. انفراج الورقتين كلتيهما لا يعني أن الناقلين يحملان شحنة من نوع واحد؛ ويمكنك فتح تمثيل الشحنة الصافية في الدفتر.');
      if (bar.current === 'near' && !model.connected)
        return bar.say('أمسك العمود العازل أولاً، واجعل الوجهين المعدنيين لـ A وB يتلامسان، ثم قرّب C من A.');
      if (bar.current === 'split' && !model.connected)
        return bar.say('لم تكن C قريبة بما يكفي عند الفصل هذه المرة. اجعل A وB يتلامسان من جديد، وقرّب C، ثم افصلهما.');
      if (bar.current === 'away' && model.connected)
        return bar.say('A وB ما زالا متلامسين. أبقِ C قريبة، وأمسك العمود العازل وافصلهما أولاً.');
      if (bar.current === 'near') return bar.say('أمسك المقبض العازل على يسار C، واسحب الكرة المشحونة بشحنة موجبة إلى قرب الطرف الأيسر لـ A؛ ولا حاجة إلى لمس المعدن.');
      if (bar.current === 'split')
        return bar.say(close() ? 'أبقِ C قريبة، وأمسك العمود العازل لـ B وافصله نحو اليمين.' : 'أعِد C أولاً إلى قرب A، ثم افصل A وB.');
      if (bar.current === 'away')
        return bar.say(
          splitCharge
            ? 'انفصل A وB. اسحب C عائداً إلى «ضع C بعيداً» في الأمام، وانتبه هل تنطبق الورقتان.'
            : 'اجعل A وB يتلامسان أولاً، وأبقِ C قريبة ثم افصلهما؛ فالعملية السابقة لم تترك شحنة صافية كافية.',
        );
      if (bar.current === 'join') return bar.say('C باقية بعيدة. أمسك العمود العازل لـ B واسحبه نحو اليسار، ليتلامس الوجهان المعدنيان، وارصد الورقتين.');
      if (!model.connected) return bar.say('اجعل A وB يتلامسان من جديد أولاً، ثم قرّب C؛ وهذه المرة أبقهما متلامسين، وأبعد C أولاً، وأخيراً افصلهما.');
      return bar.say(
        reverseAway
          ? 'أبعدت C أولاً هذه المرة. أمسك الآن العمود العازل وافصل A وB، وقارن بالمرة السابقة.'
          : reverseNear
            ? 'أبقِ الناقلين متلامسين، وانقل C أولاً إلى البعيد.'
            : 'عندما يتلامس الناقلان، قرّب C من A مرة أخرى؛ ثم أبعد C أولاً، ثم افصل الناقلين.',
      );
    }
    function record(action) {
      if (!rows) return;
      const state = model.net.map((q) =>
        Math.abs(q) < 0.015 ? 'الشحنة الصافية قريبة من الصفر' : q < 0 ? 'صافية سالبة (توضيحي)' : 'صافية موجبة (توضيحي)',
      );
      rows.add([action, model.connected ? 'متلامسان' : 'منفصلان', far() ? 'بعيدة' : close() ? 'قريبة' : 'تتحرك', ...state]);
      rows.el.hidden = false;
    }
    function sourceChanged() {
      if (model.connected && close()) {
        bar.done('near');
        if (bar.has('join')) reverseNear = true;
      }
      if (!model.connected && splitCharge && far() && bar.has('split')) bar.done('away');
      if (model.connected && reverseNear && far()) reverseAway = true;
      guide();
    }
    function conductorChanged(wasConnected) {
      if (!model.connected && wasConnected) {
        splitCharge = close() && Math.min(...model.net.map(Math.abs)) > 0.02;
        if (splitCharge && bar.has('near')) bar.done('split');
        if (reverseAway && far() && Math.max(...model.net.map(Math.abs)) < 0.015) bar.done('compare');
      }
      if (model.connected && bar.has('away') && far()) bar.done('join');
      guide();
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
      ctx.look([0.015, 0.085, 0.015], [0, 0.48, 1], ctx.camera.aspect < 1 ? 0.65 : 0.72, leave);
    }
    const pointer = draggable(
      rig.group,
      [
        {
          obj: rig.source,
          anchor: rig.source,
          plane: 'xz',
          offset: 0.13,
          keepOffset: true,
          hint: 'أمسك المقبض العازل واسحب C: قرّبها أو أبعدها، دون لمس المعدن',
          onStart: enter,
          onDrag(p) {
            const x = clamp(p.x, -0.31, model.centers[0] - 0.085),
              z = clamp(p.z, 0, 0.22);
            model.setSource(x, z);
            sourceChanged();
          },
          onEnd() {
            record('حرّك C');
          },
        },
        ...rig.conductors.map((p, i) => ({
          obj: p.handle,
          anchor: p.group,
          plane: 'xz',
          offset: 0.06,
          keepOffset: true,
          hint: 'أمسك العمود العازل واسحبه يميناً ويساراً، لتفصل الناقلين المعدنيين أو تجعلهما يتلامسان',
          onStart() {
            enter();
            dragStart = { x: model.centers[i], connected: model.connected };
          },
          onDrag(v) {
            const x = i
              ? clamp(v.x, model.centers[0] + 0.11, 0.23)
              : clamp(
                  v.x,
                  model.source[1] < 0.03 ? Math.max(-0.1, model.source[0] + 0.085) : -0.1,
                  model.centers[1] - 0.11,
                );
            if (Math.abs(x - model.centers[i]) < 1e-5) return;
            const was = model.connected;
            if (was) model.separate();
            model.move(i, x);
            if (Math.abs(model.centers[1] - model.centers[0] - 0.11) < 0.001) {
              model.move(i, i ? model.centers[0] + 0.11 : model.centers[1] - 0.11);
              model.join();
            }
            conductorChanged(was);
          },
          onEnd() {
            if (dragStart && Math.abs(dragStart.x - model.centers[i]) > 0.001) record('حرّك ' + (i ? 'B' : 'A'));
            dragStart = null;
          },
        })),
      ],
      {
        highlight: true,
        taps: [
          { obj: rig.conductors[0].body, hint: 'اقترب من الورقتين المعدنيتين الأصليتين', onTap: inspect },
          { obj: rig.conductors[1].body, hint: 'اقترب من الورقتين المعدنيتين الأصليتين', onTap: inspect },
        ],
      },
    );
    function reset() {
      model.reset();
      model.setSource(-0.28, 0.19);
      splitCharge = reverseNear = reverseAway = false;
      showSigns = false;
      signControl?.set(0);
      rig.conductors.forEach((p) => (p.angle = 0));
      bar.undo('near', 'split', 'away', 'join', 'compare');
      rows.clear();
      rows.el.hidden = true;
      leave();
    }
    rig.draw(model, 1);
    return {
      group: rig.group,
      pointer,
      toggles: ['steps'],
      size: { w: 0.69, d: 0.38, h: 0.19 },
      view: { elev: 24, azim: 0, margin: 1.1 },
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        rows = table(['العملية', 'A/B', 'موضع C', 'A', 'B']);
        rows.el.hidden = true;
        ui.data.append(rows.el);
        ui.notes.append(
          note(
            'الجسم المشحون C مشحون مسبقاً بشحنة موجبة، وA وB محمولان على عمودين عازلين. اسحب مقبض C لتحرّك الكرة المشحونة؛ واسحب العمودين لتفصل الناقلين أو تجعلهما يتلامسان، وانقر على العمود المعدني لتقترب من الورقتين.',
          ),
          (signControl = seg('تمثيل مساعد', ['أخفِ', 'الشحنة الصافية'], (_, i) => {
            showSigns = !!i;
          })).el,
          buttons([
            { text: 'اقترب من الورقتين', onClick: inspect },
            { text: 'أعِد كل شيء', onClick: reset },
          ]).el,
          note(
            'علامات الشحنة لا تُرى مباشرة، والإشارتان الموجبة والسالبة في السجل مساعدة من النموذج. ويُعامل الناقل بتقريب تساوي الكمون المتقطع؛ وزاوية انفراج الورقتين مكبّرة نوعياً، وليست قراءة لكمية الشحنة. والجسم المشحون في البعيد يبقى له أثر ضعيف، و«قريبة من الصفر» لا تعني صفراً تماماً.',
          ),
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        rig.draw(model, dt, showSigns);
      },
      dispose() {
        pointer.dispose();
        bar.dispose();
        rig.dispose();
      },
    };
  },
};
