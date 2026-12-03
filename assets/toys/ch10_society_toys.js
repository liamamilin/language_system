/* ==========================================================================
   RUToys — Chapter 10 (Society Toolbox) Cognitive-System-Building Toys
   1. ch10-structure-phase-lab (Quality vs Platform Rule vs Market vs Norm Phase Lab)
   2. ch10-society-network-sim (6-Node Structural Leverage SVG Simulator)
   3. ch10-soc-edge-builder    (Society Causal Verb Edge Builder)
   ========================================================================== */
(function (global) {
  'use strict';

  const R = global.RUToys;
  if (!R) return;

  R.register(
    'ch10-structure-phase-lab',
    {
      badge: 'Cognitive System Lab · 结构归因相变实验室',
      title: 'Craft Quality vs. Structure Phase Lab（作品质量 vs 社会结构相变实验）',
      subtitle: 'Keep Craft Quality high at 90%—toggle Platform Rule Fit, Market Scarcity, and Social Norm Pressure to see why external results diverge wildly from personal worth.',
    },
    (root, { h, meter }) => {
      let platformFit = false;
      let marketScarce = false;
      let normAligned = false;

      function draw() {
        root.innerHTML = '';
        root.appendChild(
          h(
            'div',
            { class: 'ru-panel' },
            h('h5', {}, '固定参数：你的作品/能力本身质量标准恒定为 90%。切换三个外部社会结构变量：'),
            h(
              'div',
              { class: 'ru-row' },
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${platformFit ? 'is-active' : ''}`,
                  onClick: () => {
                    platformFit = !platformFit;
                    draw();
                  },
                },
                platformFit ? '✅ 结构 1：契合当前 Platform Rule 分发机制' : '❌ 结构 1：被不透明算法限流（Platform Rule 变动）'
              ),
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${marketScarce ? 'is-active' : ''}`,
                  onClick: () => {
                    marketScarce = !marketScarce;
                    draw();
                  },
                },
                marketScarce ? '✅ 结构 2：处于高稀缺 Labor Market 赛道' : '❌ 结构 2：处于高度饱和赛道（Skill Scarcity 低）'
              ),
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${normAligned ? 'is-active' : ''}`,
                  onClick: () => {
                    normAligned = !normAligned;
                    draw();
                  },
                },
                normAligned ? '✅ 结构 3：符合同龄人 Social Norm 模板' : '❌ 结构 3：走非传统路线（偏离 Social Norm）'
              )
            )
          )
        );

        const views = platformFit ? 92 : 16;
        const pay = marketScarce ? 90 : 34;
        root.appendChild(
          h(
            'div',
            { class: 'ru-grid-3' },
            meter({ label: '内在质量标准 / Quality Standard', value: 90, tone: 'success' }),
            meter({ label: '平台曝光 / Feed Reach', value: views, tone: platformFit ? 'teal' : 'danger' }),
            meter({ label: '市场定价 / Market Pay', value: pay, tone: marketScarce ? 'accent' : 'warn' })
          )
        );

        let phase = 'aligned';
        let title = '';
        let mech = '';
        let eng = '';
        let tone = 'tone-success';

        if (!platformFit) {
          phase = 'throttled';
          title = '相变区 1：High Craft, Throttled Reach（高质量却低阅读 ≠ 写得烂）';
          mech = '质量始终是 90%，仅仅因为平台规则不匹配，曝光跌到 16%。如果没有 Society 语言，读者会立刻把低阅读坍缩成「我想法没价值」。';
          eng = '"An opaque platform rule throttled feed reach—separate algorithmic distribution from your quality standard."';
          tone = 'tone-danger';
        } else if (!marketScarce) {
          phase = 'saturated';
          title = '相变区 2：High Skill, Saturated Market（高能力低定价 ≠ 个人无价值）';
          mech = '劳动力市场按「供需稀缺度」定价，而不是按「努力程度或人格高尚度」定价。看懂 Labor Market 后，动作是重新定位而非自我贬低。';
          eng = '"The labor market prices skill scarcity and timing, not intrinsic human worth—reposition toward higher-leverage intersections."';
          tone = 'tone-warn';
        } else if (!normAligned) {
          phase = 'norm';
          title = '相变区 3：Strong Trajectory, Unwritten Norm Friction（路线健康但偏离社会剧本）';
          mech = '质量、分发、市场定价全绿，唯一让你焦虑的只是同龄人的「未成文社会规范（Unwritten Social Norm）」。点破它，羞耻感瞬间消散。';
          eng = '"That pressure comes from an inherited social norm, not a flaw in my actual career path."';
          tone = '';
        } else {
          phase = 'aligned';
          title = '相变区 4：Craft + Structure Compounding（质量与结构共振）';
          mech = '个人手艺与平台生态、市场稀缺度同频共振，单位努力获得最高杠杆回报。';
          eng = '"High craft aligned with market scarcity and direct distribution channels turns consistent work into compounding leverage."';
          tone = 'tone-success';
        }

        const states = [
          { k: 'throttled', label: '1. Platform Throttled' },
          { k: 'saturated', label: '2. Saturated Market' },
          { k: 'norm', label: '3. Social Norm Friction' },
          { k: 'aligned', label: '4. Structural Resonance' },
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

  const SOC_SCENARIOS = {
    algo: {
      name: '📉 脆弱结构：全部押注单一平台算法（Algorithm-Dependent）',
      steps: [
        {
          label: 'Year 1 · Feed Boom',
          nodes: { pr: 85, dr: 88, lm: 65, cp: 55, og: 40, ow: 12 },
          edges: ['pr_dr', 'dr_lm'],
          summary: '算法顺风期曝光很高（88%），但全部读者都留在平台黑箱里，Direct Ownership 只有 12%。',
          eng: '"Feed reach looks strong, yet zero direct ownership leaves the entire audience exposed to platform rules."',
        },
        {
          label: 'Year 2 · Rule Shift',
          nodes: { pr: 20, dr: 18, lm: 35, cp: 32, og: 30, ow: 12 },
          edges: ['pr_dr', 'dr_lm', 'lm_cp'],
          summary: '平台规则一夜改动，曝光腰斩至 18%，你的作品集和议价权同时失声——不是能力退步，而是依赖了不可控的分发规则。',
          eng: '"One opaque platform rule shift erased feed reach overnight because no direct channel existed."',
        },
      ],
    },
    owned: {
      name: '🏰 抗脆弱结构：公开作品集 + 直接触达渠道（Direct Ownership）',
      steps: [
        {
          label: 'Year 1 · Portfolio + Newsletter',
          nodes: { pr: 60, dr: 68, lm: 78, cp: 82, og: 75, ow: 85 },
          edges: ['ow_dr', 'dr_lm', 'lm_cp'],
          summary: '把平台当引流入口，把核心读者沉淀到直接拥有的网站/邮件列表（Direct Ownership 85%），作品集在成熟开发者生态里持续积累。',
          eng: '"Direct ownership hedges against platform volatility while a public portfolio strengthens labor-market signaling."',
        },
        {
          label: 'Year 2 · Compounding Career Path',
          nodes: { pr: 30, dr: 82, lm: 92, cp: 95, og: 88, ow: 94 },
          edges: ['ow_dr', 'dr_lm', 'lm_cp'],
          summary: '即便平台规则突然限流（30%），直接触达渠道与公开作品集依然把你的 Career Path 和市场议价权稳稳托在 92%+。',
          eng: '"Even when platform rules tighten, direct ownership and portable skills keep a career path resilient."',
        },
      ],
    },
  };

  R.register(
    'ch10-society-network-sim',
    {
      badge: 'System Network Sandbox · 社会结构 6 节点沙盘',
      title: 'Structural Leverage Simulator（社会结构 6 节点杠杆沙盘）',
      subtitle: 'Compare an algorithm-dependent feed trap against a direct-ownership + portable-portfolio career structure.',
    },
    (root, { h }) => {
      let scKey = 'algo';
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
          { k: 'pr', label: 'Platform Rule', sub: `${n.pr}%`, x: 25, y: 24 },
          { k: 'dr', label: 'Distribution Reach', sub: `${n.dr}%`, x: 225, y: 24 },
          { k: 'lm', label: 'Labor Market Signal', sub: `${n.lm}%`, x: 425, y: 24 },
          { k: 'cp', label: 'Career Path', sub: `${n.cp}%`, x: 425, y: 144 },
          { k: 'og', label: 'Org Leverage', sub: `${n.og}%`, x: 225, y: 144 },
          { k: 'ow', label: 'Direct Ownership', sub: `${n.ow}%`, x: 25, y: 144 },
        ];
        const edgeStyle = (id) =>
          active.has(id)
            ? `stroke="${scKey === 'owned' ? '#059669' : '#dc2626'}" stroke-width="2.6" opacity="0.95"`
            : 'stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.55"';

        const boxes = defs
          .map((d) => {
            const c = tone(n[d.k]);
            return `<g><rect x="${d.x}" y="${d.y}" width="150" height="58" rx="10" fill="${c.bg}" stroke="${c.stroke}" stroke-width="2"/><text x="${d.x + 75}" y="${d.y + 24}" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">${d.label}</text><text x="${d.x + 75}" y="${d.y + 44}" text-anchor="middle" font-size="13" font-weight="800" fill="${c.text}">${d.sub}</text></g>`;
          })
          .join('');

        return `<svg viewBox="0 0 600 225" class="ru-net-svg" role="img" aria-label="Society Leverage Network"><line x1="175" y1="53" x2="225" y2="53" ${edgeStyle('pr_dr')}/><line x1="375" y1="53" x2="425" y2="53" ${edgeStyle('dr_lm')}/><line x1="500" y1="82" x2="500" y2="144" ${edgeStyle('lm_cp')}/><line x1="175" y1="173" x2="225" y2="173" ${edgeStyle('ow_dr')}/><line x1="175" y1="155" x2="225" y2="70" ${edgeStyle('ow_dr')}/>${boxes}</svg>`;
      }

      function draw() {
        root.innerHTML = '';
        root.appendChild(
          h(
            'div',
            { class: 'ru-row' },
            Object.keys(SOC_SCENARIOS).map((k) =>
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
                SOC_SCENARIOS[k].name
              )
            )
          )
        );
        const sc = SOC_SCENARIOS[scKey];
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
            { class: `ru-callout ${scKey === 'owned' ? 'tone-success' : 'tone-danger'}` },
            h('div', {}, cur.summary),
            h('div', { style: { marginTop: '0.45rem', fontWeight: 700, fontSize: '0.92rem' } }, cur.eng)
          )
        );
      }

      draw();
    }
  );

  const SOC_EDGES = [
    {
      from: 'Opaque Platform Rule',
      to: 'Feed Reach',
      opts: [
        { v: 'throttles (does not judge quality)', ok: true, bug: '' },
        { v: 'measures intrinsic quality', ok: false, bug: '反例：平台算法只调节分发流量（throttles/amplifies），从不客观衡量内容本身的质量标准。' },
      ],
    },
    {
      from: 'Labor Market',
      to: 'Skill Scarcity',
      opts: [
        { v: 'prices', ok: true, bug: '' },
        { v: 'defines human worth by', ok: false, bug: '反例：劳动力市场按供需稀缺度定价（prices），绝不定义人的内在价值。' },
      ],
    },
    {
      from: 'Direct Ownership (Newsletter / Site)',
      to: 'Platform Volatility',
      opts: [
        { v: 'hedges against', ok: true, bug: '' },
        { v: 'amplifies', ok: false, bug: '反例：直接拥有的读者渠道能对冲（hedges against）平台算法波动，而不是放大风险。' },
      ],
    },
    {
      from: 'Unwritten Social Norm',
      to: 'Statutory Legal Rule',
      opts: [
        { v: 'is optional unlike', ok: true, bug: '' },
        { v: 'is legally binding like', ok: false, bug: '反例：社会规范只是未成文习惯，可审视可退出（optional），不同于具有强制力的法律规则。' },
      ],
    },
  ];

  R.register(
    'ch10-soc-edge-builder',
    {
      badge: 'Model Verification Lab · 社会结构因果串链台',
      title: 'Society Causal Edge Builder（社会结构动词串链台）',
      subtitle: 'Wire 4 structural edges with exact verbs and verify your macro model.',
    },
    (root, { h }) => {
      const picks = [1, 0, 1, 0];
      let ran = false;

      function draw() {
        root.innerHTML = '';
        const list = h('div', { class: 'ru-edge-list' });
        SOC_EDGES.forEach((slot, idx) => {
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
            '⚡ 运行结构模型推演 / Run Model Check'
          )
        );
        if (ran) {
          const bugs = SOC_EDGES.map((s, i) => s.opts[picks[i]]).filter((o) => !o.ok);
          if (bugs.length === 0) {
            root.appendChild(
              h(
                'div',
                { class: 'ru-callout tone-success' },
                h('strong', {}, '✅ 社会结构网闭合！'),
                h(
                  'div',
                  { style: { marginTop: '0.4rem', fontWeight: 700, fontSize: '0.92rem' } },
                  '"An opaque platform rule throttles feed reach without judging craft, the labor market prices skill scarcity, direct ownership hedges against platform volatility, and an unwritten social norm stays optional unlike a statutory legal rule."'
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
