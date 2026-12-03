/* ==========================================================================
   RUToys — Chapter 11 (Technology Toolbox) Cognitive-System-Building Toys
   1. ch11-tech-layer-phase-lab (Deterministic Rule vs AI vs Hybrid Workflow Phase Lab)
   2. ch11-tech-pipeline-sim    (6-Node Tech Pipeline & Gate SVG Simulator)
   3. ch11-tech-edge-builder    (Technology Causal Verb Edge Builder)
   ========================================================================== */
(function (global) {
  'use strict';

  const R = global.RUToys;
  if (!R) return;

  R.register(
    'ch11-tech-layer-phase-lab',
    {
      badge: 'Cognitive System Lab · 技术选型相变实验室',
      title: 'Manual vs. Rule vs. AI vs. Hybrid Phase Lab（人工 / 规则 / AI / 混合工作流相变）',
      subtitle: 'Toggle 3 task properties—watch when a deterministic script crushes an LLM, when to keep a step manual, and when a gated Hybrid Workflow wins.',
    },
    (root, { h }) => {
      let deterministic = true;
      let highStakes = true;
      let highFreq = true;

      function draw() {
        root.innerHTML = '';
        root.appendChild(
          h(
            'div',
            { class: 'ru-panel' },
            h('h5', {}, '切换三个任务底层属性，观察最优技术形态如何发生相变：'),
            h(
              'div',
              { class: 'ru-row' },
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${deterministic ? 'is-active' : ''}`,
                  onClick: () => {
                    deterministic = !deterministic;
                    draw();
                  },
                },
                deterministic ? '✅ 属性 1：规则确定（Exact Rules / Schema）' : '🌀 属性 1：开放语义（Open-ended / Fuzzy）'
              ),
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${highStakes ? 'is-active' : ''}`,
                  onClick: () => {
                    highStakes = !highStakes;
                    draw();
                  },
                },
                highStakes ? '⚠️ 属性 2：高出错代价（High Stakes / Irreversible）' : '🟢 属性 2：低出错代价（Low Stakes / Reversible）'
              ),
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${highFreq ? 'is-active' : ''}`,
                  onClick: () => {
                    highFreq = !highFreq;
                    draw();
                  },
                },
                highFreq ? '🔁 属性 3：高频重复（Weekly / Batch）' : '1️⃣ 属性 3：低频探索（One-off / Exploratory）'
              )
            )
          )
        );

        let phase = 'hybrid';
        let title = '';
        let mech = '';
        let eng = '';
        let tone = 'tone-success';

        if (!highFreq && highStakes) {
          phase = 'manual';
          title = '相变区 1：Manual Workflow（保留人工执行，切忌过早自动化）';
          mech = '低频 + 高代价 + 边界尚未摸清：花时间写自动化脚本或调 Prompt 链反而得不偿失，先用手工走通 3–5 遍摸清所有边界情况。';
          eng = '"Keep this low-frequency, high-judgment step as a manual workflow until every edge case stabilizes."';
          tone = '';
        } else if (deterministic && highFreq) {
          phase = 'rule';
          title = '相变区 2：Rule-based Automation / Deterministic Script（严禁用大模型硬凑！）';
          mech = '规则完全确定 + 高频重复（如校验 40 个文件、邮件分类、账单核对）：用确定性脚本或规则引擎零漂移、零成本，强上概率型 LLM 反而引入幻觉风险。';
          eng = '"This check is deterministic and recurring—use a zero-drift validator script rather than a probabilistic language model."';
          tone = 'tone-success';
        } else if (!deterministic && highStakes) {
          phase = 'hybrid';
          title = '相变区 3：Gated Hybrid Workflow（AI 起草 + 确定性校验门 + 人工终审）';
          mech = '开放语义需要 LLM 的生成/综合能力，但高出错代价禁止无人值守自动发版——必须在流水线里插入 Validation Gate 与 Human Sign-off。';
          eng = '"Pair the language model with a deterministic validation gate and human sign-off inside an auditable hybrid workflow."';
          tone = 'tone-warn';
        } else {
          phase = 'ai';
          title = '相变区 4：Lightweight AI Workflow（轻量 AI 加速探索）';
          mech = '开放语义 + 低出错代价（可逆草稿、头脑风暴、初稿翻译）：大胆交给 AI Workflow 拉满速度，同时保持 Prompt 约束清晰。';
          eng = '"Because failure risk is low and reversible, a tight AI workflow accelerates drafting without heavy ceremony."';
          tone = 'tone-success';
        }

        const states = [
          { k: 'manual', label: '1. Manual Workflow' },
          { k: 'rule', label: '2. Deterministic Script/Rule' },
          { k: 'ai', label: '3. Lightweight AI' },
          { k: 'hybrid', label: '4. Gated Hybrid Workflow' },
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

  const TECH_SCENARIOS = {
    ungated: {
      name: '💥 无人值守翻车链：上游 Schema Drift 如何污染前端与信任',
      steps: [
        {
          label: 'Step 1 · Silent Drift',
          nodes: { dp: 20, ap: 35, vg: 0, lm: 88, fe: 45, tr: 60 },
          edges: ['dp_ap', 'ap_vg'],
          summary: '上游 Data Pipeline 发生静默 Schema Drift（20%），喂给 API 残缺数据；而流水线完全没有 Validation Gate（0%）。',
          eng: '"Silent schema drift in the upstream data pipeline passed stale records straight through an ungated API."',
        },
        {
          label: 'Step 2 · Fluent Hallucination Shipped',
          nodes: { dp: 20, ap: 30, vg: 0, lm: 95, fe: 15, tr: 18 },
          edges: ['ap_vg', 'vg_lm', 'lm_fe', 'fe_tr'],
          summary: 'Language Model 用 95% 的丝滑流畅度补全了缺失数字并直接渲染到 Frontend，客户一眼识破假数据，信任瞬间崩盘（18%）。',
          eng: '"Without a validation gate, the language model hallucinated fluent numbers straight onto the frontend, eroding credibility."',
        },
      ],
    },
    gated: {
      name: '🛡️ 闸门拦截链：Validation Gate + Hybrid Workflow 零事故发布',
      steps: [
        {
          label: 'Step 1 · Gate Halts Bad Data',
          nodes: { dp: 35, ap: 85, vg: 98, lm: 85, fe: 95, tr: 94 },
          edges: ['dp_ap', 'ap_vg'],
          summary: '同样发生上游 Schema Drift，但第 2 步的确定性 Validation Gate（98%）在 0.2 秒内拦截并告警，Frontend 保持干净（95%）。',
          eng: '"A deterministic validation gate halted the pipeline on schema drift before bad data could reach the model."',
        },
        {
          label: 'Step 2 · Grounded Human Sign-Off',
          nodes: { dp: 92, ap: 95, vg: 98, lm: 92, fe: 96, tr: 97 },
          edges: ['vg_lm', 'lm_fe', 'fe_tr'],
          summary: '修复上游管道后，LLM 在干净数据上起草 + 人工核验终审，零幻觉上线，系统可靠性拉满（97%）。',
          eng: '"Once the upstream pipeline was fixed, our gated hybrid workflow shipped grounded output with zero drift."',
        },
      ],
    },
  };

  R.register(
    'ch11-tech-pipeline-sim',
    {
      badge: 'System Network Sandbox · 技术流水线 6 节点沙盘',
      title: 'Tech Pipeline & Validation Gate Simulator（技术流水线与校验门沙盘）',
      subtitle: 'Watch why an ungated AI pipeline turns silent upstream schema drift into fluent frontend hallucinations.',
    },
    (root, { h }) => {
      let scKey = 'ungated';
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
          { k: 'dp', label: 'Data Pipeline', sub: `${n.dp}%`, x: 25, y: 24 },
          { k: 'ap', label: 'API Payload', sub: `${n.ap}%`, x: 225, y: 24 },
          { k: 'vg', label: 'Validation Gate', sub: `${n.vg}%`, x: 425, y: 24 },
          { k: 'lm', label: 'LLM Fluency', sub: `${n.lm}%`, x: 425, y: 144 },
          { k: 'fe', label: 'Frontend Truth', sub: `${n.fe}%`, x: 225, y: 144 },
          { k: 'tr', label: 'User Trust', sub: `${n.tr}%`, x: 25, y: 144 },
        ];
        const edgeStyle = (id) =>
          active.has(id)
            ? `stroke="${scKey === 'gated' ? '#059669' : '#dc2626'}" stroke-width="2.6" opacity="0.95"`
            : 'stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.55"';

        const boxes = defs
          .map((d) => {
            const c = tone(n[d.k]);
            return `<g><rect x="${d.x}" y="${d.y}" width="150" height="58" rx="10" fill="${c.bg}" stroke="${c.stroke}" stroke-width="2"/><text x="${d.x + 75}" y="${d.y + 24}" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">${d.label}</text><text x="${d.x + 75}" y="${d.y + 44}" text-anchor="middle" font-size="13" font-weight="800" fill="${c.text}">${d.sub}</text></g>`;
          })
          .join('');

        return `<svg viewBox="0 0 600 225" class="ru-net-svg" role="img" aria-label="Tech Pipeline"><line x1="175" y1="53" x2="225" y2="53" ${edgeStyle('dp_ap')}/><line x1="375" y1="53" x2="425" y2="53" ${edgeStyle('ap_vg')}/><line x1="500" y1="82" x2="500" y2="144" ${edgeStyle('vg_lm')}/><line x1="425" y1="173" x2="375" y2="173" ${edgeStyle('lm_fe')}/><line x1="225" y1="173" x2="175" y2="173" ${edgeStyle('fe_tr')}/>${boxes}</svg>`;
      }

      function draw() {
        root.innerHTML = '';
        root.appendChild(
          h(
            'div',
            { class: 'ru-row' },
            Object.keys(TECH_SCENARIOS).map((k) =>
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
                TECH_SCENARIOS[k].name
              )
            )
          )
        );
        const sc = TECH_SCENARIOS[scKey];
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
            { class: `ru-callout ${scKey === 'gated' ? 'tone-success' : 'tone-danger'}` },
            h('div', {}, cur.summary),
            h('div', { style: { marginTop: '0.45rem', fontWeight: 700, fontSize: '0.92rem' } }, cur.eng)
          )
        );
      }

      draw();
    }
  );

  const TECH_EDGES = [
    {
      from: 'Deterministic Validation Gate',
      to: 'Silent Schema Drift',
      opts: [
        { v: 'halts', ok: true, bug: '' },
        { v: 'hides', ok: false, bug: '反例：确定性校验门用来拦截叫停（halts）静默漂移，绝不是掩盖它。' },
      ],
    },
    {
      from: 'Thin Provider Adapter',
      to: 'Vendor Lock-In',
      opts: [
        { v: 'hedges against', ok: true, bug: '' },
        { v: 'deepens', ok: false, bug: '反例：薄适配层让模型/云供应商可替换，是对冲（hedges against）锁定的标准手段。' },
      ],
    },
    {
      from: 'Rule-Based Automation',
      to: 'Deterministic Triage',
      opts: [
        { v: 'handles with zero drift', ok: true, bug: '' },
        { v: 'hallucinates on', ok: false, bug: '反例：规则自动化按确定逻辑执行，零漂移（handles with zero drift）；概率型大模型才会产生幻觉。' },
      ],
    },
    {
      from: 'Hybrid Workflow',
      to: 'Final Accountability',
      opts: [
        { v: 'keeps human', ok: true, bug: '' },
        { v: 'outsources to AI', ok: false, bug: '反例：混合工作流让机器提速，但最终责任必须保留给人类（keeps human）。' },
      ],
    },
  ];

  R.register(
    'ch11-tech-edge-builder',
    {
      badge: 'Model Verification Lab · 技术系统因果串链台',
      title: 'Technology Causal Edge Builder（技术动词串链台）',
      subtitle: 'Wire 4 engineering edges with exact verbs and test whether your technical mental model holds up.',
    },
    (root, { h }) => {
      const picks = [1, 1, 0, 0];
      let ran = false;

      function draw() {
        root.innerHTML = '';
        const list = h('div', { class: 'ru-edge-list' });
        TECH_EDGES.forEach((slot, idx) => {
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
            '⚡ 运行技术模型推演 / Run Model Check'
          )
        );
        if (ran) {
          const bugs = TECH_EDGES.map((s, i) => s.opts[picks[i]]).filter((o) => !o.ok);
          if (bugs.length === 0) {
            root.appendChild(
              h(
                'div',
                { class: 'ru-callout tone-success' },
                h('strong', {}, '✅ 技术系统网闭合！'),
                h(
                  'div',
                  { style: { marginTop: '0.4rem', fontWeight: 700, fontSize: '0.92rem' } },
                  '"A deterministic validation gate halts silent schema drift, a thin adapter hedges against vendor lock-in, rule-based automation handles deterministic triage with zero drift, and a hybrid workflow keeps final accountability human."'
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
