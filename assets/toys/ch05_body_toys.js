/* ==========================================================================
   RUToys — Chapter 5 (Body Toolbox) Dedicated Language Web Toys
   1. ch05-energy-three-tank      (Physical vs Mental vs Attention 3-Tank Lab)
   2. ch05-energy-collocation-lock (Energy Collocation Locksmith — anti-Chinglish)
   3. ch05-energy-register-dial   (240p → Idiom → Precision RU Register Dial)
   4. ch05-body-signal-triage     (Signal vs Threshold vs Symptom Sorter)
   ========================================================================== */
(function (global) {
  'use strict';

  const R = global.RUToys;
  if (!R) return;

  /* ------------------------------------------------------------------------
     1. Physical / Mental / Attention Three-Tank Splitter
        Proves why one word "tired" fails, and separates Body → Mental Energy
        from Mind → Attention in real time!
     ------------------------------------------------------------------------ */
  const TANK_EVENTS = [
    { id: 'run', label: '🏃 跑完 10 公里 / 10K Run', phys: -55, ment: +5, attn: +5 },
    { id: 'calls', label: '💻 连开 4 场评审会 / 4 Back-to-Back Reviews', phys: -10, ment: -50, attn: -15 },
    { id: 'choices', label: '🔀 做了 50 个琐碎决策 / 50 Micro-Decisions', phys: 0, ment: -35, attn: -10 },
    { id: 'tabs', label: '🗂️ 同时开 15 个标签页 / 15 Open Tabs + Pings', phys: 0, ment: -5, attn: -60 },
    { id: 'walk', label: '🚶 户外散步 20 分钟 / 20-Min Phone-Free Walk', phys: -5, ment: +25, attn: +20 },
    { id: 'sleep', label: '😴 连续两晚只睡 5h / Two 5h Nights', phys: -25, ment: -40, attn: -25 },
  ];

  R.register(
    'ch05-energy-three-tank',
    {
      badge: '1-Min Language Lab · 概念生成实验',
      title: 'Physical vs. Mental vs. Attention Splitter（体力 / 脑力 / 注意力三槽分流器）',
      subtitle: 'Toggle real daily events to see why "I\'m tired" collapses three completely different English states.',
    },
    (root, { h, meter }) => {
      const active = new Set(['calls']);

      function clamp(v) {
        return Math.max(5, Math.min(100, v));
      }

      function draw() {
        root.innerHTML = '';
        let phys = 90;
        let ment = 90;
        let attn = 90;
        TANK_EVENTS.forEach((ev) => {
          if (active.has(ev.id)) {
            phys += ev.phys;
            ment += ev.ment;
            attn += ev.attn;
          }
        });
        phys = clamp(phys);
        ment = clamp(ment);
        attn = clamp(attn);

        const btnRow = h(
          'div',
          { class: 'ru-row' },
          TANK_EVENTS.map((ev) =>
            h(
              'button',
              {
                type: 'button',
                class: `ru-btn ${active.has(ev.id) ? 'is-active' : ''}`,
                onClick: () => {
                  if (active.has(ev.id)) active.delete(ev.id);
                  else active.add(ev.id);
                  draw();
                },
              },
              ev.label
            )
          )
        );
        root.appendChild(btnRow);

        root.appendChild(
          h(
            'div',
            { class: 'ru-grid-3' },
            meter({
              label: 'Physical Energy (Body)',
              value: phys,
              tone: phys > 60 ? 'success' : phys > 35 ? 'warn' : 'danger',
            }),
            meter({
              label: 'Mental Energy (Body)',
              value: ment,
              tone: ment > 60 ? 'teal' : ment > 35 ? 'warn' : 'danger',
            }),
            meter({
              label: 'Attention Clarity (Mind)',
              value: attn,
              tone: attn > 60 ? 'accent' : attn > 35 ? 'warn' : 'danger',
            })
          )
        );

        let diagTag = '';
        let idiom = '';
        let ruLine = '';
        if (phys < 45 && ment >= 65) {
          diagTag = '体力空 · 脑力满（Body → Physical Energy）';
          idiom = 'Everyday Idiom: "My legs are wiped out, though my head is still sharp."';
          ruLine = 'Precision RU: "The run drained my physical stamina, yet my mental clarity is intact—good time for calm reading."';
        } else if (ment < 50 && phys >= 60) {
          diagTag = '体力满 · 脑力空（Body → Mental Energy / Decision Fatigue）';
          idiom = 'Everyday Idiom: "My brain is fried—I\'m running on fumes."';
          ruLine = 'Precision RU: "Back-to-back calls drained my cognitive stamina and decision fatigue has set in—defer high-stakes choices."';
        } else if (attn < 45 && ment >= 60 && phys >= 60) {
          diagTag = '双油箱都满 · 注意力被切碎（边界！已跨入 Mind → Attention）';
          idiom = 'Everyday Idiom: "My head is all over the place right now."';
          ruLine = 'Precision RU: "This isn\'t low mental energy—open tabs are creating attention residue. Close them and focus returns immediately."';
        } else if (phys < 50 && ment < 50) {
          diagTag = '双槽同时告急（Body → Sleep Debt + Physical Fatigue）';
          idiom = 'Everyday Idiom: "I\'m completely burned out and running on empty."';
          ruLine = 'Precision RU: "Mounting sleep debt has depleted both energy reserves and cognitive stamina—repay recovery first."';
        } else {
          diagTag = '三槽健康 · 黄金峰值窗口（Body → Energy Pacing → Peak Window）';
          idiom = 'Everyday Idiom: "I\'m firing on all cylinders this morning."';
          ruLine = 'Precision RU: "Protect this morning peak window for your hardest deep-work task."';
        }

        root.appendChild(
          h(
            'div',
            { class: 'ru-callout' },
            h('strong', {}, diagTag),
            h('div', { style: { marginTop: '0.35rem', fontSize: '0.88rem' } }, idiom),
            h('div', { style: { marginTop: '0.25rem', fontWeight: 700 } }, ruLine)
          )
        );
      }

      draw();
    }
  );

  /* ------------------------------------------------------------------------
     2. Energy Collocation Locksmith（地道搭配锁匠）
        Stops illegal cross-pairing (like "expend vitality" / "do stamina").
     ------------------------------------------------------------------------ */
  const LOCKS = [
    {
      ru: 'stamina',
      hint: '耐力（如长跑或长时间专注的持久力）',
      opts: [
        { verb: 'build / run out of', ok: true, msg: '✅ 地道！母语者说 "build stamina" 或 "run out of stamina"。例句：Steady walks helped me build stamina for long travel days.' },
        { verb: 'expend', ok: false, msg: '❌ 偏生硬！expend 通常配 energy / effort / resources，很少直接说 "expend stamina"。' },
        { verb: 'do / make', ok: false, msg: '❌ 典型中式万金油动词！不能说 "do stamina"。' },
      ],
    },
    {
      ru: 'decision fatigue',
      hint: '决策疲劳（做太多选择后大脑拒绝判断）',
      opts: [
        { verb: 'sets in / creeps in', ok: true, msg: '✅ 极其地道！fatigue 常用 "sets in / creeps in"（悄然袭来）。例句：Decision fatigue sets in around 4 PM.' },
        { verb: 'installs / activates', ok: false, msg: '❌ 串台到技术动词了！母语者不会说 "decision fatigue activates"。' },
        { verb: 'spends', ok: false, msg: '❌ 逻辑反了！fatigue 是袭来（sets in），不是被“花掉”（spends）。' },
      ],
    },
    {
      ru: 'energy reserves',
      hint: '能量储备（身体的备用油箱）',
      opts: [
        { verb: 'tap into / run low on / replenish', ok: true, msg: '✅ 母语级！reserves 像水库/油箱，配 tap into（动用）、run low on（见底）、replenish（补充）。' },
        { verb: 'cloud', ok: false, msg: '❌ cloud 是“遮蔽/变浑浊”，用来配 clarity / judgment，不配 reserves。' },
        { verb: 'fluctuate', ok: false, msg: '❌ 不自然！energy levels 可以 fluctuate，但 reserves 通常是 deplete / replenish。' },
      ],
    },
    {
      ru: 'mental clarity',
      hint: '头脑清晰度',
      opts: [
        { verb: 'preserve / cloud / regain', ok: true, msg: '✅ 精准！clarity 像晴空，会被 cloud（变浑），需要 preserve（守住）或 regain（重获）。' },
        { verb: 'repay', ok: false, msg: '❌ repay 配的是 debt（如 repay sleep debt），不能说 "repay mental clarity"。' },
        { verb: 'hit', ok: false, msg: '❌ hit 配 slump / wall（hit an afternoon slump），不配 clarity。' },
      ],
    },
    {
      ru: 'afternoon slump',
      hint: '午后低谷',
      opts: [
        { verb: 'hit / ride out', ok: true, msg: '✅ 地道！母语者最常说 "hit an afternoon slump" 或 "ride out the 3 PM slump"。' },
        { verb: 'replenish', ok: false, msg: '❌ 语义反了！你不会去“补充”一个低谷（slump）。' },
        { verb: 'build', ok: false, msg: '❌ 没人想 build a slump！build 配的是 stamina / habit。' },
      ],
    },
    {
      ru: 'sleep debt',
      hint: '睡眠负债',
      opts: [
        { verb: 'build up / mask / repay', ok: true, msg: '✅ 满分！把 debt 的金融隐喻用透：build up（累积）、mask（用咖啡掩盖）、repay（补觉还清）。' },
        { verb: 'unclench', ok: false, msg: '❌ unclench 配的是 jaw / shoulders（松开紧咬的牙关），不配 debt。' },
        { verb: 'break up', ok: false, msg: '❌ break up 配的是 a sedentary stretch（打断久坐），不配 sleep debt。' },
      ],
    },
  ];

  R.register(
    'ch05-energy-collocation-lock',
    {
      badge: '2-Min Anti-Chinglish Toy · 专治中式乱配',
      title: 'Energy Collocation Locksmith（地道搭配锁匠）',
      subtitle: 'Match each Body Leaf RU with its true native verb—wrong pairings explain why native speakers never say them.',
    },
    (root, { h }) => {
      let idx = 0;
      let picked = null;
      let hits = 0;
      let triedWrong = false;

      function draw() {
        root.innerHTML = '';
        if (idx >= LOCKS.length) {
          root.appendChild(
            h(
              'div',
              { class: 'ru-callout tone-success' },
              h('strong', {}, `开锁完成！一次配对命中：${hits} / ${LOCKS.length}`),
              h('div', { style: { marginTop: '0.35rem' } }, '记住这条语言书铁律：不要把名词列表和动词列表拆开死背——把每个 Leaf RU 和它的专属动词锁死成一对，出口就是母语级。')
            )
          );
          root.appendChild(
            h(
              'button',
              {
                type: 'button',
                class: 'ru-btn ru-btn-primary',
                onClick: () => {
                  idx = 0;
                  picked = null;
                  hits = 0;
                  triedWrong = false;
                  draw();
                },
              },
              '再练一轮 / Play Again'
            )
          );
          return;
        }

        const item = LOCKS[idx];
        root.appendChild(
          h(
            'div',
            { class: 'ru-row', style: { justifyContent: 'space-between' } },
            h('span', { class: 'ru-chip' }, `Lock ${idx + 1} / ${LOCKS.length}`),
            h('span', { class: 'ru-chip' }, `First-Try Hits: ${hits}`)
          )
        );

        root.appendChild(
          h(
            'div',
            { class: 'ru-panel' },
            h('h5', {}, '🔒 待配对的 Leaf RU'),
            h('div', { style: { fontSize: '1.15rem', fontWeight: 800 } }, item.ru),
            h('div', { style: { fontSize: '0.84rem', opacity: 0.8 } }, item.hint)
          )
        );

        const order = [0, 1, 2].map((n) => (n + idx) % 3);
        root.appendChild(
          h(
            'div',
            { class: 'ru-row' },
            order.map((i) => {
              const o = item.opts[i];
              const isSel = picked === i;
              return h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${isSel ? (o.ok ? 'is-active' : 'ru-btn-err') : ''}`,
                  onClick: () => {
                    picked = i;
                    if (o.ok && !triedWrong) hits += 1;
                    if (!o.ok) triedWrong = true;
                    draw();
                  },
                },
                `🔑 ${o.verb}`
              );
            })
          )
        );

        if (picked !== null) {
          const chosen = item.opts[picked];
          root.appendChild(
            h('div', { class: `ru-callout ${chosen.ok ? 'tone-success' : 'tone-warn'}` }, chosen.msg)
          );
          if (chosen.ok) {
            root.appendChild(
              h(
                'button',
                {
                  type: 'button',
                  class: 'ru-btn ru-btn-primary',
                  onClick: () => {
                    idx += 1;
                    picked = null;
                    triedWrong = false;
                    draw();
                  },
                },
                idx + 1 < LOCKS.length ? '下一把锁 / Next Lock →' : '查看成绩 / Finish'
              )
            );
          }
        }
      }

      draw();
    }
  );

  /* ------------------------------------------------------------------------
     3. 240p → Everyday Idiom → Domain-Precise RU Register Dial
     ------------------------------------------------------------------------ */
  const REGISTERS = [
    {
      scene: '连开 4 场会后想推迟下午的架构评审 / Deferring a 4 PM review after 4 calls',
      levels: [
        { tag: 'Level 0 · 240p 模糊英文', line: '"I am very tired today, can we do it tomorrow?"', note: '太笼统，听起来像单纯不想干活，也不说明原因。' },
        { tag: 'Level 1 · 日常地道口语（适合熟人/朋友）', line: '"My brain is totally fried after those calls—mind if we push this to tomorrow?"', note: '自然地道！跟熟人或平级同事口头说非常顺耳。' },
        { tag: 'Level 2 · 精准领域 RU（适合团队 Slack / 书面沟通）', line: '"Back-to-back reviews drained my cognitive stamina and decision fatigue has set in—let\'s move the architecture call to our morning peak window."', note: '高分辨率、零情绪化，直接给出替代时间窗口。' },
      ],
    },
    {
      scene: '睡了 8 小时但半夜醒了两次，早上起不来 / 8h in bed but woke up twice',
      levels: [
        { tag: 'Level 0 · 240p 模糊英文', line: '"I slept 8 hours but I am still very sleepy."', note: '只说了时长和困，没区分“睡够时间”和“恢复质量”。' },
        { tag: 'Level 1 · 日常地道口语', line: '"I tossed and turned all night and woke up super groggy."', note: '生动形象，母语者日常最爱用的两个短语。' },
        { tag: 'Level 2 · 精准领域 RU', line: '"My sleep fragmentation cut into deep sleep, so eight hours wasn\'t restorative."', note: '精准区分时长与恢复深度，直接指向 Sleep Quality。' },
      ],
    },
    {
      scene: '下午 3 点突然觉得办公室太吵、心烦 / 3 PM noise irritation after short sleep',
      levels: [
        { tag: 'Level 0 · 240p 模糊英文', line: '"Everyone is too noisy today, I feel angry."', note: '把内部阈值下降归咎给了外部环境。' },
        { tag: 'Level 1 · 日常地道口语', line: '"I\'m running on fumes, so even normal office chatter is getting on my nerves."', note: '坦诚自然，避免了指责同事。' },
        { tag: 'Level 2 · 精准领域 RU', line: '"Sleep debt lowered my sensory threshold—I\'m putting on headphones to prevent sensory overload."', note: '精准拆出 Sensory Threshold，行动清晰。' },
      ],
    },
  ];

  R.register(
    'ch05-energy-register-dial',
    {
      badge: '1-Min Register Toy · 语域升级滑杆',
      title: '240p → Idiom → Precision RU Dial（累词三阶升级滑杆）',
      subtitle: 'Slide from blunt 240p English to natural everyday idioms to domain-precise RU sentences—see when each register fits.',
    },
    (root, { h, slider }) => {
      let sIdx = 0;
      let level = 1;

      function draw() {
        root.innerHTML = '';
        root.appendChild(
          h(
            'div',
            { class: 'ru-step-dots' },
            REGISTERS.map((r, i) =>
              h(
                'button',
                {
                  type: 'button',
                  class: `ru-step-dot ${i === sIdx ? 'is-current' : ''}`,
                  onClick: () => {
                    sIdx = i;
                    draw();
                  },
                },
                `场景 ${i + 1}`
              )
            )
          )
        );

        const cur = REGISTERS[sIdx];
        root.appendChild(h('div', { style: { fontWeight: 700, fontSize: '0.9rem' } }, cur.scene));

        const s = slider({
          label: '语域精度档位 / Register Level (0 = 240p, 1 = Idiom, 2 = Precision RU)',
          min: 0,
          max: 2,
          step: 1,
          value: level,
          onChange: (v) => {
            level = v;
            updateCard();
          },
        });
        root.appendChild(s);

        const out = h('div', { class: 'ru-callout' });
        root.appendChild(out);

        function updateCard() {
          const item = cur.levels[level];
          out.className = `ru-callout ${level === 2 ? 'tone-success' : level === 1 ? '' : 'tone-warn'}`;
          out.innerHTML = '';
          out.appendChild(h('strong', {}, item.tag));
          out.appendChild(h('div', { style: { margin: '0.35rem 0', fontSize: '0.98rem', fontWeight: 700 } }, item.line));
          out.appendChild(h('div', { style: { fontSize: '0.85rem' } }, item.note));
        }

        updateCard();
      }

      draw();
    }
  );

  /* ------------------------------------------------------------------------
     4. Signal vs. Threshold vs. Symptom Sorter (Ch 05 lower-half boundary toy)
     ------------------------------------------------------------------------ */
  const TRIAGE_ITEMS = [
    {
      cue: '"Normal office chatter suddenly feels unbearably loud at 4 PM after two 5h nights."',
      ans: 'threshold',
      okMsg: '✅ Sensory Threshold！外部音量没变，是睡眠负债 lowered your sensory threshold。',
    },
    {
      cue: '"I noticed my jaw clenched and my breathing turned shallow right before opening that email."',
      ans: 'signal',
      okMsg: '✅ Body Signal / Stress Response！这是比情绪更早到达的原始躯体信号（early body signal）。',
    },
    {
      cue: '"Mild dizziness has persisted every afternoon for ten straight days despite good sleep and water."',
      ans: 'symptom',
      okMsg: '✅ Health → Symptom！持续 10 天的异常信号已超出普通状态波动，需要客观记录并就医评估。',
    },
    {
      cue: '"Both quads feel evenly heavy and sore 24 hours after a tough squat session."',
      ans: 'fatigue',
      okMsg: '✅ Physical Fatigue（delayed muscle soreness）！训练后的正常恢复需求，而非局部损伤警报。',
    },
    {
      cue: '"A sharp, localized pinch flares up in my right shoulder every time I lift my arm overhead."',
      ans: 'pain',
      okMsg: '✅ Pain Signal！尖锐、局部定位明确的警报信号（sharp, localized pain signal），应立即停止并检查。',
    },
  ];

  R.register(
    'ch05-body-signal-triage',
    {
      badge: '1-Min Boundary Sorter · 信号精辨',
      title: 'Signal vs. Threshold vs. Symptom vs. Pain（身体信号五类精辨）',
      subtitle: 'Sort 5 real English body descriptions into their exact Container so you never confuse a lowered threshold with a clinical symptom.',
    },
    (root, { h }) => {
      let i = 0;
      let picked = null;
      let score = 0;
      let missed = false;

      const cats = [
        { k: 'signal', label: 'Body Signal（原始躯体信号）' },
        { k: 'threshold', label: 'Sensory Threshold（感官阈值下降）' },
        { k: 'symptom', label: 'Symptom（持续临床症状）' },
        { k: 'fatigue', label: 'Physical Fatigue（正常恢复疲劳）' },
        { k: 'pain', label: 'Pain Signal（局部警示疼痛）' },
      ];

      function draw() {
        root.innerHTML = '';
        if (i >= TRIAGE_ITEMS.length) {
          root.appendChild(
            h(
              'div',
              { class: 'ru-callout tone-success' },
              h('strong', {}, `精辨完成！首次命中：${score} / ${TRIAGE_ITEMS.length}`),
              h('div', { style: { marginTop: '0.35rem' } }, '现在你已经能用精准英文区分：原始信号、阈值变化、正常疲劳、局部警示痛和需要就医的持续症状。')
            )
          );
          root.appendChild(
            h(
              'button',
              {
                type: 'button',
                class: 'ru-btn ru-btn-primary',
                onClick: () => {
                  i = 0;
                  picked = null;
                  score = 0;
                  missed = false;
                  draw();
                },
              },
              '再测一次 / Replay'
            )
          );
          return;
        }

        const item = TRIAGE_ITEMS[i];
        root.appendChild(
          h(
            'div',
            { class: 'ru-row', style: { justifyContent: 'space-between' } },
            h('span', { class: 'ru-chip' }, `Item ${i + 1} / ${TRIAGE_ITEMS.length}`),
            h('span', { class: 'ru-chip' }, `First-Try: ${score}`)
          )
        );
        root.appendChild(
          h('div', { class: 'ru-panel' }, h('h5', {}, '真实英文描述 / Live Description'), h('div', { style: { fontWeight: 700 } }, item.cue))
        );

        root.appendChild(
          h(
            'div',
            { class: 'ru-row' },
            cats.map((c) => {
              const isSel = picked === c.k;
              const isOk = c.k === item.ans;
              return h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${isSel ? (isOk ? 'is-active' : 'ru-btn-err') : ''}`,
                  onClick: () => {
                    picked = c.k;
                    if (isOk && !missed) score += 1;
                    if (!isOk) missed = true;
                    draw();
                  },
                },
                c.label
              );
            })
          )
        );

        if (picked !== null) {
          const ok = picked === item.ans;
          root.appendChild(
            h(
              'div',
              { class: `ru-callout ${ok ? 'tone-success' : 'tone-warn'}` },
              ok ? item.okMsg : '再看一眼关键词：是外界没变但自己变敏感（Threshold）？还是持续多日异常（Symptom）？还是局部尖锐痛（Pain Signal）？'
            )
          );
          if (ok) {
            root.appendChild(
              h(
                'button',
                {
                  type: 'button',
                  class: 'ru-btn ru-btn-primary',
                  onClick: () => {
                    i += 1;
                    picked = null;
                    missed = false;
                    draw();
                  },
                },
                i + 1 < TRIAGE_ITEMS.length ? '下一题 / Next →' : '查看总结 / Finish'
              )
            );
          }
        }
      }

      draw();
    }
  );
})(window);
