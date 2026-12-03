/* ==========================================================================
   RUToys — Chapter 8 (Work Toolbox) Cognitive-System-Building Toys
   1. ch08-motion-vs-progress-lab (Fake Motion vs Tight Feedback Phase Lab)
   2. ch08-work-network-sim       (6-Node Execution Loop SVG Simulator)
   3. ch08-work-edge-builder      (Work Causal Verb Edge Builder & Falsifier)
   ========================================================================== */
(function (global) {
  'use strict';

  const R = global.RUToys;
  if (!R) return;

  R.register(
    'ch08-motion-vs-progress-lab',
    {
      badge: 'Cognitive System Lab · 假忙与真推进相变实验',
      title: 'Motion vs. Progress Phase Lab（假忙 vs 真推进相变实验室）',
      subtitle: 'Drag 3 execution variables—watch how high daily effort flips between Spinning Wheels, Blind Perfectionism, Skill Plateau, and Compounding Progress.',
    },
    (root, { h, slider }) => {
      let taskHours = 12; // 0.25h atomic -> 20h unsplit project
      let feedbackDays = 30; // days before shipping an external artifact
      let drillPct = 15; // % targeted weak-spot drill vs comfort repetition

      const pills = h('div', { class: 'ru-phase-strip' });
      const out = h('div', { class: 'ru-callout' });

      function update() {
        let phase = 'compound';
        let title = '';
        let mech = '';
        let eng = '';
        let tone = 'tone-success';

        if (taskHours >= 6) {
          phase = 'stall';
          title = '相变区 1：Unsplit Project Stall（把大项目当任务 → 启动瘫痪）';
          mech = `单条待办粒度高达 ${taskHours} 小时——这根本不是 Task，而是未拆分的 Project。高启动阻力会立刻诱发逃避与假忙（整理文件夹/换工具），哪怕你很有意愿。`;
          eng = '"This isn\'t procrastination—an unsplit project sat on my to-do list. Carve out one 15-minute single action task to cut startup friction."';
          tone = 'tone-danger';
        } else if (feedbackDays >= 14) {
          phase = 'blind';
          title = '相变区 2：Secret Perfectionism / Broken Feedback Loop（闭门造车盲区）';
          mech = `任务拆细了，但长达 ${feedbackDays} 天才对外交付一次 Artifact。在没有外部 Error Feedback 的真空里打磨，大概率把错误前提越做越精致。`;
          eng = '"Polishing in secret for a month creates a broken feedback loop—ship a rough working prototype on Day 3 to capture early error feedback."';
          tone = 'tone-warn';
        } else if (drillPct < 40) {
          phase = 'plateau';
          title = '相变区 3：Comfort-Zone Plateau（熟练区空转 → 忙但能力不涨）';
          mech = `交付顺畅、反馈也快，但针对薄弱环节的 Skill Drill 仅占 ${drillPct}%。重复做已经会的事能保产出，却无法产生 Skill Gain。`;
          eng = '"Routine repetition maintains output without growing capability—isolate one weak link for a short, targeted skill drill."';
          tone = 'tone-warn';
        } else {
          phase = 'compound';
          title = '相变区 4：Compounding Execution Loop（原子拆解 + 短反馈 + 精准攻克）';
          mech = `原子任务（${taskHours}h）+ 快速交付反馈（${feedbackDays} 天内）+ 高比例薄弱点专练（${drillPct}%）。现实误差实时反哺模型，产出和能力同步复利。`;
          eng = '"Atomic next actions, a tight feedback loop, and targeted skill drills turn weekly effort into compounding skill gain."';
          tone = 'tone-success';
        }

        const states = [
          { k: 'stall', label: '1. Unsplit Project Stall' },
          { k: 'blind', label: '2. Broken Feedback Loop' },
          { k: 'plateau', label: '3. Comfort Plateau' },
          { k: 'compound', label: '4. Compounding Loop' },
        ];
        pills.innerHTML = '';
        states.forEach((s) => pills.appendChild(h('span', { class: `ru-phase-pill ${s.k === phase ? 'is-active' : ''}` }, s.label)));

        out.className = `ru-callout ${tone}`;
        out.innerHTML = '';
        out.appendChild(h('strong', {}, title));
        out.appendChild(h('div', { style: { marginTop: '0.35rem', fontSize: '0.86rem' } }, mech));
        out.appendChild(h('div', { style: { marginTop: '0.4rem', fontWeight: 700, fontSize: '0.92rem' } }, `Callable English: ${eng}`));
      }

      root.appendChild(
        h(
          'div',
          { class: 'ru-panel' },
          h('h5', {}, '拖动三个执行参数，观察“高强度努力”如何在四种状态间相变：'),
          slider({
            label: '参数 1 · 单条待办耗时粒度 / Task Granularity (Hours)',
            min: 0.5,
            max: 20,
            step: 0.5,
            value: taskHours,
            unit: 'h',
            onChange: (v) => {
              taskHours = v;
              update();
            },
          }),
          slider({
            label: '参数 2 · 对外交付反馈周期 / Days Between Shipped Artifacts',
            min: 1,
            max: 60,
            step: 1,
            value: feedbackDays,
            unit: 'd',
            onChange: (v) => {
              feedbackDays = v;
              update();
            },
          }),
          slider({
            label: '参数 3 · 薄弱环节专练占比 / Targeted Skill Drill Ratio',
            min: 0,
            max: 100,
            step: 5,
            value: drillPct,
            unit: '%',
            onChange: (v) => {
              drillPct = v;
              update();
            },
          })
        )
      );
      root.appendChild(pills);
      root.appendChild(out);
      update();
    }
  );

  const WORK_SCENARIOS = {
    secret: {
      name: '🕳️ 闭门打磨 6 周：为什么努力没有变成能力收益',
      steps: [
        {
          label: 'Week 1–4 · Motion Only',
          nodes: { pg: 30, tk: 25, ar: 10, fb: 5, rp: 15, sg: 15 },
          edges: ['pg_tk', 'tk_ar'],
          summary: '只有宏大 Outcome Goal，没有拆出 Single Action Task（25%），花 4 周调排版和搜资料，Project Artifact 产出接近 0（10%）。',
          eng: '"An unsplit project bred weeks of prep motion with zero inspectable project artifacts."',
        },
        {
          label: 'Week 6 · Late Shock',
          nodes: { pg: 30, tk: 25, ar: 40, fb: 15, rp: 20, sg: 20 },
          edges: ['ar_fb', 'fb_rp', 'rp_sg'],
          summary: '第 6 周终于发出初版，才发现核心前提从第 1 天就偏了——迟到的反馈浪费了 5 周沉没工时，Root Problem 直到最后才暴露。',
          eng: '"A six-week delayed feedback loop hid a flawed premise until weeks of effort were already sunk."',
        },
      ],
    },
    tight: {
      name: '⚡ 48 小时短反馈闭环：小步交付如何驱动复利',
      steps: [
        {
          label: 'Day 1–2 · Ship Rough v1',
          nodes: { pg: 88, tk: 92, ar: 82, fb: 85, rp: 75, sg: 70 },
          edges: ['pg_tk', 'tk_ar', 'ar_fb'],
          summary: '锁定 Process Goal → 拆出 15 分钟 Single Action Task → 48 小时内发出粗糙但可检视的 Prototype，第一时间拿到真实 Error Feedback（85%）。',
          eng: '"Carving out atomic tasks let us ship a rough prototype in 48 hours and capture high-signal error feedback immediately."',
        },
        {
          label: 'Day 7 · Root Fix & Skill Gain',
          nodes: { pg: 92, tk: 94, ar: 92, fb: 95, rp: 94, sg: 93 },
          edges: ['ar_fb', 'fb_rp', 'rp_sg', 'sg_pg'],
          summary: '顺着误差定位并消除 Root Problem（94%），两轮迭代后质量远超闭门 6 周的产物，同时沉淀出可迁移的 Skill Gain（93%）。',
          eng: '"Tight feedback loops exposed the upstream root problem fast, compounding both artifact quality and portable skill gain."',
        },
      ],
    },
  };

  R.register(
    'ch08-work-network-sim',
    {
      badge: 'System Network Sandbox · 工作执行 6 节点耦合沙盘',
      title: 'Work Execution Loop Simulator（工作执行 6 节点耦合沙盘）',
      subtitle: 'Compare 6-week secret polishing against a 48-hour tight artifact loop across all 6 coupled Work RUs.',
    },
    (root, { h }) => {
      let scKey = 'secret';
      let stepIdx = 0;

      function tone(val) {
        if (val < 40) return { bg: 'rgba(220,38,38,0.16)', stroke: '#dc2626', text: '#dc2626' };
        if (val < 70) return { bg: 'rgba(217,119,6,0.16)', stroke: '#d97706', text: '#d97706' };
        return { bg: 'rgba(5,150,105,0.15)', stroke: '#059669', text: '#059669' };
      }

      function buildSVG(st) {
        const n = st.nodes;
        const active = new Set(st.edges);
        const defs = [
          { k: 'pg', label: 'Process Goal', sub: `${n.pg}%`, x: 25, y: 24 },
          { k: 'tk', label: 'Single Action Task', sub: `${n.tk}%`, x: 225, y: 24 },
          { k: 'ar', label: 'Project Artifact', sub: `${n.ar}%`, x: 425, y: 24 },
          { k: 'fb', label: 'Feedback Loop', sub: `${n.fb}%`, x: 425, y: 144 },
          { k: 'rp', label: 'Root Problem Fix', sub: `${n.rp}%`, x: 225, y: 144 },
          { k: 'sg', label: 'Skill Gain', sub: `${n.sg}%`, x: 25, y: 144 },
        ];
        const edgeStyle = (id) =>
          active.has(id)
            ? `stroke="${scKey === 'tight' ? '#059669' : '#dc2626'}" stroke-width="2.6" opacity="0.95"`
            : 'stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.55"';

        const boxes = defs
          .map((d) => {
            const c = tone(n[d.k]);
            return `<g><rect x="${d.x}" y="${d.y}" width="150" height="58" rx="10" fill="${c.bg}" stroke="${c.stroke}" stroke-width="2"/><text x="${d.x + 75}" y="${d.y + 24}" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">${d.label}</text><text x="${d.x + 75}" y="${d.y + 44}" text-anchor="middle" font-size="13" font-weight="800" fill="${c.text}">${d.sub}</text></g>`;
          })
          .join('');

        return `<svg viewBox="0 0 600 225" class="ru-net-svg" role="img" aria-label="Work Execution Loop"><line x1="175" y1="53" x2="225" y2="53" ${edgeStyle('pg_tk')}/><line x1="375" y1="53" x2="425" y2="53" ${edgeStyle('tk_ar')}/><line x1="500" y1="82" x2="500" y2="144" ${edgeStyle('ar_fb')}/><line x1="425" y1="173" x2="375" y2="173" ${edgeStyle('fb_rp')}/><line x1="225" y1="173" x2="175" y2="173" ${edgeStyle('rp_sg')}/><line x1="100" y1="144" x2="100" y2="82" ${edgeStyle('sg_pg')}/>${boxes}</svg>`;
      }

      function draw() {
        root.innerHTML = '';
        root.appendChild(
          h(
            'div',
            { class: 'ru-row' },
            Object.keys(WORK_SCENARIOS).map((k) =>
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${k === scKey ? 'is-active' : ''}`,
                  onClick: () => {
                    scKey = k;
                    stepIdx = 0;
                    draw();
                  },
                },
                WORK_SCENARIOS[k].name
              )
            )
          )
        );
        const sc = WORK_SCENARIOS[scKey];
        root.appendChild(
          h(
            'div',
            { class: 'ru-step-dots' },
            sc.steps.map((s, i) =>
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-step-dot ${i === stepIdx ? 'is-current' : i < stepIdx ? 'is-done' : ''}`,
                  onClick: () => {
                    stepIdx = i;
                    draw();
                  },
                },
                s.label
              )
            )
          )
        );
        const cur = sc.steps[stepIdx];
        root.appendChild(h('div', { class: 'ru-panel', html: buildSVG(cur) }));
        root.appendChild(
          h(
            'div',
            { class: `ru-callout ${scKey === 'tight' ? 'tone-success' : 'tone-danger'}` },
            h('div', {}, cur.summary),
            h('div', { style: { marginTop: '0.45rem', fontWeight: 700, fontSize: '0.92rem' } }, cur.eng)
          )
        );
      }

      draw();
    }
  );

  const WORK_EDGES = [
    {
      from: 'Carving Out a Single Action Task',
      to: 'Startup Friction',
      opts: [
        { v: 'cuts', ok: true, bug: '' },
        { v: 'multiplies', ok: false, bug: '反例：拆成 15 分钟原子任务会大幅削减（cuts）启动摩擦，而不是放大摩擦。' },
      ],
    },
    {
      from: 'Shipping a Rough Prototype Early',
      to: 'Feedback Loop',
      opts: [
        { v: 'tightens', ok: true, bug: '' },
        { v: 'breaks', ok: false, bug: '反例：尽早交付可检视原型能收紧（tightens）反馈回路；闭门打磨才会拖断它。' },
      ],
    },
    {
      from: 'Band-Aid Patch',
      to: 'Upstream Root Problem',
      opts: [
        { v: 'leaves intact', ok: true, bug: '' },
        { v: 'eliminates', ok: false, bug: '反例：表面补丁只能暂时掩盖症状，上游根因依然原封不动（leaves intact），下周照样复发。' },
      ],
    },
    {
      from: 'Missed Milestone',
      to: 'Scope & Timeline',
      opts: [
        { v: 'signals to re-scope', ok: true, bug: '' },
        { v: 'proves laziness', ok: false, bug: '反例：错过里程碑是范围或依赖失配的早期信号（signals to re-scope），不是性格审判。' },
      ],
    },
  ];

  R.register(
    'ch08-work-edge-builder',
    {
      badge: 'Model Verification Lab · 工作因果串链台',
      title: 'Work Causal Edge Builder（工作关系动词串链台）',
      subtitle: 'Wire 4 execution edges with exact verbs and test whether your work model holds up under reality.',
    },
    (root, { h }) => {
      const picks = [1, 0, 1, 0];
      let ran = false;

      function draw() {
        root.innerHTML = '';
        const list = h('div', { class: 'ru-edge-list' });
        WORK_EDGES.forEach((slot, idx) => {
          const cur = slot.opts[picks[idx]];
          list.appendChild(
            h(
              'div',
              { class: `ru-edge-row ${ran ? (cur.ok ? 'is-ok' : 'is-bad') : ''}` },
              h('span', { class: 'ru-edge-node' }, slot.from),
              h(
                'div',
                { class: 'ru-row', style: { gap: '0.35rem' } },
                slot.opts.map((opt, oi) =>
                  h(
                    'button',
                    {
                      type: 'button',
                      class: `ru-btn ru-btn-sm ${picks[idx] === oi ? 'is-active' : ''}`,
                      onClick: () => {
                        picks[idx] = oi;
                        ran = false;
                        draw();
                      },
                    },
                    `—[${opt.v}]→`
                  )
                )
              ),
              h('span', { class: 'ru-edge-node' }, slot.to)
            )
          );
        });
        root.appendChild(list);
        root.appendChild(
          h(
            'button',
            {
              type: 'button',
              class: 'ru-btn ru-btn-primary',
              onClick: () => {
                ran = true;
                draw();
              },
            },
            '⚡ 运行执行模型推演 / Run Model Check'
          )
        );
        if (ran) {
          const bugs = WORK_EDGES.map((s, i) => s.opts[picks[i]]).filter((o) => !o.ok);
          if (bugs.length === 0) {
            root.appendChild(
              h(
                'div',
                { class: 'ru-callout tone-success' },
                h('strong', {}, '✅ 执行网络闭合！'),
                h(
                  'div',
                  { style: { marginTop: '0.4rem', fontWeight: 700, fontSize: '0.92rem' } },
                  '"Carving out a single action task cuts startup friction, shipping a rough prototype tightens the feedback loop, a band-aid patch leaves the root problem intact, and a missed milestone signals us to re-scope."'
                )
              )
            );
          } else {
            root.appendChild(
              h(
                'div',
                { class: 'ru-callout tone-danger' },
                h('strong', {}, `💥 模型推演撞墙（发现 ${bugs.length} 处错连）：`),
                bugs.map((b) => h('div', { style: { marginTop: '0.35rem', fontSize: '0.86rem' } }, `• ${b.bug}`))
              )
            );
          }
        }
      }

      draw();
    }
  );
})(window);
