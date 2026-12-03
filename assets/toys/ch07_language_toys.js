/* ==========================================================================
   RUToys — Chapter 7 (Language Toolbox) Cognitive-System-Building Toys
   1. ch07-argument-boundary-lab  (Fluency vs Claim vs Evidence vs Counterexample Phase Lab)
   2. ch07-language-pipeline-sim  (6-Node Language Clarity Propagation SVG Simulator)
   3. ch07-lang-edge-builder      (Language Causal Verb Edge Builder & Falsifier)
   ========================================================================== */
(function (global) {
  'use strict';

  const R = global.RUToys;
  if (!R) return;

  /* ------------------------------------------------------------------------
     1. Fluency vs. Evidence Boundary Phase Lab
        Proves why 98% Prose Fluency still collapses without Definition,
        Primary Evidence, and Counterargument!
     ------------------------------------------------------------------------ */
  R.register(
    'ch07-argument-boundary-lab',
    {
      badge: 'Cognitive System Lab · 流畅度与论证边界相变',
      title: 'Fluency vs. Grounded Argument Lab（流畅度 ≠ 证据相变实验室）',
      subtitle: 'Keep prose fluency fixed at 98%—toggle Definition, Primary Evidence, and Counterargument to watch the exact same paragraph cross 4 epistemic phases.',
    },
    (root, { h, meter }) => {
      let hasDef = false;
      let hasEv = false;
      let hasCounter = false;

      function draw() {
        root.innerHTML = '';

        root.appendChild(
          h(
            'div',
            { class: 'ru-panel' },
            h('h5', {}, '固定参数：这段英文（或 AI 输出）的语言流畅度恒定为 98%（丝滑专业腔）。切换 3 个结构开关：'),
            h(
              'div',
              { class: 'ru-row' },
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${hasDef ? 'is-active' : ''}`,
                  onClick: () => {
                    hasDef = !hasDef;
                    draw();
                  },
                },
                hasDef ? '✅ 开关 1：已明确 Working Definition & 边界' : '❌ 开关 1：关键术语未定义（模糊热词）'
              ),
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${hasEv ? 'is-active' : ''}`,
                  onClick: () => {
                    hasEv = !hasEv;
                    draw();
                  },
                },
                hasEv ? '✅ 开关 2：已附可核验 Primary Evidence' : '❌ 开关 2：无一手证据（仅凭自信语气）'
              ),
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${hasCounter ? 'is-active' : ''}`,
                  onClick: () => {
                    hasCounter = !hasCounter;
                    draw();
                  },
                },
                hasCounter ? '✅ 开关 3：已回应最强 Counterargument' : '❌ 开关 3：只挑顺耳例子（回避反例）'
              )
            )
          )
        );

        const groundScore = (hasDef ? 30 : 0) + (hasEv ? 40 : 0) + (hasCounter ? 30 : 0);
        root.appendChild(
          h(
            'div',
            { class: 'ru-grid-2' },
            meter({ label: '表面语言流畅度 / Prose Fluency', value: 98, tone: 'accent' }),
            meter({
              label: '真实论证可靠度 / Epistemic Grounding',
              value: Math.max(8, groundScore),
              tone: groundScore >= 90 ? 'success' : groundScore >= 60 ? 'warn' : 'danger',
            })
          )
        );

        let phase = 'fluff';
        let title = '';
        let desc = '';
        let eng = '';
        let tone = 'tone-danger';

        if (!hasDef && !hasEv) {
          phase = 'fluff';
          title = '相变区 1：Fluent Illusion（丝滑废话 / AI 幻觉高危区）';
          desc = '尽管流畅度高达 98%，但核心词没边界、主张没一手证据——读者最容易被高流畅度催眠，直接当成真理。';
          eng = '"Smooth prose creates a fluency illusion—without a working definition or primary source, this is still unverified fluff."';
          tone = 'tone-danger';
        } else if (hasDef && !hasEv) {
          phase = 'claim';
          title = '相变区 2：Crisp Yet Unsupported Claim（清晰但无支撑的主张）';
          desc = '现在大家终于知道你在说什么了（不再鸡同鸭讲），但依然只是假说，必须用一手证据核验。';
          eng = '"Our working definition is clear, yet the claim remains an unsupported assertion until we verify primary evidence."';
          tone = 'tone-warn';
        } else if (hasEv && !hasCounter) {
          phase = 'cherry';
          title = '相变区 3：One-Sided Case（单边精选论证 / 易藏确认偏误）';
          desc = '有定义有证据，但没经过最强反例压力测试——在真实决策或辩论中，一个边界反例就能击穿它。';
          eng = '"The primary evidence looks solid, yet we still need to steelman the strongest counterargument before committing."';
          tone = 'tone-warn';
        } else {
          phase = 'grounded';
          title = '相变区 4：Defensible Grounded Argument（经得起反例的扎实论证）';
          desc = '定义边界清楚 + 一手证据可查 + 主动回应最强反例并限定成立条件——此时高流畅度才真正有价值。';
          eng = '"With an explicit boundary condition, verified primary sources, and the strongest counterexample addressed, this claim is defensible."';
          tone = 'tone-success';
        }

        const states = [
          { k: 'fluff', label: '1. Fluent Illusion' },
          { k: 'claim', label: '2. Unsupported Claim' },
          { k: 'cherry', label: '3. One-Sided Case' },
          { k: 'grounded', label: '4. Grounded Argument' },
        ];
        root.appendChild(
          h(
            'div',
            { class: 'ru-phase-strip' },
            states.map((s) => h('span', { class: `ru-phase-pill ${s.k === phase ? 'is-active' : ''}` }, s.label))
          )
        );

        root.appendChild(
          h(
            'div',
            { class: `ru-callout ${tone}` },
            h('strong', {}, title),
            h('div', { style: { marginTop: '0.35rem', fontSize: '0.86rem' } }, desc),
            h('div', { style: { marginTop: '0.4rem', fontWeight: 700, fontSize: '0.92rem' } }, `Callable English: ${eng}`)
          )
        );
      }

      draw();
    }
  );

  /* ------------------------------------------------------------------------
     2. Language 6-Node Clarity Propagation SVG Simulator
     ------------------------------------------------------------------------ */
  const LANG_SCENARIOS = {
    buzzword: {
      name: '🌀 模糊热词事故：围绕「更极简」吵了 40 分钟',
      steps: [
        {
          label: 'Step 1 · Ambiguous Term',
          nodes: { tm: 25, df: 15, qs: 20, ev: 30, pr: 25, out: 20 },
          edges: ['tm_df', 'df_qs'],
          summary: '会议围绕模糊标签 “more minimal” 展开，没人给出 Working Definition（15%），两名设计师各自按不同脑补理解。',
          eng: '"An ambiguous label hid two conflicting working definitions, so both designers talked past each other."',
        },
        {
          label: 'Step 2 · Spec & Prompt Drift',
          nodes: { tm: 25, df: 15, qs: 20, ev: 22, pr: 18, out: 15 },
          edges: ['df_qs', 'qs_ev', 'ev_pr', 'pr_out'],
          summary: '上游定义模糊直接污染下游 Prompt/Spec（18%），无论是外包还是 AI 都会吐出南辕北辙的废稿，最终返工 3 天。',
          eng: '"Undefined terms propagated into an ambiguous prompt, guaranteeing generic output and three days of rework."',
        },
      ],
    },
    clarified: {
      name: '✨ 清晰度传导：一句 Clarifying Question 扭转全链路',
      steps: [
        {
          label: 'Step 1 · Clarify & Define',
          nodes: { tm: 88, df: 90, qs: 92, ev: 75, pr: 70, out: 72 },
          edges: ['tm_df', 'df_qs'],
          summary: '一句预防性 Clarifying Question（“极简指减少文字、按钮还是颜色？”）瞬间把 Working Definition 拉到 90%。',
          eng: '"One preventive clarifying question locked in an operational working definition in sixty seconds."',
        },
        {
          label: 'Step 2 · Tightened Execution',
          nodes: { tm: 92, df: 92, qs: 94, ev: 90, pr: 94, out: 95 },
          edges: ['qs_ev', 'ev_pr', 'pr_out'],
          summary: '定义清晰 → 主张与证据对齐 → Prompt/Spec 带上明确排除条件与输出格式 → 首次产出直接达标（95%）。',
          eng: '"With shared definitions, verified evidence, and a strict output schema, the first draft met every acceptance criterion."',
        },
      ],
    },
  };

  R.register(
    'ch07-language-pipeline-sim',
    {
      badge: 'System Network Sandbox · 语言清晰度传导沙盘',
      title: 'Language Clarity Propagation（语言 6 节点清晰度传导沙盘）',
      subtitle: 'See how a single undefined term cascades into broken specs and generic AI output—and how one clarifying question clears the entire chain.',
    },
    (root, { h }) => {
      let scKey = 'buzzword';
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
          { k: 'tm', label: 'Term Precision', sub: `${n.tm}%`, x: 25, y: 24 },
          { k: 'df', label: 'Working Def.', sub: `${n.df}%`, x: 225, y: 24 },
          { k: 'qs', label: 'Clarifying Q.', sub: `${n.qs}%`, x: 425, y: 24 },
          { k: 'ev', label: 'Claim/Evidence', sub: `${n.ev}%`, x: 425, y: 144 },
          { k: 'pr', label: 'Prompt / Spec', sub: `${n.pr}%`, x: 225, y: 144 },
          { k: 'out', label: 'Output Fidelity', sub: `${n.out}%`, x: 25, y: 144 },
        ];
        const edgeStyle = (id) =>
          active.has(id)
            ? `stroke="${scKey === 'clarified' ? '#059669' : '#dc2626'}" stroke-width="2.6" opacity="0.95"`
            : 'stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.55"';

        const boxes = defs
          .map((d) => {
            const c = tone(n[d.k]);
            return `
              <g>
                <rect x="${d.x}" y="${d.y}" width="150" height="58" rx="10" fill="${c.bg}" stroke="${c.stroke}" stroke-width="2"/>
                <text x="${d.x + 75}" y="${d.y + 24}" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">${d.label}</text>
                <text x="${d.x + 75}" y="${d.y + 44}" text-anchor="middle" font-size="13" font-weight="800" fill="${c.text}">${d.sub}</text>
              </g>
            `;
          })
          .join('');

        return `
          <svg viewBox="0 0 600 225" class="ru-net-svg" role="img" aria-label="Language Clarity Network">
            <line x1="175" y1="53" x2="225" y2="53" ${edgeStyle('tm_df')}/>
            <line x1="375" y1="53" x2="425" y2="53" ${edgeStyle('df_qs')}/>
            <line x1="500" y1="82" x2="500" y2="144" ${edgeStyle('qs_ev')}/>
            <line x1="425" y1="173" x2="375" y2="173" ${edgeStyle('ev_pr')}/>
            <line x1="225" y1="173" x2="175" y2="173" ${edgeStyle('pr_out')}/>
            ${boxes}
          </svg>
        `;
      }

      function draw() {
        root.innerHTML = '';
        root.appendChild(
          h(
            'div',
            { class: 'ru-row' },
            Object.keys(LANG_SCENARIOS).map((k) =>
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
                LANG_SCENARIOS[k].name
              )
            )
          )
        );

        const sc = LANG_SCENARIOS[scKey];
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
            { class: `ru-callout ${scKey === 'clarified' ? 'tone-success' : 'tone-danger'}` },
            h('div', {}, cur.summary),
            h('div', { style: { marginTop: '0.45rem', fontWeight: 700, fontSize: '0.92rem' } }, cur.eng)
          )
        );
      }

      draw();
    }
  );

  /* ------------------------------------------------------------------------
     3. Language Causal Edge Builder
     ------------------------------------------------------------------------ */
  const LANG_EDGES = [
    {
      from: 'Diagnostic Question',
      to: 'Search Space',
      opts: [
        { v: 'narrows', ok: true, bug: '' },
        { v: 'widens', ok: false, bug: '反例：诊断性问题的价值在于排除错误分支、收窄（narrows）搜索空间；只有情绪化吐槽问题才会扩大（widens）迷雾。' },
      ],
    },
    {
      from: 'Decisive Counterexample',
      to: 'Sweeping Claim',
      opts: [
        { v: 'falsifies / narrows', ok: true, bug: '' },
        { v: 'substantiates', ok: false, bug: '反例：决定性反例是用来证伪或收窄（falsifies / narrows）宽泛主张的，绝不是用来证实（substantiates）它的。' },
      ],
    },
    {
      from: 'Strict Output Schema',
      to: 'AI Prompt Drift',
      opts: [
        { v: 'constrains', ok: true, bug: '' },
        { v: 'amplifies', ok: false, bug: '反例：明确的输出格式约束（constrains）模型漂移，不会放大（amplifies）它。' },
      ],
    },
    {
      from: 'Anecdotal Evidence',
      to: 'Universal Rule',
      opts: [
        { v: 'illustrates (does not prove)', ok: true, bug: '' },
        { v: 'proves', ok: false, bug: '反例：个案故事只能举例说明（illustrates），无法证明（proves）普遍规律。' },
      ],
    },
  ];

  R.register(
    'ch07-lang-edge-builder',
    {
      badge: 'Model Verification Lab · 语言关系动词串链台',
      title: 'Language Causal Edge Builder（语言关系动词串链台）',
      subtitle: 'Wire 4 Language edges with exact verbs and run the simulation to test whether your reasoning model holds up.',
    },
    (root, { h }) => {
      const picks = [1, 0, 1, 0];
      let ran = false;

      function draw() {
        root.innerHTML = '';
        const list = h('div', { class: 'ru-edge-list' });
        LANG_EDGES.forEach((slot, idx) => {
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
            '⚡ 运行语言模型推演 / Run Model Check'
          )
        );

        if (ran) {
          const bugs = LANG_EDGES.map((s, i) => s.opts[picks[i]]).filter((o) => !o.ok);
          if (bugs.length === 0) {
            root.appendChild(
              h(
                'div',
                { class: 'ru-callout tone-success' },
                h('strong', {}, '✅ 语言逻辑网闭合！'),
                h(
                  'div',
                  { style: { marginTop: '0.4rem', fontWeight: 700, fontSize: '0.92rem' } },
                  '"A sharp diagnostic question narrows the search space, a decisive counterexample falsifies a sweeping claim, a strict output schema constrains prompt drift, and anecdotal evidence illustrates without proving a universal rule."'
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
