import { ThermalAnisotropy } from './kit/thermalAnisotropy.js';
import { thermalAnisotropyRig, THERMAL_LAYOUT as L } from './kit/thermalAnisotropyRig.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { h, note, buttons } from './kit/ui.js';
export default {
  id: 'thermalanisotropy',
  fig: '',
  title: 'رصد اختلاف انتقال الحرارة بالتوصيل في الزجاج والميكا',
  stampText: 'تجربة',
  predict: {
    q: 'نسخّن الصفيحة من منتصف وجهها الخلفي. ماذا يخبرنا شكل الشمع المنصهر؟',
    options: ['هل تنتقل الحرارة بالتساوي في كل الاتجاهات', 'يدل فقط على أي الصفيحتين أكبر كتلة', 'يدل فقط على اتجاه المكواة'],
    answer: 0,
  },
  conclusion: {
    quote: 'يمكن أن يعكس اختلاف اتجاهات منطقة الانصهار اختلاف انتقال الحرارة بالتوصيل في الصفيحة على امتداد اتجاهات مختلفة.',
    why: 'معامل التوصيل الحراري الاسمي للزجاج متساوٍ في كل اتجاهات سطحه، فبعد التسخين من المركز تكون منطقة الانصهار دائرية تقريباً؛ أما صفيحة الميكا ذات الاتجاه البلوري المحدد في هذا الدرس، فمعامل توصيلها يختلف قليلاً بين اتجاهين في سطحها، فيستطيل الشكل قليلاً فقط. لا يصح الحكم على اختلاف الخواص بالاتجاه من مساحة الانصهار وحدها، ولا القول إن كل البلورات تختلف خواصها في كل الاتجاهات.',
    src: 'المرجع في المشروع الأصلي: كتاب الفيزياء الصيني للمرحلة الثانوية. نسبة الاتجاهين في الميكا مأخوذة من عينة محددة في بحث Jannettaz (1873)؛ وليست كل صفائح الميكا تعطي الشكل نفسه. — نموذج مُعرَّب عن مشروع Livebook',
  },
  create(ctx) {
    const model = new ThermalAnisotropy(),
      rig = thermalAnisotropyRig(),
      { group } = rig;
    let ui,
      aim,
      near = null,
      body,
      report,
      choice,
      x = 0,
      y = L.tipMin,
      drawAge = 0,
      records = [null, null],
      last = '',
      holdUntil = 0,
      dragLock = null,
      activeContact = null;
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'power', title: 'شغّل تيار المكواة', todo: 'انقر على قاطعة التيار في المقدمة لتشغيل المكواة.', target: () => aim },
        { id: 'glass', title: 'رصد الزجاج', todo: 'اسحب مقبض المكواة إلى منتصف الوجه الخلفي للزجاج، ثم ادفعه للأعلى حتى يلامسه.', target: () => aim },
        { id: 'mica', title: 'رصد صفيحة الميكا', todo: 'أنزِل المكواة، ثم انقلها إلى منتصف الوجه الخلفي لصفيحة الميكا وسخّنها.', target: () => aim },
        { id: 'compare', title: 'مقارنة الاتجاهات', todo: 'افتح الدفتر، وقارن الشكلين الفعليين المحفوظين.', target: () => aim },
        { id: 'off', title: 'قطع التيار والإنهاء', todo: 'أنزِل المكواة واقطع التيار، وراقب الحرارة المتبقية.', target: () => aim },
      ],
    });
    function say(t, o = null) {
      aim = o;
      if (t !== last) {
        last = t;
        bar.say(t);
      }
    }
    function warn(t, o = null) {
      holdUntil = model.time + 2;
      say(t, o);
    }
    function enter() {
      last = '';
      holdUntil = 0;
      if (document.body.classList.contains('predicting')) ui?.go(1);
    }
    function leave() {
      near = null;
      ctx.back();
      bar.near(false);
      guide();
    }
    function contact() {
      const i = L.centers.findIndex((cx) => Math.abs(x - cx) < L.side / 2 - 0.001);
      return y > L.tipMax - 0.0003 && i >= 0 ? i : null;
    }
    function guide() {
      if (model.time < holdUntil) return;
      if (bar.has('compare')) {
        if (model.on) return say('أنزِل المكواة أولاً، ثم انقر على القاطعة لقطع التيار.', y > L.tipMin + 0.01 ? rig.handle : rig.button);
        if (y > L.tipMin + 0.01) return say('ما زالت في المكواة حرارة متبقية. اسحبها للأسفل إلى أخفض موضع، ليبتعد الطرف الساخن عن الصفيحة.', rig.handle);
        bar.done('off');
        return say('قُطع التيار، وابتعد الطرف الساخن عن الصفيحة. ستستمر الحرارة المتبقية في الانتقال، ثم يبرد الشمع المنصهر ويتجمّد.');
      }
      if (near !== null) {
        const shape = model.shape(near);
        return say(
          shape.count < 65
            ? 'حافظ على التلامس في منتصف الوجه الخلفي، وانتظر حتى تظهر حول المركز منطقة انصهار واضحة.'
            : 'اقترب من شكل الشمع المنصهر المكبّر بالمقياس نفسه؛ اختلاف الاتجاهات في الميكا صغير جداً. ثم انقر على الصفيحة لتحفظ.',
          null,
        );
      }
      if (!model.on) return say('انقر على قاطعة التيار في المقدمة. ما لم تلامس المكواة الصفيحة، فإنها تسخن وحدها فقط.', rig.button);
      if (records.every(Boolean)) return say('حُفظ شكلا الصفيحتين. افتح الدفتر، وقارن امتداد الانصهار في الاتجاهات المختلفة.');
      const wanted = records[0] ? 1 : 0,
        i = contact();
      if (i === null)
        return say(
          Math.abs(x - L.centers[wanted]) > 0.007
            ? `اسحب مقبض المكواة الأخضر: أنزِله أولاً، ثم انقله أفقياً إلى تحت منتصف ${wanted ? 'صفيحة الميكا على اليمين' : 'الزجاج على اليسار'}.`
            : 'الموضع الأفقي مضبوط؛ ادفع المقبض للأعلى ليلامس الطرف الوجه الخلفي للصفيحة.',
          rig.handle,
        );
      if (Math.abs(x - L.centers[i]) > 0.003)
        return say('نقطة التسخين بعيدة عن المنتصف. أنزِل المكواة أولاً، وانقلها أفقياً حتى تقابل مركز الصفيحة، ثم ارفعها لتلامسها.', rig.handle);
      if (model.iron < 70) return say('حافظ على التلامس، وانتظر حتى تسخن المكواة؛ لا ينصهر الشمع فور تشغيل التيار.', rig.handle);
      if (model.shape(i).count < 65) return say('أبقِ المكواة ثابتة، وانظر كيف ينصهر الشمع تدريجياً من نقطة التسخين نحو ما حولها.', rig.plates[i].wax);
      say(`انقر على صفيحة ${i ? 'الميكا' : 'الزجاج'} لتقترب من شكل الانصهار، ثم انقر مرة أخرى لتحفظ الرصد.`, rig.plates[i].wax);
    }
    function move(p) {
      const nextX = clamp(p.x, -0.14, 0.14),
        requestedY = clamp(p.y + 0.0675, L.tipMin, L.tipMax),
        nextY = requestedY > L.tipMax - 0.002 ? L.tipMax : requestedY;
      if (dragLock !== null && nextY > L.tipMax - 0.003 && Math.abs(nextX - dragLock) > 0.003) {
        warn('أنزِل المكواة أولاً، ثم انقلها أفقياً، حتى لا تحتك بالصفيحة.', rig.handle);
        y = Math.min(nextY, y);
        rig.move(x, y);
        sync();
        return;
      }
      if (nextY < L.tipMax - 0.003) dragLock = null;
      x = nextX;
      y = nextY;
      rig.move(x, y);
      sync();
      guide();
    }
    function sync() {
      const i = contact();
      if (i !== activeContact || i !== null) {
        activeContact = i;
        model.setContact(i, i === null ? 0 : x - L.centers[i], 0);
      }
    }
    function observe(i) {
      enter();
      if (near !== i) {
        near = i;
        bar.near(true);
        ctx.look([L.centers[i], L.plateY, 0], [0, 1, 0.015], 0.08, leave);
        return guide();
      }
      const shape = model.shape(i);
      if (records[i]) return say('حُفظ رصد هذه الصفيحة. عد إلى المنظر العام، وتابع بالصفيحة الأخرى.');
      if (contact() !== i || Math.abs(x - L.centers[i]) > 0.003)
        return warn('يجب مقارنة شكل الانصهار عند التسخين من المركز. عد إلى المنظر العام، واجعل المكواة مقابل منتصف الوجه الخلفي لهذه الصفيحة.');
      if (shape.count < 65) return guide();
      if (Math.hypot(shape.x, shape.y) > 0.0025)
        return warn('حرّكت الطرف الساخن من قبل، فمنطقة الانصهار الحالية منحرفة عن المركز. أبعِد المكواة وانتظر حتى يتجمد الشمع، ثم ثبّتها في المركز وسخّن.');
      const snapshot = h('canvas', {
        width: 512,
        height: 512,
        'aria-label': i ? 'شكل الشمع المنصهر الفعلي على الميكا' : 'شكل الشمع المنصهر الفعلي على الزجاج',
      });
      snapshot.style.width = '130px';
      snapshot.style.height = '130px';
      snapshot.getContext('2d').drawImage(rig.plates[i].texture.canvas, 160, 160, 192, 192, 0, 0, 512, 512);
      records[i] = { time: model.time, shape };
      body.append(h('tr', {}, h('td', {}, i ? 'صفيحة ميكا مفلوقة' : 'زجاج'), h('td', {}, snapshot)));
      bar.done(i ? 'mica' : 'glass');
      report.hidden = !records.every(Boolean);
      leave();
      guide();
    }
    const pointer = draggable(
      group,
      [
        {
          obj: rig.handle,
          plane: 'xy',
          offset: 0,
          keepOffset: true,
          onStart() {
            enter();
            dragLock = y > L.tipMax - 0.003 ? x : null;
          },
          onDrag: move,
          onEnd: guide,
        },
      ],
      {
        highlight: true,
        taps: [
          {
            obj: rig.button,
            onTap() {
              enter();
              model.setPower(!model.on);
              if (model.on) {
                bar.done('power');
                bar.undo('off');
              }
              guide();
            },
          },
          ...rig.plates.map((p, i) => ({
            obj: p.wax,
            onTap() {
              observe(i);
            },
          })),
        ],
      },
    );
    function reset() {
      enter();
      if (near !== null) leave();
      model.reset();
      x = 0;
      y = L.tipMin;
      activeContact = null;
      rig.move(x, y);
      rig.draw(model);
      records = [null, null];
      body.replaceChildren();
      report.hidden = true;
      choice.value = '';
      bar.undo('power', 'glass', 'mica', 'compare', 'off');
      guide();
    }
    return {
      group,
      pointer,
      toggles: ['steps'],
      size: { w: 0.39, d: 0.39, h: 0.22 },
      view: { azim: 18, elev: 38, lookY: 0.45, margin: 1.08 },
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        body = h('tbody');
        ui.data.append(
          h(
            'table',
            { class: 'data' },
            h('thead', {}, h('tr', {}, h('th', {}, 'الصفيحة'), h('th', {}, 'تكبير المركز بالمقياس نفسه'))),
            body,
          ),
        );
        choice = h(
          'select',
          { 'aria-label': 'مقارنة اتجاهات انتقال الحرارة' },
          h('option', { value: '' }, 'قارن الشكلين'),
          h('option', { value: 'right' }, 'في الزجاج الاتجاهات متقاربة، وفي الميكا يوجد اختلاف بالاتجاه'),
          h('option', { value: 'area' }, 'يكفي النظر إلى المساحة للحكم على اختلاف الخواص بالاتجاه'),
          h('option', { value: 'all' }, 'خواص كل البلورات تختلف في كل الاتجاهات'),
        );
        choice.addEventListener('input', () => {
          enter();
          bar.undo('compare', 'off');
          guide();
        });
        report = h(
          'div',
          {},
          note('قارن امتداد الانصهار في اتجاهات مختلفة على الصفيحة نفسها، لا مساحتي الانصهار في الصفيحتين فقط.'),
          choice,
          buttons([
            {
              text: 'تحقق من المقارنة',
              onClick() {
                enter();
                if (choice.value !== 'right')
                  return warn('اختلاف الخواص بالاتجاه يعني مقارنة الاتجاهات. انظر إلى الشكل على الصفيحة نفسها، ولا تستعمل كبر المساحة بدل اختلاف الاتجاه.');
                bar.done('compare');
                guide();
              },
            },
          ]).el,
        );
        report.hidden = true;
        ui.data.append(report);
        ui.notes.append(
          note(
            'المكواة مثبتة على حامل يتحرك يميناً ويساراً وللأعلى وللأسفل. انقر على التيار، واسحب المقبض الأخضر إلى تحت منتصف الصفيحة، ثم ادفعه للأعلى حتى يلامس وجهها الخلفي. ارصد صفيحة أولاً، ثم أنزِل المكواة وانقلها إلى الأخرى. انقر على الصفيحة لتقترب وتحفظ الشكل؛ وتحتفظ كل صفيحة بدرجة حرارتها، وتستمر في فقدان الحرارة بعد ابتعاد الطرف الساخن.',
          ),
          buttons([{ text: 'إعادة كل شيء', onClick: reset }]).el,
          note(
            'على اليمين صفيحة ميكا مفلوقة باتجاه بلّوري محدد. ذكر Jannettaz (1873، ص 53) أن نسبة المحورين الطويل والقصير للقطع الناقص الحراري في صفيحة ميكا خضراء 1.08؛ وبناءً على ص 13–14 من البحث نفسه تؤخذ نسبة معاملي التوصيل \u20661.08²\u2069. والقيمة \u20662.4 W/(m·K)\u2069 في اتجاه المحور القصير قيمة اسمية تقريبية فقط، وليست قياساً مطلقاً لتلك العينة التاريخية. شكل الانصهار الفعلي ينتج عن حقل درجات الحرارة، ويتأثر بمحدودية مصدر الحرارة وزمن التلامس وفقدان الحرارة؛ والاختلاف صغير جداً، فاقترب وقارن، ولا تعمّمه شكلاً ثابتاً لكل الميكا أو لكل البلورات.',
          ),
          note(
            'معامل التوصيل الاسمي للزجاج الرقيق \u20661.2 W/(m·K)\u2069، وهو متساوٍ في الاتجاهين. يُحسب حقل درجات الحرارة الفعلي بتدفق حراري ثنائي الأبعاد، مع الإبقاء على الحرارة الكامنة لانصهار الشمع بين 54 و58 درجة سلسيوس، وفقدان الحرارة من السطح، والحرارة المتبقية في المكواة. اللون يعكس نسبة انصهار الشمع فقط، ولا تُستعمل صور جاهزة لدوائر أو قطوع ناقصة. تُعدّ الصفيحة الرقيقة متساوية الحرارة في سمكها، ويُهمل تغيّر ضغط التلامس وجريان الشمع السائل.',
          ),
        );
        rig.draw(model);
        guide();
      },
      update(dt) {
        bar.update(dt);
        model.advance(dt);
        drawAge += dt;
        if (drawAge > 0.15) {
          rig.draw(model);
          drawAge = 0;
          guide();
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
