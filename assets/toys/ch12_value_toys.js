/* ==========================================================================
   RUToys — Chapter 12 (Value Toolbox) Cognitive-System-Building Toys
   1. ch12-tradeoff-phase-lab (Sunk Cost vs Opportunity Cost vs Reversible Risk Phase Lab)
   2. ch12-value-compass-sim  (6-Node Value Compass SVG Simulator)
   3. ch12-val-edge-builder   (Value Causal Verb Edge Builder)
   ========================================================================== */
(function (global) {
  'use strict';

  const R = global.RUToys;
  if (!R) return;

  R.register(
    'ch12-tradeoff-phase-lab',
    {
      badge: 'Cognitive System Lab · 价值权衡相变实验室',
      title: 'Cost, Risk & Standard Phase Lab（成本、风险与验收标准相变实验）',
      subtitle: 'Toggle 3 decision parameters—watch how the exact same opportunity flips between Sunk-Cost Trap, Hidden Opportunity Cost, Reversible Probe, and Compounding Bet.',
    },
    (root, { h }) => {
      let forwardUpside = false; // Forward upside > alternatives?
      let reversible = true; // Reversible small blast radius?
      let criteriaClear = false; // Explicit acceptance criteria & ethics check?

      function draw() {
        root.innerHTML = '';
        root.appendChild(
          h(
            'div',
            { class: 'ru-panel' },
            h('h5', {}, '假设一个项目已经投入了 6 个月（Sunk Cost 恒定），切换三个面向未来的决策变量：'),
            h(
              'div',
              { class: 'ru-row' },
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${forwardUpside ? 'is-active' : ''}`,
                  onClick: () => {
                    forwardUpside = !forwardUpside;
                    draw();
                  },
                },
                forwardUpside ? '✅ 变量 1：未来复利收益 > 最佳替代路径' : '❌ 变量 1：最佳替代路径价值更高（高 Opportunity Cost）'
              ),
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${reversible ? 'is-active' : ''}`,
                  onClick: () => {
                    reversible = !reversible;
                    draw();
                  },
                },
                reversible ? '🟢 变量 2：失败代价可逆（Bounded Blast Radius）' : '⚠️ 变量 2：失败代价不可逆（Irreversible Ruin Risk）'
              ),
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${criteriaClear ? 'is-active' : ''}`,
                  onClick: () => {
                    criteriaClear = !criteriaClear;
                    draw();
                  },
                },
                criteriaClear ? '✅ 变量 3：验收标准与伦理底线清晰' : '❌ 变量 3：无验收标准 / 依赖虚荣指标（Assessment Risk）'
              )
            )
          )
        );

        let phase = 'compound';
        let title = '';
        let mech = '';
        let eng = '';
        let tone = 'tone-success';

        if (!forwardUpside) {
          phase = 'sunk';
          title = '相变区 1：Sunk-Cost Trap（立刻止损，核销沉没成本）';
          mech = '过去 6 个月已经不可回收。既然今天起最佳替代路径的未来收益更高，继续投入就是在为沉没成本支付越来越高的 Opportunity Cost。';
          eng = '"Write off the six-month sunk cost—continuing incurs steep opportunity cost against a stronger alternative."';
          tone = 'tone-danger';
        } else if (!reversible && !criteriaClear) {
          phase = 'ruin';
          title = '相变区 2：Unbounded Irreversible Risk（高危盲赌，先设安全边际）';
          mech = '未来收益虽诱人，但失败不可逆且缺乏清晰验收标准与评估校验——这是典型的不可承受下行风险，必须先缩小赌注或补足 Margin of Safety。';
          eng = '"Never take an irreversible bet without a wide margin of safety and explicit acceptance criteria."';
          tone = 'tone-danger';
        } else if (!criteriaClear) {
          phase = 'probe';
          title = '相变区 3：Reversible Exploration Probe（小步试探，先买信息再定标准）';
          mech = '方向对、失败代价可逆，只是评估标准尚不明朗——不要无限空想，跑一个低成本 48 小时 Exploration Probe 换取真实校准数据。';
          eng = '"Because the blast radius is small and reversible, run a cheap exploration probe to clarify acceptance criteria."';
          tone = 'tone-warn';
        } else {
          phase = 'compound';
          title = '相变区 4：High-Conviction Compounding Bet（高对齐复利押注）';
          mech = '未来收益胜出 + 风险可控 + 验收标准与诚信底线清晰——保护它作为 Top Priority，放心投入复利时间。';
          eng = '"With bounded failure risk, verifiable acceptance criteria, and clear goal alignment, protect this as top priority for compound return."';
          tone = 'tone-success';
        }

        const states = [
          { k: 'sunk', label: '1. Write Off Sunk Cost' },
          { k: 'ruin', label: '2. Cap Irreversible Risk' },
          { k: 'probe', label: '3. Run Reversible Probe' },
          { k: 'compound', label: '4. Compounding Bet' },
        ];
        root.appendChild(
          h('div', { class: 'ru-phase-strip' }, states.map((s) => h('span', { class: `ru-phase-pill ${s.k === phase ? 'is-active' : ''}` }, s.label)))
        );
        root.appendChild(
          h(
            'div',
            { class: `ru-callout ${tone}` },
            h('strong', {}, title),
            h('div', { style: { marginTop: '0.35rem', fontSize: '0.86rem' } }, mech),
            h('div', { style: { marginTop: '0.4rem', fontWeight: 700, fontSize: '0.92rem' } }, `Callable English: ${eng}`)
          )
        );
      }

      draw();
    }
  );

  const VAL_SCENARIOS = {
    drift: {
      name: '🌀 价值漂移链：追逐沉没成本 + 虚荣指标如何掏空长期复利',
      steps: [
        {
          label: 'Quarter 1 · Chasing Sunk Cost',
          nodes: { pr: 30, oc: 85, sk: 88, ac: 25, et: 75, cr: 28 },
          edges: ['sk_oc', 'oc_pr'],
          summary: '不愿核销沉没成本（Sunk Cost 88%），同时对“免费邀请”来者不拒，隐性 Opportunity Cost 飙升至 85%，Top Priority 被彻底稀释（30%）。',
          eng: '"Chasing a sunk cost inflated opportunity cost and diluted our top priority across five competing tracks."',
        },
        {
          label: 'Quarter 2 · Vanity Metrics & Hollow Speed',
          nodes: { pr: 22, oc: 92, sk: 90, ac: 20, et: 45, cr: 15 },
          edges: ['oc_pr', 'pr_ac', 'ac_cr'],
          summary: '缺乏明确 Acceptance Criteria（20%），用虚荣点击指标充当质量，为了短期数字妥协了底线，长期 Compound Return 跌至 15%。',
          eng: '"Without explicit acceptance criteria, vanity metrics crowded out integrity and starved long-term compound return."',
        },
      ],
    },
    compass: {
      name: '🧭 罗盘校准链：果断止损 + 明确验收标准如何开启复利',
      steps: [
        {
          label: 'Quarter 1 · Write Off & Protect #1',
          nodes: { pr: 92, oc: 20, sk: 15, ac: 88, et: 95, cr: 76 },
          edges: ['sk_oc', 'oc_pr', 'pr_ac'],
          summary: '果断核销沉没成本，拒绝偏轴“免费”事项，把核心时间锁给 Top Priority（92%），并提前写下二元 Acceptance Criteria（88%）。',
          eng: '"Writing off sunk cost cut opportunity cost immediately and protected top priority under clear acceptance criteria."',
        },
        {
          label: 'Quarter 2 · Compound Return Flywheel',
          nodes: { pr: 95, oc: 15, sk: 10, ac: 94, et: 98, cr: 96 },
          edges: ['pr_ac', 'ac_cr'],
          summary: '守住诚信与质量标尺（98%），每一周产出的作品、技能与信任都在滚雪球，Compound Return 升至 96%。',
          eng: '"Upholding our editorial bar and integrity turned weekly focused hours into durable compound return."',
        },
      ],
    },
  };

  R.register(
    'ch12-value-compass-sim',
    {
      badge: 'System Network Sandbox · 价值罗盘 6 节点沙盘',
      title: 'Value Compass Simulator（价值罗盘 6 节点耦合沙盘）',
      subtitle: 'Watch how Sunk Cost, Opportunity Cost, Priority, Acceptance Criteria, Integrity, and Compound Return interlock across two quarters.',
    },
    (root, { h }) => {
      let scKey = 'drift';
      let stepIdx = 0;

      function tone(k, val) {
        const badHigh = k === 'oc' || k === 'sk';
        const risk = badHigh ? val : 100 - val;
        if (risk >= 65) return { bg: 'rgba(220,38,38,0.16)', stroke: '#dc2626', text: '#dc2626' };
        if (risk >= 40) return { bg: 'rgba(217,119,6,0.16)', stroke: '#d97706', text: '#d97706' };
        return { bg: 'rgba(5,150,105,0.15)', stroke: '#059669', text: '#059669' };
      }

      function buildSVG(st) {
        const n = st.nodes;
        const active = new Set(st.edges);
        const defs = [
          { k: 'sk', label: 'Sunk-Cost Pull', sub: `${n.sk}%`, x: 25, y: 24 },
          { k: 'oc', label: 'Opportunity Cost', sub: `${n.oc}%`, x: 225, y: 24 },
          { k: 'pr', label: 'Priority Clarity', sub: `${n.pr}%`, x: 425, y: 24 },
          { k: 'ac', label: 'Acceptance Bar', sub: `${n.ac}%`, x: 425, y: 144 },
          { k: 'et', label: 'Integrity / Ethics', sub: `${n.et}%`, x: 225, y: 144 },
          { k: 'cr', label: 'Compound Return', sub: `${n.cr}%`, x: 25, y: 144 },
        ];
        const edgeStyle = (id) =>
          active.has(id)
            ? `stroke="${scKey === 'compass' ? '#059669' : '#dc2626'}" stroke-width="2.6" opacity="0.95"`
            : 'stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.55"';

        const boxes = defs
          .map((d) => {
            const c = tone(d.k, n[d.k]);
            return `<g><rect x="${d.x}" y="${d.y}" width="150" height="58" rx="10" fill="${c.bg}" stroke="${c.stroke}" stroke-width="2"/><text x="${d.x + 75}" y="${d.y + 24}" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">${d.label}</text><text x="${d.x + 75}" y="${d.y + 44}" text-anchor="middle" font-size="13" font-weight="800" fill="${c.text}">${d.sub}</text></g>`;
          })
          .join('');

        return `<svg viewBox="0 0 600 225" class="ru-net-svg" role="img" aria-label="Value Compass"><line x1="175" y1="53" x2="225" y2="53" ${edgeStyle('sk_oc')}/><line x1="375" y1="53" x2="425" y2="53" ${edgeStyle('oc_pr')}/><line x1="500" y1="82" x2="500" y2="144" ${edgeStyle('pr_ac')}/><line x1="425" y1="173" x2="375" y2="173" ${edgeStyle('ac_cr')}/><line x1="225" y1="173" x2="175" y2="173" ${edgeStyle('ac_cr')}/>${boxes}</svg>`;
      }

      function draw() {
        root.innerHTML = '';
        root.appendChild(
          h(
            'div',
            { class: 'ru-row' },
            Object.keys(VAL_SCENARIOS).map((k) =>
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
                VAL_SCENARIOS[k].name
              )
            )
          )
        );
        const sc = VAL_SCENARIOS[scKey];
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
            { class: `ru-callout ${scKey === 'compass' ? 'tone-success' : 'tone-danger'}` },
            h('div', {}, cur.summary),
            h('div', { style: { marginTop: '0.45rem', fontWeight: 700, fontSize: '0.92rem' } }, cur.eng)
          )
        );
      }

      draw();
    }
  );

  const VAL_EDGES = [
    {
      from: 'Unrecoverable Sunk Cost',
      to: 'Forward Decisions',
      opts: [
        { v: 'must be written off before', ok: true, bug: '' },
        { v: 'should dictate', ok: false, bug: '反例：已沉没的过去投入不可回收，必须先核销（written off），绝不能绑架面向未来的决策。' },
      ],
    },
    {
      from: 'Saying Yes to a $0 Distraction',
      to: 'Opportunity Cost',
      opts: [
        { v: 'still incurs steep', ok: true, bug: '' },
        { v: 'carries zero', ok: false, bug: '反例：现金免费不等于零机会成本——它悄悄挤占了你最稀缺的恢复与核心项目时间。' },
      ],
    },
    {
      from: 'Binary Acceptance Criteria',
      to: 'Anxious Perfectionism',
      opts: [
        { v: 'replaces', ok: true, bug: '' },
        { v: 'fuels', ok: false, bug: '反例：清晰的二元验收标准告诉你“达标即发布”，恰恰用来终结（replaces）无休止的焦虑打磨。' },
      ],
    },
    {
      from: 'AI-Assisted Output',
      to: 'Human Accountability',
      opts: [
        { v: 'still requires', ok: true, bug: '' },
        { v: 'eliminates', ok: false, bug: '反例：工具可以加速起草，但最终诚信与责任（Human Accountability）永远不能外包给模型。' },
      ],
    },
  ];

  R.register(
    'ch12-val-edge-builder',
    {
      badge: 'Model Verification Lab · 价值权衡因果串链台',
      title: 'Value Causal Edge Builder（价值动词串链台）',
      subtitle: 'Wire 4 evaluative edges with exact verbs and test whether your decision model holds up.',
    },
    (root, { h }) => {
      const picks = [1, 1, 0, 0];
      let ran = false;

      function draw() {
        root.innerHTML = '';
        const list = h('div', { class: 'ru-edge-list' });
        VAL_EDGES.forEach((slot, idx) => {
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
            '⚡ 运行价值模型推演 / Run Model Check'
          )
        );
        if (ran) {
          const bugs = VAL_EDGES.map((s, i) => s.opts[picks[i]]).filter((o) => !o.ok);
          if (bugs.length === 0) {
            root.appendChild(
              h(
                'div',
                { class: 'ru-callout tone-success' },
                h('strong', {}, '✅ 价值罗盘闭合！'),
                h(
                  'div',
                  { style: { marginTop: '0.4rem', fontWeight: 700, fontSize: '0.92rem' } },
                  '"Unrecoverable sunk cost must be written off before forward decisions, a $0 distraction still incurs steep opportunity cost, binary acceptance criteria replace anxious perfectionism, and AI-assisted output still requires human accountability."'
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
