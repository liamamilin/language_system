/* ==========================================================================
   RUToys — Chapter 9 (Relationship Toolbox) Cognitive-System-Building Toys
   1. ch09-boundary-trust-phase-lab (Contact / Boundary / Trust Repair Phase Lab)
   2. ch09-relationship-loop-sim    (6-Node Relational Dynamics SVG Simulator)
   3. ch09-rel-edge-builder         (Relationship Causal Verb Edge Builder)
   ========================================================================== */
(function (global) {
  'use strict';

  const R = global.RUToys;
  if (!R) return;

  R.register(
    'ch09-boundary-trust-phase-lab',
    {
      badge: 'Cognitive System Lab · 关系边界与信任相变实验',
      title: 'Boundary & Trust Repair Phase Lab（边界与信任修复相变实验室）',
      subtitle: 'Toggle 3 relational conditions—watch how the exact same partnership flips between Silent Resentment, Unrepaired Breach, Casual Contact, and Reciprocal Trust.',
    },
    (root, { h }) => {
      let boundaryExplicit = false;
      let followThrough = false;
      let mutualHistory = true;

      function draw() {
        root.innerHTML = '';
        root.appendChild(
          h(
            'div',
            { class: 'ru-panel' },
            h('h5', {}, '切换三个底层关系判据，观察关系状态如何跨过概念边界：'),
            h(
              'div',
              { class: 'ru-row' },
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${boundaryExplicit ? 'is-active' : ''}`,
                  onClick: () => {
                    boundaryExplicit = !boundaryExplicit;
                    draw();
                  },
                },
                boundaryExplicit ? '✅ 判据 1：时间/分工边界明确说清' : '❌ 判据 1：边界未言明（怕冷漠硬答应）'
              ),
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${followThrough ? 'is-active' : ''}`,
                  onClick: () => {
                    followThrough = !followThrough;
                    draw();
                  },
                },
                followThrough ? '✅ 判据 2：有持续兑现记录（Reliability）' : '❌ 判据 2：仅口头道歉、缺乏新兑现'
              ),
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${mutualHistory ? 'is-active' : ''}`,
                  onClick: () => {
                    mutualHistory = !mutualHistory;
                    draw();
                  },
                },
                mutualHistory ? '✅ 判据 3：有长期互惠共同历史' : '❌ 判据 3：仅有高频表面接触（Contact）'
              )
            )
          )
        );

        let phase = 'healthy';
        let title = '';
        let mech = '';
        let eng = '';
        let tone = 'tone-success';

        if (!boundaryExplicit) {
          phase = 'resent';
          title = '相变区 1：Unstated Boundary → Silent Resentment（未言明边界 → 暗生怨气）';
          mech = '你以为“不好意思拒绝”是在维护关系，实际是在用隐性透支换表面和谐——对方不知道底线在哪，反复越界直到某天情绪总爆发。';
          eng = '"An unstated time boundary invites repeated oversteps and silent resentment—stating the limit early protects the relationship."';
          tone = 'tone-danger';
        } else if (!followThrough) {
          phase = 'breach';
          title = '相变区 2：Incomplete Trust Repair（道歉已发生，可靠性未重建）';
          mech = '口头道歉只是启动（initiate）信任修复的第一步，不等于可靠性归位。此时在关键交付上保持审慎是理性边界，不是“小心眼”。';
          eng = '"The apology initiated trust repair, yet proven reliability still requires consistent follow-through before we expand scope."';
          tone = 'tone-warn';
        } else if (!mutualHistory) {
          phase = 'contact';
          title = '相变区 3：High Contact ≠ Deep Intimacy（高效协作 / 良性接触）';
          mech = '边界清晰、兑现可靠，但缺乏长期互惠历史——这是非常舒服的 Teamwork / Casual Contact，不必强求它变成深度情感亲密（Emotional Intimacy）。';
          eng = '"We have reliable teamwork and clear boundaries, even without deep emotional intimacy—and that arrangement works cleanly."';
          tone = '';
        } else {
          phase = 'healthy';
          title = '相变区 4：Reciprocal Bond & High Reliability（高可靠性互惠联结）';
          mech = '边界透明 + 兑现稳定 + 长期互惠。冲突出现时能直接运行 Constructive Conflict Resolution，而不会伤及关系地基。';
          eng = '"Explicit boundaries and proven reliability sustain a durable, reciprocal bond that handles candid critique cleanly."';
          tone = 'tone-success';
        }

        const states = [
          { k: 'resent', label: '1. Silent Resentment' },
          { k: 'breach', label: '2. Incomplete Repair' },
          { k: 'contact', label: '3. Reliable Teamwork' },
          { k: 'healthy', label: '4. Reciprocal Bond' },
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

  const REL_SCENARIOS = {
    unstated: {
      name: '🔥 反直觉螺旋：「怕伤感情不设边界」如何反而毁掉关系',
      steps: [
        {
          label: 'Step 1 · Unstated Limit',
          nodes: { bd: 15, co: 55, ex: 75, ms: 40, cf: 35, tr: 70 },
          edges: ['bd_co', 'co_ex'],
          summary: '周五晚 9 点怕显得冷漠勉强答应加班（Unstated Boundary 15%），周末彻底透支（Exhaustion 75%），却把不满咽回肚子里。',
          eng: '"Skipping an explicit time boundary turned a routine favor into silent weekend exhaustion."',
        },
        {
          label: 'Step 2 · Crossed Wires & Escalation',
          nodes: { bd: 15, co: 30, ex: 85, ms: 88, cf: 85, tr: 32 },
          edges: ['ex_ms', 'ms_cf', 'cf_tr'],
          summary: '周一对方发来一句简短的「收到」，积压的怨气瞬间把它翻译成冷漠与不尊重（Crossed Wires 88%），冲突爆发并直接打穿原有信任（Reliability 跌至 32%）。',
          eng: '"Accumulated resentment turned a terse text into crossed wires, escalating conflict and eroding reliability."',
        },
      ],
    },
    explicit: {
      name: '🛡️ 边界护航：提前说清时间边界 + 澄清误解',
      steps: [
        {
          label: 'Step 1 · Explicit Time Boundary',
          nodes: { bd: 92, co: 86, ex: 18, ms: 20, cf: 15, tr: 90 },
          edges: ['bd_co'],
          summary: '直接礼貌回复：「这不是拒绝，但我今晚下线了，周一上午 10 点给你看。」既守住恢复，又给出可预期的兑现时间。',
          eng: '"Stating an explicit time boundary with a Monday 10 AM commitment protected recovery and reliability simultaneously."',
        },
        {
          label: 'Step 2 · Clear Up Crossed Wires',
          nodes: { bd: 94, co: 92, ex: 15, ms: 12, cf: 12, tr: 95 },
          edges: ['bd_co', 'cf_tr'],
          summary: '遇到简短文字先发一句 Clarifying Question，2 分钟消除误解，长期协作信任度稳步攀升至 95%。',
          eng: '"A quick clarifying check cleared up crossed wires before conflict could escalate, strengthening long-term reliability."',
        },
      ],
    },
  };

  R.register(
    'ch09-relationship-loop-sim',
    {
      badge: 'System Network Sandbox · 关系动态 6 节点沙盘',
      title: 'Relationship Dynamics Simulator（关系动态 6 节点耦合沙盘）',
      subtitle: 'Watch why avoiding a small boundary today causes a much larger trust breach next week.',
    },
    (root, { h }) => {
      let scKey = 'unstated';
      let stepIdx = 0;

      function tone(k, val) {
        const badHigh = k === 'ex' || k === 'ms' || k === 'cf';
        const risk = badHigh ? val : 100 - val;
        if (risk >= 65) return { bg: 'rgba(220,38,38,0.16)', stroke: '#dc2626', text: '#dc2626' };
        if (risk >= 40) return { bg: 'rgba(217,119,6,0.16)', stroke: '#d97706', text: '#d97706' };
        return { bg: 'rgba(5,150,105,0.15)', stroke: '#059669', text: '#059669' };
      }

      function buildSVG(st) {
        const n = st.nodes;
        const active = new Set(st.edges);
        const defs = [
          { k: 'bd', label: 'Boundary Clarity', sub: `${n.bd}%`, x: 25, y: 24 },
          { k: 'co', label: 'Coordination', sub: `${n.co}%`, x: 225, y: 24 },
          { k: 'ex', label: 'Silent Resentment', sub: `${n.ex}%`, x: 425, y: 24 },
          { k: 'ms', label: 'Crossed Wires', sub: `${n.ms}%`, x: 425, y: 144 },
          { k: 'cf', label: 'Conflict Heat', sub: `${n.cf}%`, x: 225, y: 144 },
          { k: 'tr', label: 'Reliability/Trust', sub: `${n.tr}%`, x: 25, y: 144 },
        ];
        const edgeStyle = (id) =>
          active.has(id)
            ? `stroke="${scKey === 'explicit' ? '#059669' : '#dc2626'}" stroke-width="2.6" opacity="0.95"`
            : 'stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.55"';

        const boxes = defs
          .map((d) => {
            const c = tone(d.k, n[d.k]);
            return `<g><rect x="${d.x}" y="${d.y}" width="150" height="58" rx="10" fill="${c.bg}" stroke="${c.stroke}" stroke-width="2"/><text x="${d.x + 75}" y="${d.y + 24}" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">${d.label}</text><text x="${d.x + 75}" y="${d.y + 44}" text-anchor="middle" font-size="13" font-weight="800" fill="${c.text}">${d.sub}</text></g>`;
          })
          .join('');

        return `<svg viewBox="0 0 600 225" class="ru-net-svg" role="img" aria-label="Relationship Dynamics"><line x1="175" y1="53" x2="225" y2="53" ${edgeStyle('bd_co')}/><line x1="375" y1="53" x2="425" y2="53" ${edgeStyle('co_ex')}/><line x1="500" y1="82" x2="500" y2="144" ${edgeStyle('ex_ms')}/><line x1="425" y1="173" x2="375" y2="173" ${edgeStyle('ms_cf')}/><line x1="225" y1="173" x2="175" y2="173" ${edgeStyle('cf_tr')}/>${boxes}</svg>`;
      }

      function draw() {
        root.innerHTML = '';
        root.appendChild(
          h(
            'div',
            { class: 'ru-row' },
            Object.keys(REL_SCENARIOS).map((k) =>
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
                REL_SCENARIOS[k].name
              )
            )
          )
        );
        const sc = REL_SCENARIOS[scKey];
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
            { class: `ru-callout ${scKey === 'explicit' ? 'tone-success' : 'tone-danger'}` },
            h('div', {}, cur.summary),
            h('div', { style: { marginTop: '0.45rem', fontWeight: 700, fontSize: '0.92rem' } }, cur.eng)
          )
        );
      }

      draw();
    }
  );

  const REL_EDGES = [
    {
      from: 'Explicit Time Boundary',
      to: 'Silent Resentment',
      opts: [
        { v: 'prevents', ok: true, bug: '' },
        { v: 'creates', ok: false, bug: '反例：提前说清时间边界能预防（prevents）隐性怨气；憋着不说才会滋生怨气。' },
      ],
    },
    {
      from: 'Warm Verbal Apology',
      to: 'Trust Repair',
      opts: [
        { v: 'initiates (does not complete)', ok: true, bug: '' },
        { v: 'completes instantly', ok: false, bug: '反例：道歉只是启动（initiates）信任修复，只有后续持续兑现才能重建可靠性。' },
      ],
    },
    {
      from: 'Room-Wide Social Proof',
      to: 'Independent Evidence',
      opts: [
        { v: 'cannot replace', ok: true, bug: '' },
        { v: 'proves', ok: false, bug: '反例：满屋子人一起点头只是社会认同（Social Proof），绝不能替代（cannot replace）独立证据。' },
      ],
    },
    {
      from: 'Two-Minute Clarifying Call',
      to: 'Text-Based Crossed Wires',
      opts: [
        { v: 'clears up', ok: true, bug: '' },
        { v: 'proves bad faith', ok: false, bug: '反例：简短文字误解一通澄清就能解开（clears up），不应直接推定恶意。' },
      ],
    },
  ];

  R.register(
    'ch09-rel-edge-builder',
    {
      badge: 'Model Verification Lab · 关系因果串链台',
      title: 'Relationship Causal Edge Builder（关系动词串链台）',
      subtitle: 'Wire 4 interpersonal edges with exact verbs and stress-test your relational model.',
    },
    (root, { h }) => {
      const picks = [1, 1, 0, 0];
      let ran = false;

      function draw() {
        root.innerHTML = '';
        const list = h('div', { class: 'ru-edge-list' });
        REL_EDGES.forEach((slot, idx) => {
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
            '⚡ 运行关系模型推演 / Run Model Check'
          )
        );
        if (ran) {
          const bugs = REL_EDGES.map((s, i) => s.opts[picks[i]]).filter((o) => !o.ok);
          if (bugs.length === 0) {
            root.appendChild(
              h(
                'div',
                { class: 'ru-callout tone-success' },
                h('strong', {}, '✅ 关系逻辑网闭合！'),
                h(
                  'div',
                  { style: { marginTop: '0.4rem', fontWeight: 700, fontSize: '0.92rem' } },
                  '"An explicit time boundary prevents silent resentment, an apology initiates without completing trust repair, social proof cannot replace independent evidence, and a brief clarifying call clears up text-based crossed wires."'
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
