/* ==========================================================================
   RUToys — Chapter 5 (Body Toolbox) Cognitive-System-Building Language Toys
   1. ch05-boundary-phase-lab   (Boundary Phase Transitions: Body↔Mind & Signal↔Symptom)
   2. ch05-coupled-network-sim  (3-Day Coupled Body RU Network Simulator w/ SVG Graph)
   3. ch05-causal-edge-builder  (Causal Verb Edge Builder — run & falsify your own model)
   ========================================================================== */
(function (global) {
  'use strict';

  const R = global.RUToys;
  if (!R) return;

  /* ------------------------------------------------------------------------
     1. Concept Boundary Phase Lab（概念边界相变实验室）
        Tab A: Diagnostic Perturbation — Body (Mental Energy) vs Mind (Attention / WM)
        Tab B: Classification Phase Shift — Body Signal → Physical Fatigue → Pain Signal → Symptom
     ------------------------------------------------------------------------ */
  R.register(
    'ch05-boundary-phase-lab',
    {
      badge: 'Cognitive System Lab · 概念边界相变实验',
      title: 'Concept Boundary Phase Lab（概念边界相变实验室）',
      subtitle: 'Manipulate the real distinguishing criteria—watch the exact same phenomenon cross boundary lines into a different RU Container.',
    },
    (root, { h, slider }) => {
      let tab = 'signal'; // 'signal' | 'bodymind'

      // Tab B state (Signal → Fatigue → Pain → Symptom)
      let days = 2;
      let sharpness = 25; // 0 diffuse bilateral -> 100 sharp pinpoint
      let restEffect = 20; // 0 clears with rest -> 100 persists/worsens

      // Tab A state (Body Mental Energy vs Mind Attention vs Mind Working Memory)
      let sleepOk = true; // 8h vs 5h x 3 nights
      let tabsClosed = false; // 15 tabs vs 1 tab
      let loopsOffloaded = false; // 12 open loops in head vs 3-line outline

      function draw() {
        root.innerHTML = '';

        // Tab switcher
        root.appendChild(
          h(
            'div',
            { class: 'ru-step-dots' },
            h(
              'button',
              {
                type: 'button',
                class: `ru-step-dot ${tab === 'signal' ? 'is-current' : ''}`,
                onClick: () => {
                  tab = 'signal';
                  draw();
                },
              },
              '实验 A：Body Signal → Fatigue → Pain → Symptom 相变'
            ),
            h(
              'button',
              {
                type: 'button',
                class: `ru-step-dot ${tab === 'bodymind' ? 'is-current' : ''}`,
                onClick: () => {
                  tab = 'bodymind';
                  draw();
                },
              },
              '实验 B：Body (Mental Energy) vs Mind (Attention / WM) 扰动诊断'
            )
          )
        );

        if (tab === 'signal') {
          drawSignalPhase();
        } else {
          drawBodyMindPhase();
        }
      }

      function drawSignalPhase() {
        const outBox = h('div', { class: 'ru-callout' });
        const pillsRow = h('div', { class: 'ru-phase-strip' });

        function renderPhase() {
          let zone = 'signal';
          let title = '';
          let rule = '';
          let eng = '';
          let tone = '';

          if (days >= 7 && restEffect >= 55) {
            zone = 'symptom';
            title = 'Body → Health → Symptom（持续性临床症状）';
            rule = `触发相变判据：持续 ${days} 天且休息后无缓解（Persistence + Non-recovery）。已越过日常自我调节边界，必须客观记录并寻求专业医疗评估。`;
            eng = '"Because this mild dizziness has persisted for over a week despite rest, it is a persistent symptom—not ordinary fatigue—and needs clinical evaluation."';
            tone = 'tone-danger';
          } else if (sharpness >= 65) {
            zone = 'pain';
            title = 'Body → Fatigue & Pain → Pain Signal（局部警示疼痛）';
            rule = `触发相变判据：定位高度集中/尖锐（Sharpness ${sharpness}%）。区别于双侧弥散酸胀，这是保护性止损警报，禁止硬扛。`;
            eng = '"A sharp, localized pain signal flares up every time I reach overhead—I need to heed it and inspect form instead of pushing through."';
            tone = 'tone-warn';
          } else if (days >= 2 && restEffect < 55 && sharpness < 65) {
            zone = 'fatigue';
            title = 'Body → Fatigue & Pain → Physical Fatigue（正常负荷后恢复疲劳）';
            rule = `触发相变判据：弥散分布（Sharpness ${sharpness}%）+ 休息后可缓解（Rest resistance ${restEffect}%）。属于正常恢复需求，而非损伤或临床症状。`;
            eng = '"This bilateral muscle soreness is normal physical fatigue after load—light walking and recovery will clear it."';
            tone = 'tone-success';
          } else {
            zone = 'signal';
            title = 'Body → Sensation → Body Signal（瞬时原始躯体信号）';
            rule = `触发相变判据：短时（${days} 天）、低尖锐度、休息/调整即缓解。这是大脑叙事之前到达的一手状态提示（如饥饿、耸肩、呼吸变浅）。`;
            eng = '"I caught a subtle body signal—jaw tension and shallow breathing—telling me to pause before pressure spikes."';
            tone = '';
          }

          const zones = [
            { k: 'signal', label: '1. Body Signal' },
            { k: 'fatigue', label: '2. Physical Fatigue' },
            { k: 'pain', label: '3. Pain Signal' },
            { k: 'symptom', label: '4. Clinical Symptom' },
          ];
          pillsRow.innerHTML = '';
          zones.forEach((z) => {
            pillsRow.appendChild(
              h('span', { class: `ru-phase-pill ${z.k === zone ? 'is-active' : ''}` }, z.label)
            );
          });

          outBox.className = `ru-callout ${tone}`;
          outBox.innerHTML = '';
          outBox.appendChild(h('strong', {}, title));
          outBox.appendChild(h('div', { style: { marginTop: '0.35rem', fontSize: '0.86rem' } }, rule));
          outBox.appendChild(h('div', { style: { marginTop: '0.4rem', fontWeight: 700, fontSize: '0.92rem' } }, `Callable English: ${eng}`));
        }

        const controls = h(
          'div',
          { class: 'ru-panel' },
          h('h5', {}, '拖动三个底层分类判据，观察同一躯体不适如何跨过概念边界：'),
          slider({
            label: '判据 1 · 持续天数 / Persistence (Days)',
            min: 1,
            max: 14,
            step: 1,
            value: days,
            unit: 'd',
            onChange: (v) => {
              days = v;
              renderPhase();
            },
          }),
          slider({
            label: '判据 2 · 局部尖锐度 / Localization (0 = 双侧弥散酸胀, 100 = 单点尖锐刺痛)',
            min: 0,
            max: 100,
            step: 5,
            value: sharpness,
            unit: '%',
            onChange: (v) => {
              sharpness = v;
              renderPhase();
            },
          }),
          slider({
            label: '判据 3 · 休息后顽固度 / Resistance to Rest (0 = 休息即缓解, 100 = 休息仍持续/加重)',
            min: 0,
            max: 100,
            step: 5,
            value: restEffect,
            unit: '%',
            onChange: (v) => {
              restEffect = v;
              renderPhase();
            },
          })
        );

        root.appendChild(controls);
        root.appendChild(pillsRow);
        root.appendChild(outBox);
        renderPhase();
      }

      function drawBodyMindPhase() {
        root.appendChild(
          h(
            'div',
            { class: 'ru-panel' },
            h('h5', {}, '面对同一句「我脑子转不动了」，用 3 个扰动实验测出它到底属于 Body 还是 Mind：'),
            h(
              'div',
              { class: 'ru-row' },
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${sleepOk ? 'is-active' : ''}`,
                  onClick: () => {
                    sleepOk = !sleepOk;
                    draw();
                  },
                },
                sleepOk ? '✅ 硬件底盘：近 3 晚睡够 8h' : '⚠️ 硬件底盘：连续 3 晚仅睡 5h'
              ),
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${tabsClosed ? 'is-active' : ''}`,
                  onClick: () => {
                    tabsClosed = !tabsClosed;
                    draw();
                  },
                },
                tabsClosed ? '✅ 扰动 1：已关闭 15 个干扰标签' : '❌ 扰动 1：15 个标签 + 弹窗持续轰炸'
              ),
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${loopsOffloaded ? 'is-active' : ''}`,
                  onClick: () => {
                    loopsOffloaded = !loopsOffloaded;
                    draw();
                  },
                },
                loopsOffloaded ? '✅ 扰动 2：已把 12 个待办卸载到纸面大纲' : '❌ 扰动 2：12 个未闭环约束全塞在脑子里'
              )
            )
          )
        );

        let diag = '';
        let why = '';
        let eng = '';
        let tone = '';

        if (!sleepOk && tabsClosed && loopsOffloaded) {
          diag = '确诊主域：Body → Energy → Mental Energy（纯粹的生理脑力赤字）';
          why = '关键证明：即使你关掉了所有干扰标签、也把任务卸载到了纸面，清晰度依然没有恢复——证明瓶颈在硬件燃料（Sleep Debt → Mental Energy），而非 Mind 技巧。';
          eng = '"Even in a quiet room with a clean outline, brain fog lingers—this is depleted mental energy from sleep debt, not a focus trick problem."';
          tone = 'tone-danger';
        } else if (!sleepOk && (!tabsClosed || !loopsOffloaded)) {
          diag = '双域叠加：Body (Mental Energy) + Mind (Attention / Working Memory)';
          why = '当硬件燃料见底时，干扰标签和未卸载的待办会把残余带宽瞬间打穿。先用扰动实验隔离变量，再决定先补觉还是先清理环境。';
          eng = '"Mounting sleep debt drained my mental energy, while open tabs and unlogged loops are overloading what little working memory remains."';
          tone = 'tone-warn';
        } else if (sleepOk && !tabsClosed) {
          diag = '确诊主域：Mind → Attention → Distraction（非 Body 问题！）';
          why = '关键证明：生理底盘完全健康，只要切掉外部干扰源，专注力就会立刻回归——把这种状态叫「我精力不足」就是典型的跨域误判。';
          eng = '"My mental energy is fine—frequent pings are leaving attention residue. Closing extra tabs restores focus immediately."';
          tone = '';
        } else if (sleepOk && tabsClosed && !loopsOffloaded) {
          diag = '确诊主域：Mind → Memory → Working Memory（工作记忆过载）';
          why = '关键证明：既不缺觉也没分心，但大脑仍觉得「一团浆糊」——因为工作记忆一次只能装 4 个块，把 12 个约束卸载到纸面立刻通透。';
          eng = '"I am neither tired nor distracted—holding twelve open loops overloaded my working memory. Offloading them onto a quick outline clears the fog."';
          tone = '';
        } else {
          diag = '三项全绿：Body → Energy Pacing → Peak Window（黄金峰值窗口）';
          why = '生理燃料充足 + 注意力无碎片 + 工作记忆轻盈。此刻最昂贵的错误，是把这个窗口浪费在回复琐碎邮件上。';
          eng = '"Hardware, attention, and working memory are all clear—guard this morning peak window for the hardest writing."';
          tone = 'tone-success';
        }

        root.appendChild(
          h(
            'div',
            { class: `ru-callout ${tone}` },
            h('strong', {}, diag),
            h('div', { style: { marginTop: '0.35rem', fontSize: '0.86rem' } }, why),
            h('div', { style: { marginTop: '0.4rem', fontWeight: 700, fontSize: '0.92rem' } }, `Callable English: ${eng}`)
          )
        );
      }

      draw();
    }
  );

  /* ------------------------------------------------------------------------
     2. Body RU Network 3-Day Coupled Simulator（Body 概念网络 3 日耦合沙盘）
        Visualizes how Sleep Quality, Sleep Debt, Mental Energy, Sensory Threshold,
        Window of Tolerance, and Stress Response form ONE live coupled system.
     ------------------------------------------------------------------------ */
  const NETWORK_SCENARIOS = {
    caffeine: {
      name: '☕ 反直觉实验：用下午 4 点双份浓缩掩盖睡眠负债',
      days: [
        {
          label: 'Day 1 · 表面有效（Masked）',
          nodes: { sq: 45, sd: 65, me: 72, st: 62, wt: 64, sr: 35 },
          edges: ['caffeine_me', 'caffeine_sq'],
          summary: '表面幻觉：下午 4 点的双份浓缩暂时把 Mental Energy 拉高到 72%，让你以为问题解决了——但注意看红色暗线：咖啡因正在后台偷偷 cut into 今晚的 Deep Sleep，Sleep Debt 一分没还！',
          english: 'Day 1: "Late caffeine temporarily masks mounting sleep debt and props up mental energy, while quietly cutting into tonight\'s deep sleep."',
        },
        {
          label: 'Day 2 · 暗线爆发（Cascade）',
          nodes: { sq: 30, sd: 85, me: 36, st: 34, wt: 38, sr: 68 },
          edges: ['sq_sd', 'sd_me', 'me_st', 'st_wt'],
          summary: '连锁传导：昨晚深睡被切断 → Day 2 的 Sleep Debt 飙升至 85% → 下午出现剧烈 Caffeine Crash，Mental Energy 跌至 36% → Sensory Threshold 被拉低，办公室正常聊天都开始刺耳。',
          english: 'Day 2: "Sleep fragmentation compounds sleep debt, triggering a sharp caffeine crash that drains cognitive stamina and lowers my sensory threshold."',
        },
        {
          label: 'Day 3 · 跨界崩盘（Feedback Loop）',
          nodes: { sq: 25, sd: 94, me: 22, st: 20, wt: 22, sr: 88 },
          edges: ['sd_me', 'me_st', 'st_wt', 'wt_sr', 'sr_sq'],
          summary: '正反馈闭环锁死：Window of Tolerance 缩到 22%，一条普通工作消息就触发了急性 Stress Response（88%）——而升高的压力反应反过来继续破坏第 3 晚的睡眠质量。',
          english: 'Day 3: "A narrowed window of tolerance lets one routine email trigger an acute stress response, which loops back to disrupt deep sleep again."',
        },
      ],
    },
    fragmented: {
      name: '📱 伪充足睡眠：在床 8.5 小时但半夜刷手机醒两次',
      days: [
        {
          label: 'Day 1 · 时长假象',
          nodes: { sq: 40, sd: 45, me: 54, st: 58, wt: 60, sr: 38 },
          edges: ['sq_sd', 'sd_me'],
          summary: '核心认知：你在床上躺了 8.5 小时，但 Sleep Fragmentation 切碎了深睡。醒来昏沉（wake up groggy）不是因为你懒，而是 Sleep Quality ≠ 时长。',
          english: 'Day 1: "I spent eight hours in bed, yet sleep fragmentation cut into deep sleep and left me waking up groggy."',
        },
        {
          label: 'Day 2 · 决策疲劳提前',
          nodes: { sq: 38, sd: 66, me: 40, st: 44, wt: 46, sr: 56 },
          edges: ['sq_sd', 'sd_me', 'me_st'],
          summary: '连续两晚碎片睡眠让 Decision Fatigue 在下午 2 点就提前袭来（sets in early），你开始误以为自己「失去自制力」。',
          english: 'Day 2: "Two nights of non-restorative sleep bring decision fatigue early and cloud mental clarity well before 3 PM."',
        },
        {
          label: 'Day 3 · 阈值与情绪联动',
          nodes: { sq: 35, sd: 78, me: 32, st: 30, wt: 34, sr: 72 },
          edges: ['sd_me', 'me_st', 'st_wt', 'wt_sr'],
          summary: '低迷的 Sensory Threshold 让你觉得「今天所有人都在针对我」，实际只是硬件恢复赤字传导到了感官和压力系统。',
          english: 'Day 3: "Cumulative recovery deficit lowers my sensory threshold and narrows my window of tolerance, making ordinary friction feel personal."',
        },
      ],
    },
    recovery: {
      name: '🚶 系统修复：早睡断屏 + 午后 15 分钟无手机散步重置',
      days: [
        {
          label: 'Day 1 · 切断源头',
          nodes: { sq: 76, sd: 52, me: 62, st: 66, wt: 68, sr: 32 },
          edges: ['sq_sd', 'sd_me'],
          summary: '第一晚守住睡眠卫生（Sleep Hygiene），深睡恢复到 76%，Sleep Debt 停止攀升并开始偿还（repay）。',
          english: 'Day 1: "Basic sleep hygiene restores deep sleep and starts repaying accumulated sleep debt."',
        },
        {
          label: 'Day 2 · 节律复位',
          nodes: { sq: 86, sd: 28, me: 80, st: 82, wt: 82, sr: 22 },
          edges: ['sq_sd', 'sd_me', 'me_st'],
          summary: '上午峰值窗口（Peak Window）重现，午后 15 分钟散步作为 Energy Reset 缓冲了 3 点低谷，感官阈值回到舒适区。',
          english: 'Day 2: "A 15-minute phone-free walk acts as an energy reset, cushioning the afternoon slump and keeping mental clarity steady."',
        },
        {
          label: 'Day 3 · 全网稳态',
          nodes: { sq: 90, sd: 12, me: 90, st: 88, wt: 90, sr: 16 },
          edges: ['sq_sd', 'sd_me', 'me_st', 'st_wt'],
          summary: '全网转绿：Window of Tolerance 拓宽到 90%，面对同样的工作截止日，不再触发过度 Stress Response——这就是修底盘的系统杠杆。',
          english: 'Day 3: "With sleep debt repaid, a wide window of tolerance lets me handle tight deadlines without tipping into hyperarousal."',
        },
      ],
    },
  };

  R.register(
    'ch05-coupled-network-sim',
    {
      badge: 'System Network Sandbox · 3 日概念耦合沙盘',
      title: 'Body RU Network 3-Day Simulator（Body 概念网络 3 日耦合沙盘）',
      subtitle: 'Watch 6 Body RUs interact as ONE coupled system across 3 days—see how masking sleep debt with late caffeine loops back to break Day 3.',
    },
    (root, { h }) => {
      let scKey = 'caffeine';
      let dayIdx = 0;

      function nodeColor(key, val) {
        // For Sleep Debt (sd) and Stress Response (sr), HIGHER is worse!
        const badHigh = key === 'sd' || key === 'sr';
        const risk = badHigh ? val : 100 - val;
        if (risk >= 65) return { bg: 'rgba(220,38,38,0.16)', stroke: '#dc2626', text: '#dc2626' };
        if (risk >= 40) return { bg: 'rgba(217,119,6,0.16)', stroke: '#d97706', text: '#d97706' };
        return { bg: 'rgba(5,150,105,0.15)', stroke: '#059669', text: '#059669' };
      }

      function buildSVG(day) {
        const n = day.nodes;
        const active = new Set(day.edges);
        const defs = [
          { k: 'sq', label: 'Sleep Quality', sub: `${n.sq}%`, x: 25, y: 24 },
          { k: 'sd', label: 'Sleep Debt', sub: `${n.sd}%`, x: 225, y: 24 },
          { k: 'me', label: 'Mental Energy', sub: `${n.me}%`, x: 425, y: 24 },
          { k: 'st', label: 'Sensory Threshold', sub: `${n.st}%`, x: 425, y: 144 },
          { k: 'wt', label: 'Window of Tolerance', sub: `${n.wt}%`, x: 225, y: 144 },
          { k: 'sr', label: 'Stress Response', sub: `${n.sr}%`, x: 25, y: 144 },
        ];

        const edgeStyle = (id) =>
          active.has(id)
            ? 'stroke="#dc2626" stroke-width="2.6" opacity="0.95"'
            : 'stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.55"';

        const boxes = defs
          .map((d) => {
            const c = nodeColor(d.k, n[d.k]);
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
          <svg viewBox="0 0 600 225" class="ru-net-svg" role="img" aria-label="Body Coupled RU Network">
            <defs>
              <marker id="ru-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
              </marker>
              <marker id="ru-arr-hot" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
              </marker>
            </defs>
            <!-- Top chain: SQ -> SD -> ME -->
            <line x1="175" y1="53" x2="221" y2="53" ${edgeStyle('sq_sd')} marker-end="url(#${active.has('sq_sd') ? 'ru-arr-hot' : 'ru-arr'})"/>
            <text x="198" y="45" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75">builds</text>
            <line x1="375" y1="53" x2="421" y2="53" ${edgeStyle('sd_me')} marker-end="url(#${active.has('sd_me') ? 'ru-arr-hot' : 'ru-arr'})"/>
            <text x="398" y="45" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75">drains</text>
            <!-- Right vertical: ME -> ST -->
            <line x1="500" y1="82" x2="500" y2="140" ${edgeStyle('me_st')} marker-end="url(#${active.has('me_st') ? 'ru-arr-hot' : 'ru-arr'})"/>
            <text x="530" y="114" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75">lowers</text>
            <!-- Bottom chain: ST -> WT -> SR -->
            <line x1="425" y1="173" x2="379" y2="173" ${edgeStyle('st_wt')} marker-end="url(#${active.has('st_wt') ? 'ru-arr-hot' : 'ru-arr'})"/>
            <text x="402" y="165" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75">narrows</text>
            <line x1="225" y1="173" x2="179" y2="173" ${edgeStyle('wt_sr')} marker-end="url(#${active.has('wt_sr') ? 'ru-arr-hot' : 'ru-arr'})"/>
            <text x="202" y="165" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75">triggers</text>
            <!-- Feedback loop: SR -> SQ -->
            <line x1="100" y1="144" x2="100" y2="86" ${edgeStyle('sr_sq')} marker-end="url(#${active.has('sr_sq') ? 'ru-arr-hot' : 'ru-arr'})"/>
            <text x="64" y="116" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75">disrupts</text>
            ${boxes}
          </svg>
        `;
      }

      function draw() {
        root.innerHTML = '';

        // Scenario selector
        root.appendChild(
          h(
            'div',
            { class: 'ru-row' },
            Object.keys(NETWORK_SCENARIOS).map((k) =>
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${k === scKey ? 'is-active' : ''}`,
                  onClick: () => {
                    scKey = k;
                    dayIdx = 0;
                    draw();
                  },
                },
                NETWORK_SCENARIOS[k].name
              )
            )
          )
        );

        const sc = NETWORK_SCENARIOS[scKey];

        // Day scrubber
        root.appendChild(
          h(
            'div',
            { class: 'ru-step-dots' },
            sc.days.map((d, i) =>
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-step-dot ${i === dayIdx ? 'is-current' : i < dayIdx ? 'is-done' : ''}`,
                  onClick: () => {
                    dayIdx = i;
                    draw();
                  },
                },
                d.label
              )
            )
          )
        );

        const curDay = sc.days[dayIdx];
        root.appendChild(
          h('div', { class: 'ru-panel', html: buildSVG(curDay) })
        );

        root.appendChild(
          h(
            'div',
            { class: `ru-callout ${scKey === 'recovery' ? 'tone-success' : dayIdx === 2 ? 'tone-danger' : 'tone-warn'}` },
            h('div', {}, curDay.summary),
            h('div', { style: { marginTop: '0.45rem', fontWeight: 700, fontSize: '0.92rem' } }, curDay.english)
          )
        );

        root.appendChild(
          h(
            'button',
            {
              type: 'button',
              class: 'ru-btn ru-btn-primary',
              onClick: () => {
                dayIdx = (dayIdx + 1) % sc.days.length;
                draw();
              },
            },
            dayIdx < 2 ? `推进到 Day ${dayIdx + 2}（观察连锁传导）→` : '🔄 回到 Day 1 重新推演'
          )
        );
      }

      draw();
    }
  );

  /* ------------------------------------------------------------------------
     3. Causal Edge & Loop Builder（概念关系串链组装台）
        Wire 4 causal edges with exact English relational verbs—if wired wrong,
        the simulator RUNS your flawed model to show why it breaks in reality!
     ------------------------------------------------------------------------ */
  const EDGE_SLOTS = [
    {
      from: 'Late-afternoon Caffeine',
      to: 'Sleep Debt',
      opts: [
        { v: 'masks', ok: true, bug: '' },
        { v: 'repays', ok: false, bug: '模型反例：如果你以为咖啡因「偿还 (repays)」了睡眠负债，你的模型会预测「喝 3 杯浓缩 = 睡 8 小时」——但现实中第 2 天下午会出现剧烈 caffeine crash！' },
      ],
    },
    {
      from: 'Late-afternoon Caffeine',
      to: 'Deep Sleep',
      opts: [
        { v: 'cuts into', ok: true, bug: '' },
        { v: 'deepens', ok: false, bug: '模型反例：咖啡因半衰期 5–7 小时，即使你能入睡，它依然会「侵蚀 (cuts into)」慢波深睡结构，而不是加深睡眠。' },
      ],
    },
    {
      from: 'Mounting Sleep Debt',
      to: 'Sensory Threshold',
      opts: [
        { v: 'lowers', ok: true, bug: '' },
        { v: 'raises', ok: false, bug: '模型反例：如果缺觉「抬高 (raises)」了阈值，那你熬夜后应该更耐吵才对——现实恰好相反：阈值被压低 (lowers)，正常音量也会变得刺耳。' },
      ],
    },
    {
      from: 'Narrowed Window of Tolerance',
      to: 'Acute Stress Response',
      opts: [
        { v: 'triggers', ok: true, bug: '' },
        { v: 'prevents', ok: false, bug: '模型反例：耐受窗口变窄时，原本轻微的截止日压力会更快「触发 (triggers)」急性压力反应，绝不会阻止它。' },
      ],
    },
  ];

  R.register(
    'ch05-causal-edge-builder',
    {
      badge: 'Model Verification Lab · 概念串链与反例推演',
      title: 'Causal Edge Builder（概念关系串链组装台）',
      subtitle: 'Wire 4 causal edges with exact English relational verbs, then run the simulation to see if your mental model holds up or breaks.',
    },
    (root, { h }) => {
      const picks = [1, 0, 1, 0]; // Start with 2 intentional bugs so user sees real falsification!
      let ran = false;

      function draw() {
        root.innerHTML = '';

        const list = h('div', { class: 'ru-edge-list' });
        EDGE_SLOTS.forEach((slot, idx) => {
          const curChoice = slot.opts[picks[idx]];
          const row = h(
            'div',
            { class: `ru-edge-row ${ran ? (curChoice.ok ? 'is-ok' : 'is-bad') : ''}` },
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
          );
          list.appendChild(row);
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
            '⚡ 运行我的因果模型推演 / Run & Stress-Test My Model'
          )
        );

        if (ran) {
          const bugs = EDGE_SLOTS.map((s, i) => s.opts[picks[i]]).filter((o) => !o.ok);
          if (bugs.length === 0) {
            root.appendChild(
              h(
                'div',
                { class: 'ru-callout tone-success' },
                h('strong', {}, '✅ 因果网络闭合！4 条关系动词全部通过现实推演：'),
                h(
                  'div',
                  { style: { marginTop: '0.4rem', fontWeight: 700, fontSize: '0.92rem' } },
                  '"Late-afternoon caffeine masks sleep debt while cutting into deep sleep; mounting sleep debt lowers my sensory threshold, and a narrowed window of tolerance triggers an acute stress response."'
                )
              )
            );
          } else {
            root.appendChild(
              h(
                'div',
                { class: 'ru-callout tone-danger' },
                h('strong', {}, `💥 模型推演撞墙（发现 ${bugs.length} 处因果动词错连）：`),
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
