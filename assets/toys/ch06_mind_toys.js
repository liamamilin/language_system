/* ==========================================================================
   RUToys — Chapter 6 (Mind Toolbox) Cognitive-System-Building Language Toys
   1. ch06-wm-attention-phase-lab (Cognitive Bandwidth & Familiarity Illusion Phase Lab)
   2. ch06-mind-loop-sim          (6-Node Coupled Mind SVG Network Simulator)
   3. ch06-mind-edge-builder      (Mind Causal Verb Edge Builder & Falsifier)
   ========================================================================== */
(function (global) {
  'use strict';

  const R = global.RUToys;
  if (!R) return;

  /* ------------------------------------------------------------------------
     1. Cognitive Bandwidth & Learning Illusion Phase Lab
     ------------------------------------------------------------------------ */
  R.register(
    'ch06-wm-attention-phase-lab',
    {
      badge: 'Cognitive System Lab · 心智带宽与学习假象相变',
      title: 'Bandwidth & Learning Illusion Phase Lab（带宽与熟悉感假象相变实验）',
      subtitle: 'Drag 3 real cognitive parameters—watch how the exact same study/work session flips between Flow, Attention Residue, Working Memory Overflow, and Familiarity Illusion.',
    },
    (root, { h, slider }) => {
      let loops = 8; // open loops in head (1..12)
      let switches = 6; // context switches/hr (0..12)
      let recallRatio = 15; // % active recall vs passive rereading (0..100)

      const pills = h('div', { class: 'ru-phase-strip' });
      const out = h('div', { class: 'ru-callout' });

      function update() {
        let phase = 'flow';
        let title = '';
        let mech = '';
        let eng = '';
        let tone = 'tone-success';

        if (loops >= 7) {
          phase = 'wm';
          title = '相变区：Mind → Memory → Working Memory Overflow（工作记忆溢出）';
          mech = `脑内同时挂着 ${loops} 个未卸载的 Open Loops（超过工作记忆 ~4 块极限）。即使环境安静、你也不困，推理依然会卡死——唯一有效扰动是「卸载到纸面大纲（offload）」。`;
          eng = '"Holding too many unlogged open loops overloaded my working memory—offloading them onto a 3-line outline frees up reasoning immediately."';
          tone = 'tone-danger';
        } else if (switches >= 5) {
          phase = 'attn';
          title = '相变区：Mind → Attention → Attention Residue（注意力残留碎片化）';
          mech = `每小时 ${switches} 次上下文切换（Context Switching），每次切回文档后残留带宽仍在后台空转——这不是“智商掉线”，而是切换成本切碎了深层专注。`;
          eng = '"Frequent context switching leaves heavy attention residue, eroding deep focus even when my mental energy is full."';
          tone = 'tone-warn';
        } else if (recallRatio < 40) {
          phase = 'illusion';
          title = '相变区：Mind → Learning → Familiarity Illusion（熟悉感假象，非真正学会）';
          mech = `带宽很干净，但你的主动回忆/变式检验占比仅 ${recallRatio}%（主要在反复重读/划线）。文字越读越顺眼，却无法迁移到陌生问题——这叫 Familiarity Illusion。`;
          eng = '"Passive rereading created a comforting familiarity illusion—testing active recall on an unfamiliar variant immediately exposes the gap."';
          tone = 'tone-warn';
        } else {
          phase = 'flow';
          title = '相变区：Deep Focus + Active Transfer（高带宽真迁移态）';
          mech = `工作记忆轻盈（${loops} 块）、极低切换（${switches}/h）、高主动回忆比（${recallRatio}%）。此刻新概念才能真正改写你的 Mental Model。`;
          eng = '"With low extraneous cognitive load and active recall, new concepts genuinely update my mental model and transfer to novel cases."';
          tone = 'tone-success';
        }

        const states = [
          { k: 'wm', label: '1. Working Memory Overflow' },
          { k: 'attn', label: '2. Attention Residue' },
          { k: 'illusion', label: '3. Familiarity Illusion' },
          { k: 'flow', label: '4. Active Transfer' },
        ];
        pills.innerHTML = '';
        states.forEach((s) => {
          pills.appendChild(h('span', { class: `ru-phase-pill ${s.k === phase ? 'is-active' : ''}` }, s.label));
        });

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
          h('h5', {}, '拖动三个心智运行变量，观察系统如何跨越认知边界：'),
          slider({
            label: '变量 1 · 脑内未卸载待办数 / Unlogged Open Loops',
            min: 1,
            max: 12,
            step: 1,
            value: loops,
            onChange: (v) => {
              loops = v;
              update();
            },
          }),
          slider({
            label: '变量 2 · 每小时切屏次数 / Context Switches per Hour',
            min: 0,
            max: 12,
            step: 1,
            value: switches,
            unit: '/h',
            onChange: (v) => {
              switches = v;
              update();
            },
          }),
          slider({
            label: '变量 3 · 主动回忆与变式检验占比 / Active Recall vs. Rereading',
            min: 0,
            max: 100,
            step: 5,
            value: recallRatio,
            unit: '%',
            onChange: (v) => {
              recallRatio = v;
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

  /* ------------------------------------------------------------------------
     2. Mind 6-Node Coupled SVG Network Simulator
     ------------------------------------------------------------------------ */
  const MIND_SCENARIOS = {
    review: {
      name: '🔥 反直觉回路：一条直白评审意见如何锁死学习能力',
      steps: [
        {
          label: 'Step 1 · Threat Framing',
          nodes: { fr: 85, at: 72, em: 76, cb: 45, sn: 35, fu: 55 },
          edges: ['fr_at', 'at_em'],
          summary: '一条尖锐的代码/文稿评审意见刚落地，Threat Framing（威胁框架）先于理性分析启动，瞬间把注意力锁死在对方的语气而非技术问题上，触发防御情绪。',
          eng: '"Threat framing locked attention onto tone and triggered instant defensiveness before I even evaluated the critique."',
        },
        {
          label: 'Step 2 · Confirmation Bias',
          nodes: { fr: 88, at: 85, em: 84, cb: 88, sn: 62, fu: 25 },
          edges: ['fr_at', 'at_em', 'em_cb', 'cb_sn'],
          summary: '在防御情绪驱动下，Confirmation Bias（确认偏误）开始专门搜集“评审人也不完美”的证据，同时把一次局部报错泛化成「我根本不擅长这类工作」的自我叙事。',
          eng: '"Under defensiveness, I fell prey to confirmation bias and let one rough review harden into a limiting self-narrative."',
        },
        {
          label: 'Step 3 · Feedback Blocked',
          nodes: { fr: 90, at: 88, em: 86, cb: 90, sn: 92, fu: 10 },
          edges: ['em_cb', 'cb_sn', 'sn_fu', 'fu_fr'],
          summary: '闭环锁死：固化的 Self-narrative 直接阻断了 Feedback Utilization（10%），并反过来把下一次评审继续预设为威胁（Threat Framing）——能力停滞不是因为笨，而是回路锁死了。',
          eng: '"An outdated self-narrative blocked feedback utilization and looped straight back into threat framing on the next draft."',
        },
      ],
    },
    reframe: {
      name: '🧭 破局回路：用 Meta-cognition + Reframing 截断内耗链',
      steps: [
        {
          label: 'Step 1 · Notice State',
          nodes: { fr: 55, at: 45, em: 50, cb: 35, sn: 30, fu: 65 },
          edges: ['fr_at'],
          summary: 'Meta-cognition（元认知）在 5 秒内捕捉到「我正进入防御框架」，先暂停 2 分钟做认知重评（Cognitive Reappraisal），不急着回复。',
          eng: '"Real-time meta-cognition caught my threat framing early, letting me pause before reacting."',
        },
        {
          label: 'Step 2 · Check Bias',
          nodes: { fr: 25, at: 22, em: 24, cb: 20, sn: 20, fu: 82 },
          edges: ['em_cb', 'sn_fu'],
          summary: '把批评重框为「免费排错数据（error feedback）」，主动寻找反例校准 Mental Model，自我叙事不被触发。',
          eng: '"Reframing the critique as calibration data neutralized confirmation bias and kept my self-narrative intact."',
        },
        {
          label: 'Step 3 · Model Updated',
          nodes: { fr: 15, at: 15, em: 15, cb: 12, sn: 12, fu: 95 },
          edges: ['sn_fu'],
          summary: '全网转绿：Feedback Utilization 升至 95%，旧心智模型完成升级，下一次面对更难的变式也能平滑迁移。',
          eng: '"High feedback utilization updated my mental model cleanly—turning one sharp critique into lasting skill gain."',
        },
      ],
    },
  };

  R.register(
    'ch06-mind-loop-sim',
    {
      badge: 'System Network Sandbox · 心智 6 节点耦合沙盘',
      title: 'Mind Coupled Cognitive Loop（心智 6 节点耦合回路沙盘）',
      subtitle: 'Watch how Framing, Attention, Emotion, Bias, Self-narrative, and Feedback Utilization interlock into either a self-locking spiral or a calibration loop.',
    },
    (root, { h }) => {
      let scKey = 'review';
      let stepIdx = 0;

      function nodeTone(key, val) {
        const goodHigh = key === 'fu';
        const risk = goodHigh ? 100 - val : val;
        if (risk >= 65) return { bg: 'rgba(220,38,38,0.16)', stroke: '#dc2626', text: '#dc2626' };
        if (risk >= 40) return { bg: 'rgba(217,119,6,0.16)', stroke: '#d97706', text: '#d97706' };
        return { bg: 'rgba(5,150,105,0.15)', stroke: '#059669', text: '#059669' };
      }

      function buildSVG(st) {
        const n = st.nodes;
        const active = new Set(st.edges);
        const defs = [
          { k: 'fr', label: 'Threat Framing', sub: `${n.fr}%`, x: 25, y: 24 },
          { k: 'at', label: 'Attention Lock', sub: `${n.at}%`, x: 225, y: 24 },
          { k: 'em', label: 'Defensiveness', sub: `${n.em}%`, x: 425, y: 24 },
          { k: 'cb', label: 'Confirmation Bias', sub: `${n.cb}%`, x: 425, y: 144 },
          { k: 'sn', label: 'Self-narrative', sub: `${n.sn}%`, x: 225, y: 144 },
          { k: 'fu', label: 'Feedback Use', sub: `${n.fu}%`, x: 25, y: 144 },
        ];
        const edgeStyle = (id) =>
          active.has(id)
            ? 'stroke="#dc2626" stroke-width="2.6" opacity="0.95"'
            : 'stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.55"';

        const boxes = defs
          .map((d) => {
            const c = nodeTone(d.k, n[d.k]);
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
          <svg viewBox="0 0 600 225" class="ru-net-svg" role="img" aria-label="Mind Coupled Loop">
            <defs>
              <marker id="m-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
              </marker>
              <marker id="m-arr-hot" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
              </marker>
            </defs>
            <line x1="175" y1="53" x2="221" y2="53" ${edgeStyle('fr_at')} marker-end="url(#${active.has('fr_at') ? 'm-arr-hot' : 'm-arr'})"/>
            <text x="198" y="45" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75">steers</text>
            <line x1="375" y1="53" x2="421" y2="53" ${edgeStyle('at_em')} marker-end="url(#${active.has('at_em') ? 'm-arr-hot' : 'm-arr'})"/>
            <text x="398" y="45" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75">triggers</text>
            <line x1="500" y1="82" x2="500" y2="140" ${edgeStyle('em_cb')} marker-end="url(#${active.has('em_cb') ? 'm-arr-hot' : 'm-arr'})"/>
            <text x="530" y="114" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75">fuels</text>
            <line x1="425" y1="173" x2="379" y2="173" ${edgeStyle('cb_sn')} marker-end="url(#${active.has('cb_sn') ? 'm-arr-hot' : 'm-arr'})"/>
            <text x="402" y="165" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75">hardens</text>
            <line x1="225" y1="173" x2="179" y2="173" ${edgeStyle('sn_fu')} marker-end="url(#${active.has('sn_fu') ? 'm-arr-hot' : 'm-arr'})"/>
            <text x="202" y="165" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75">blocks</text>
            <line x1="100" y1="144" x2="100" y2="86" ${edgeStyle('fu_fr')} marker-end="url(#${active.has('fu_fr') ? 'm-arr-hot' : 'm-arr'})"/>
            <text x="64" y="116" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75">reinforces</text>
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
            Object.keys(MIND_SCENARIOS).map((k) =>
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
                MIND_SCENARIOS[k].name
              )
            )
          )
        );

        const sc = MIND_SCENARIOS[scKey];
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
            { class: `ru-callout ${scKey === 'reframe' ? 'tone-success' : stepIdx === 2 ? 'tone-danger' : 'tone-warn'}` },
            h('div', {}, cur.summary),
            h('div', { style: { marginTop: '0.45rem', fontWeight: 700, fontSize: '0.92rem' } }, cur.eng)
          )
        );
        root.appendChild(
          h(
            'button',
            {
              type: 'button',
              class: 'ru-btn ru-btn-primary',
              onClick: () => {
                stepIdx = (stepIdx + 1) % sc.steps.length;
                draw();
              },
            },
            stepIdx < 2 ? '推进下一传导阶段 →' : '🔄 回到 Step 1'
          )
        );
      }

      draw();
    }
  );

  /* ------------------------------------------------------------------------
     3. Mind Causal Edge Builder
     ------------------------------------------------------------------------ */
  const MIND_EDGES = [
    {
      from: 'Unlogged Open Loops',
      to: 'Working Memory',
      opts: [
        { v: 'overload', ok: true, bug: '' },
        { v: 'expand', ok: false, bug: '反例：未卸载的待办不会「扩大 (expand)」工作记忆，反而会撑爆 ~4 块的有限缓存（overload）。' },
      ],
    },
    {
      from: 'Passive Rereading',
      to: 'Familiarity Illusion',
      opts: [
        { v: 'creates', ok: true, bug: '' },
        { v: 'shatters', ok: false, bug: '反例：被动重读只会制造（creates）熟悉感假象；只有主动回忆和陌生变式才会打破（shatters）它。' },
      ],
    },
    {
      from: 'Active Recall + Counterexamples',
      to: 'Mental Model',
      opts: [
        { v: 'calibrates', ok: true, bug: '' },
        { v: 'freezes', ok: false, bug: '反例：主动回忆与反例用来校准更新（calibrates）心智模型，而非将其冻结（freezes）。' },
      ],
    },
    {
      from: 'Unchecked Self-narrative',
      to: 'Feedback Utilization',
      opts: [
        { v: 'blocks', ok: true, bug: '' },
        { v: 'accelerates', ok: false, bug: '反例：固化的自我叙事会把报错当成个人定罪，直接阻断（blocks）反馈利用。' },
      ],
    },
  ];

  R.register(
    'ch06-mind-edge-builder',
    {
      badge: 'Model Verification Lab · 心智因果串链台',
      title: 'Mind Causal Edge Builder（心智关系动词串链台）',
      subtitle: 'Wire 4 Mind causal edges with exact English verbs and run the simulation to expose model contradictions.',
    },
    (root, { h }) => {
      const picks = [1, 1, 0, 0];
      let ran = false;

      function draw() {
        root.innerHTML = '';
        const list = h('div', { class: 'ru-edge-list' });
        MIND_EDGES.forEach((slot, idx) => {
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
            '⚡ 运行心智模型推演 / Run Model Check'
          )
        );

        if (ran) {
          const bugs = MIND_EDGES.map((s, i) => s.opts[picks[i]]).filter((o) => !o.ok);
          if (bugs.length === 0) {
            root.appendChild(
              h(
                'div',
                { class: 'ru-callout tone-success' },
                h('strong', {}, '✅ 心智网络闭合！'),
                h(
                  'div',
                  { style: { marginTop: '0.4rem', fontWeight: 700, fontSize: '0.92rem' } },
                  '"Unlogged open loops overload working memory; passive rereading creates a familiarity illusion, whereas active recall calibrates your mental model—unless an unchecked self-narrative blocks feedback utilization."'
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
