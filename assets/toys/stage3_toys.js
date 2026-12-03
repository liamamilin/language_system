/* ==========================================================================
   RUToys — Stage 3 Language-Book Interactive Web Toys (3 Prototypes)
   1. stage3-ru-collocation-forge  (Ch 06: RU + Associated Language Forge)
   2. stage3-domain-reading-xray   (Ch 10: Domain Language Reading X-Ray)
   3. stage3-vocab-profile-quiz    (Ch 04: Contrast-Humor Domain Vocabulary Quiz)
   ========================================================================== */
(function (global) {
  'use strict';

  const R = global.RUToys;
  if (!R) return;

  /* ------------------------------------------------------------------------
     1. RU + Associated Language Forge（可指称单位与搭配句工坊）
        Upgrade 6 vague English sentences by picking:
          (1) Primary Container RU (spine node)
          (2) Natural Associated Verb / Adjective (orbiting language)
     ------------------------------------------------------------------------ */
  const FORGE_ROUNDS = [
    {
      vague: '"I feel really bad and tired today after sleeping badly."',
      hint: '把模糊的 tired 升级成 Body 领域的精准 RU + 动词搭配 / Upgrade "tired" into a placed Body RU + natural verb.',
      rus: [
        { label: 'sleep debt (Body → Sleep)', ok: true },
        { label: 'bad laziness (Moral Label)', ok: false },
        { label: 'work project (Work → Project)', ok: false },
      ],
      verbs: [
        { label: 'repay / deplete (还清 / 消耗)', ok: true },
        { label: 'do / make (通用万金油动词)', ok: false },
        { label: 'delete / install (技术域动词)', ok: false },
      ],
      result: '"Two short nights built up **sleep debt** that **depleted** my **mental energy**—I need to **repay** it before heavy writing."',
      why: 'RU 规则：`sleep debt` 和 `mental energy` 住在主树（Body → Sleep / Energy）；`build up / deplete / repay` 是围绕它们运转的关联动词（Associated Language），不进主树但决定句子是否地道。',
    },
    {
      vague: '"My head is too full and messy to think straight."',
      hint: '把模糊的 head is full 升级成 Mind 领域的精准 RU + 动词搭配 / Upgrade "head is full" into a placed Mind RU + natural verb.',
      rus: [
        { label: 'working memory (Mind → Memory)', ok: true },
        { label: 'smartness (Vague Trait)', ok: false },
        { label: 'file folder (Technology → Tool)', ok: false },
      ],
      verbs: [
        { label: 'overload / offload (过载 / 卸载)', ok: true },
        { label: 'push / pull (物理动作动词)', ok: false },
        { label: 'buy / sell (市场域动词)', ok: false },
      ],
      result: '"Too many open loops **overloaded** my **working memory**—I need to **offload** them onto paper first."',
      why: 'RU 规则：`working memory` 位于 `Mind → Memory`；高频搭配动词 `overload / offload / clear` 让你一秒说出母语级表达，而不是直译 "my head is full"。',
    },
    {
      vague: '"We argued for an hour because what they said was confusing."',
      hint: '把 confusing 升级成 Language 领域的精准 RU + 动词搭配 / Upgrade "confusing" into a placed Language RU + natural verb.',
      rus: [
        { label: 'working definition (Language → Concept)', ok: true },
        { label: 'loud voice (Body → Sensation)', ok: false },
        { label: 'company rule (Society → Rule)', ok: false },
      ],
      verbs: [
        { label: 'clarify / narrow (澄清 / 收窄)', ok: true },
        { label: 'eat / digest (隐喻动词)', ok: false },
        { label: 'schedule / pad (排期动词)', ok: false },
      ],
      result: '"Before debating further, let\'s **clarify** our **working definition** and **narrow** the exact **claim**."',
      why: 'RU 规则：`working definition` 与 `claim` 属于 Language 树；搭配 `clarify / narrow / verify` 精准定位语言层卡点。',
    },
    {
      vague: '"I am super busy working on my big task, but nothing is finished."',
      hint: '把 big task 升级成 Work 领域的精准 RU + 动词搭配 / Upgrade "big task" into a placed Work RU + natural verb.',
      rus: [
        { label: 'single action task (Work → Task)', ok: true },
        { label: 'strong passion (Mind → Emotion)', ok: false },
        { label: 'high price (Society → Market)', ok: false },
      ],
      verbs: [
        { label: 'carve out / ship (拆出 / 交付)', ok: true },
        { label: 'feel / hope (情绪动词)', ok: false },
        { label: 'regulate / calm (生理调节动词)', ok: false },
      ],
      result: '"Let\'s **carve out** one 15-minute **single action task** and **ship** a rough **project artifact** today."',
      why: 'RU 规则：`single action task` 与 `project artifact` 属于 Work 树；搭配动词 `carve out / execute / ship` 直接对应动作执行。',
    },
    {
      vague: '"Nobody saw my post, so maybe my ideas are not good."',
      hint: '把 nobody saw 升级成 Society 领域的精准 RU + 动词搭配 / Upgrade "nobody saw" into a placed Society RU + natural verb.',
      rus: [
        { label: 'platform rule (Society → Rule)', ok: true },
        { label: 'personal weakness (Moral Label)', ok: false },
        { label: 'muscle soreness (Body → Fatigue)', ok: false },
      ],
      verbs: [
        { label: 'throttle / separate (限流 / 区分)', ok: true },
        { label: 'apologize / forgive (关系动词)', ok: false },
        { label: 'sleep / recover (身体动词)', ok: false },
      ],
      result: '"An opaque **platform rule** **throttled** reach; **separate** distribution from your **quality standard**."',
      why: 'RU 规则：`platform rule`（Society）与 `quality standard`（Value）各就各位，搭配动词 `throttle / reward / separate` 瞬间写出精准行业英文。',
    },
    {
      vague: '"The AI wrote something very nice, so I think it is right."',
      hint: '把 wrote something nice 升级成 Technology + Language 搭配句 / Upgrade "wrote something nice" into Technology + Language collocations.',
      rus: [
        { label: 'language model + verification gate (Technology)', ok: true },
        { label: 'good luck (Vague Label)', ok: false },
        { label: 'social norm (Society → Rule)', ok: false },
      ],
      verbs: [
        { label: 'draft / verify (起草 / 核验)', ok: true },
        { label: 'trust / admire (情绪动词)', ok: false },
        { label: 'stretch / warm up (运动动词)', ok: false },
      ],
      result: '"The **language model** **drafted** fluent prose, but our **hybrid workflow** still requires a **verification gate** to **verify** primary sources."',
      why: 'RU 规则：`language model` 与 `hybrid workflow` 是 Technology RU；搭配 `draft / ground / verify` 准确区分「生成」与「核验」。',
    },
  ];

  R.register(
    'stage3-ru-collocation-forge',
    {
      badge: '2-Min Language Toy · 2 分钟可调用句工坊',
      title: 'RU + Associated Language Forge（可指称单位与搭配句工坊）',
      subtitle: 'Pick (1) the right spine RU and (2) its natural orbiting verb/adjective to forge crisp, callable English sentences.',
    },
    (root, { h, meter }) => {
      let round = 0;
      let pickedRu = null;
      let pickedVerb = null;
      let wins = 0;
      let counted = false;

      function draw() {
        root.innerHTML = '';
        if (round >= FORGE_ROUNDS.length) {
          root.appendChild(
            h(
              'div',
              { class: 'ru-callout tone-success' },
              h('strong', {}, `工坊通关！精准锻造 ${wins} / ${FORGE_ROUNDS.length} 句地道领域英文`),
              h(
                'p',
                { style: { margin: '0.4rem 0 0' } },
                '这就是本书最核心的语言机制：主树只放稳定的 RU（名词/概念抽屉），动词与形容词作为「关联语言」围绕 RU 运转。记一对「RU + 核心动词」，胜过死背十个孤立单词。'
              )
            )
          );
          root.appendChild(
            h(
              'button',
              {
                type: 'button',
                class: 'ru-btn ru-btn-primary',
                onClick: () => {
                  round = 0;
                  pickedRu = null;
                  pickedVerb = null;
                  wins = 0;
                  counted = false;
                  draw();
                },
              },
              '再锻造一轮 / Play Again'
            )
          );
          return;
        }

        const item = FORGE_ROUNDS[round];
        root.appendChild(
          h(
            'div',
            { class: 'ru-row', style: { justifyContent: 'space-between' } },
            h('span', { class: 'ru-chip' }, `Round ${round + 1} / ${FORGE_ROUNDS.length}`),
            h('span', { class: 'ru-chip' }, `Forged: ${wins}`)
          )
        );

        root.appendChild(
          h(
            'div',
            { class: 'ru-panel' },
            h('h5', {}, '原始模糊英文 / Vague Learner Sentence'),
            h('div', { style: { fontWeight: 700, marginBottom: '0.35rem' } }, item.vague),
            h('div', { style: { fontSize: '0.84rem', opacity: 0.85 } }, item.hint)
          )
        );

        // Deterministic option order per round
        const ruOrder = [0, 1, 2].map((n) => (n + round) % 3);
        const verbOrder = [0, 1, 2].map((n) => (n + round + 1) % 3);

        const ruRow = h(
          'div',
          { class: 'ru-panel' },
          h('h5', {}, 'Step 1 · 选出主树 RU（Spine RU）'),
          h(
            'div',
            { class: 'ru-row' },
            ruOrder.map((i) => {
              const opt = item.rus[i];
              const active = pickedRu === i;
              return h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${active ? (opt.ok ? 'is-active' : 'ru-btn-err') : ''}`,
                  onClick: () => {
                    pickedRu = i;
                    draw();
                  },
                },
                opt.label
              );
            })
          )
        );

        const verbRow = h(
          'div',
          { class: 'ru-panel' },
          h('h5', {}, 'Step 2 · 选出围绕它的关联动词（Associated Verbs）'),
          h(
            'div',
            { class: 'ru-row' },
            verbOrder.map((i) => {
              const opt = item.verbs[i];
              const active = pickedVerb === i;
              return h(
                'button',
                {
                  type: 'button',
                  class: `ru-btn ${active ? (opt.ok ? 'is-active' : 'ru-btn-err') : ''}`,
                  onClick: () => {
                    pickedVerb = i;
                    draw();
                  },
                },
                opt.label
              );
            })
          )
        );

        root.appendChild(ruRow);
        root.appendChild(verbRow);

        if (pickedRu !== null && pickedVerb !== null) {
          const ruOk = item.rus[pickedRu].ok;
          const verbOk = item.verbs[pickedVerb].ok;
          const bothOk = ruOk && verbOk;
          if (bothOk && !counted) {
            wins += 1;
            counted = true;
          }

          root.appendChild(
            h(
              'div',
              { class: 'ru-grid-2' },
              meter({
                label: '语义精度 / Semantic Precision',
                value: bothOk ? 95 : ruOk ? 62 : 25,
                tone: bothOk ? 'success' : ruOk ? 'warn' : 'danger',
              }),
              meter({
                label: '搭配地道度 / Collocation Naturalness',
                value: bothOk ? 94 : verbOk ? 58 : 22,
                tone: bothOk ? 'teal' : verbOk ? 'warn' : 'danger',
              })
            )
          );

          if (bothOk) {
            root.appendChild(
              h(
                'div',
                { class: 'ru-callout tone-success' },
                h('strong', {}, '✨ 锻造成功（Callable Sentence）：'),
                h('div', { style: { margin: '0.35rem 0', fontWeight: 600 } }, item.result.replace(/\*\*/g, '')),
                h('div', { style: { fontSize: '0.86rem' } }, item.why)
              )
            );
            root.appendChild(
              h(
                'button',
                {
                  type: 'button',
                  class: 'ru-btn ru-btn-primary',
                  onClick: () => {
                    round += 1;
                    pickedRu = null;
                    pickedVerb = null;
                    counted = false;
                    draw();
                  },
                },
                round + 1 < FORGE_ROUNDS.length ? '下一句 / Next Sentence →' : '查看总结 / Finish'
              )
            );
          } else {
            const fixHint = !ruOk && !verbOk
              ? '主树 RU 和关联动词都没对准这个领域——先看清句子真正谈论的对象，再配该领域的自然动词。'
              : !ruOk
                ? '关联动词选对了！但主树 RU 跑偏了——换一个真正属于该领域的 Container RU。'
                : '主树 RU 选对了！但搭配动词偏了——换一个英语母语者常用来操作该 RU 的动词。';
            root.appendChild(
              h('div', { class: 'ru-callout tone-warn' }, h('strong', {}, '🔧 再调一下：'), fixHint)
            );
          }
        }
      }

      draw();
    }
  );

  /* ------------------------------------------------------------------------
     2. Domain Language Reading X-Ray（英文因果链 X 光透视）
        3 short authentic English passages. Click highlighted tokens to
        classify each as its Theme → Group → Container OR Associated Language
        (verb/adj — not spine RU), illuminating the hidden causal chain!
     ------------------------------------------------------------------------ */
  const XRAY_PASSAGES = [
    {
      title: 'Passage 1 · Body → Mind → Work（生理与执行因果链）',
      segments: [
        'Three nights of ',
        { id: 0, text: 'fragmented', answer: 'assoc', explain: '形容词 `fragmented` 是 Associated Language（修饰 Sleep Quality），不作为主树 RU。' },
        ' sleep built up ',
        { id: 1, text: 'sleep debt', answer: 'body', explain: '`sleep debt` → Body → Sleep → Sleep Debt（主树 Leaf RU）。' },
        ', which ',
        { id: 2, text: 'overloaded', answer: 'assoc', explain: '动词 `overloaded` 是 Associated Language（操作 Working Memory 的高频动词），不进主树。' },
        ' my ',
        { id: 3, text: 'working memory', answer: 'mind', explain: '`working memory` → Mind → Memory → Working Memory（主树 Container）。' },
        ' until I split the draft into one ',
        { id: 4, text: 'single action task', answer: 'work', explain: '`single action task` → Work → Task → Single Action Task（主树 Container）。' },
        '.',
      ],
      choices: [
        { key: 'body', label: 'Body RU (Sleep)' },
        { key: 'mind', label: 'Mind RU (Memory)' },
        { key: 'work', label: 'Work RU (Task)' },
        { key: 'assoc', label: 'Associated Language（动词/形容词，不入主树）' },
      ],
      chain: 'fragmented sleep → Sleep Debt (Body) → overloaded Working Memory (Mind) → Single Action Task (Work)',
    },
    {
      title: 'Passage 2 · Relationship → Society → Value（人际、结构与标准链）',
      segments: [
        'An opaque ',
        { id: 0, text: 'platform rule', answer: 'society', explain: '`platform rule` → Society → Rule → Platform Rule（主树 Container）。' },
        ' ',
        { id: 1, text: 'throttled', answer: 'assoc', explain: '动词 `throttled`（限流）是 Society 领域的 Associated Verb，不入主树。' },
        ' post reach, yet keeping a clear ',
        { id: 2, text: 'time boundary', answer: 'rel', explain: '`time boundary` → Relationship → Boundary → Time Boundary（主树 Container）。' },
        ' and upholding our ',
        { id: 3, text: 'quality standard', answer: 'value', explain: '`quality standard` → Value → Standard → Quality Standard（主树 Container）。' },
        ' protected our ',
        { id: 4, text: 'compounding', answer: 'assoc', explain: '形容词 `compounding` 是 Value 领域的 Associated Adjective，修饰回报资产。' },
        ' archive.',
      ],
      choices: [
        { key: 'rel', label: 'Relationship RU (Boundary)' },
        { key: 'society', label: 'Society RU (Rule)' },
        { key: 'value', label: 'Value RU (Standard)' },
        { key: 'assoc', label: 'Associated Language（动词/形容词，不入主树）' },
      ],
      chain: 'Platform Rule (Society) throttles reach ≠ Quality Standard (Value) + protected Time Boundary (Relationship)',
    },
    {
      title: 'Passage 3 · Language → Technology → Value（提示词、管道与验收链）',
      segments: [
        'Because our ',
        { id: 0, text: 'prompt', answer: 'lang', explain: '`prompt` → Language → Instruction → Prompt（主位置在 Language，关联到 Technology）。' },
        ' was ',
        { id: 1, text: 'ambiguous', answer: 'assoc', explain: '形容词 `ambiguous` 是 Associated Language（评价 Prompt/Definition），不入主树。' },
        ', the ',
        { id: 2, text: 'language model', answer: 'tech', explain: '`language model` → Technology → AI Model → Language Model（主树 Container）。' },
        ' produced fluent text that failed our ',
        { id: 3, text: 'acceptance criteria', answer: 'value', explain: '`acceptance criteria` → Value → Standard → Acceptance Criteria（主树 Container）。' },
        ' until we added a ',
        { id: 4, text: 'deterministic', answer: 'assoc', explain: '形容词 `deterministic`（确定性的）是 Technology 领域的 Associated Adjective，不入主树。' },
        ' check.',
      ],
      choices: [
        { key: 'lang', label: 'Language RU (Instruction)' },
        { key: 'tech', label: 'Technology RU (AI Model)' },
        { key: 'value', label: 'Value RU (Standard)' },
        { key: 'assoc', label: 'Associated Language（动词/形容词，不入主树）' },
      ],
      chain: 'ambiguous Prompt (Language) → Language Model (Technology) → checked by Acceptance Criteria (Value)',
    },
  ];

  R.register(
    'stage3-domain-reading-xray',
    {
      badge: '2-Min Reading Toy · 2 分钟英文因果链透视',
      title: 'Domain Language Reading X-Ray（英文因果链 X 光透视）',
      subtitle: 'Click each highlighted word in real English paragraphs to place Spine RUs vs. Associated Verbs/Adjectives—and watch the causal chain unlock.',
    },
    (root, { h }) => {
      let pIdx = 0;
      let activeToken = 0;
      let solvedMap = {}; // { tokenId: true }
      let lastFeedback = null;

      function resetPassage(nextIdx) {
        pIdx = nextIdx;
        activeToken = 0;
        solvedMap = {};
        lastFeedback = null;
        draw();
      }

      function draw() {
        root.innerHTML = '';
        const p = XRAY_PASSAGES[pIdx];
        const tokens = p.segments.filter((s) => typeof s === 'object');
        const solvedCount = Object.keys(solvedMap).length;

        root.appendChild(
          h(
            'div',
            { class: 'ru-row', style: { justifyContent: 'space-between' } },
            h(
              'div',
              { class: 'ru-step-dots' },
              XRAY_PASSAGES.map((item, i) =>
                h(
                  'button',
                  {
                    type: 'button',
                    class: `ru-step-dot ${i === pIdx ? 'is-current' : ''}`,
                    onClick: () => resetPassage(i),
                  },
                  `短文 ${i + 1}`
                )
              )
            ),
            h('span', { class: 'ru-chip' }, `已透视 ${solvedCount} / ${tokens.length}`)
          )
        );

        // Render interactive English paragraph
        const paraEl = h('p', { class: 'ru-xray-para' });
        p.segments.forEach((seg) => {
          if (typeof seg === 'string') {
            paraEl.appendChild(document.createTextNode(seg));
          } else {
            const isDone = Boolean(solvedMap[seg.id]);
            const isCur = activeToken === seg.id;
            const cls = `ru-xray-token ${isDone ? 'is-done' : ''} ${isCur ? 'is-current' : ''}`;
            paraEl.appendChild(
              h(
                'button',
                {
                  type: 'button',
                  class: cls,
                  onClick: () => {
                    activeToken = seg.id;
                    lastFeedback = null;
                    draw();
                  },
                },
                seg.text
              )
            );
          }
        });

        root.appendChild(
          h('div', { class: 'ru-panel' }, h('h5', {}, p.title), paraEl)
        );

        const curTok = tokens.find((t) => t.id === activeToken) || tokens[0];
        if (curTok && !solvedMap[curTok.id]) {
          root.appendChild(
            h(
              'div',
              { class: 'ru-panel' },
              h('h5', {}, `安置选中词 / Place "${curTok.text}"：`),
              h(
                'div',
                { class: 'ru-row' },
                p.choices.map((ch) =>
                  h(
                    'button',
                    {
                      type: 'button',
                      class: 'ru-btn',
                      onClick: () => {
                        if (ch.key === curTok.answer) {
                          solvedMap[curTok.id] = true;
                          lastFeedback = { ok: true, text: curTok.explain };
                          const nextUnsolved = tokens.find((t) => !solvedMap[t.id]);
                          if (nextUnsolved) activeToken = nextUnsolved.id;
                        } else {
                          lastFeedback = {
                            ok: false,
                            text: `再看一次 "${curTok.text}" 的角色：它是可以被指称、归类进抽屉的名词概念（RU），还是修饰/操作 RU 的动词/形容词（Associated Language）？`,
                          };
                        }
                        draw();
                      },
                    },
                    ch.label
                  )
                )
              )
            )
          );
        }

        if (lastFeedback) {
          root.appendChild(
            h(
              'div',
              { class: `ru-callout ${lastFeedback.ok ? 'tone-success' : 'tone-warn'}` },
              h('strong', {}, lastFeedback.ok ? '✅ 命中：' : '🔍 提示：'),
              lastFeedback.text
            )
          );
        }

        if (solvedCount === tokens.length) {
          root.appendChild(
            h(
              'div',
              { class: 'ru-callout tone-success' },
              h('strong', {}, '🔓 完整因果链已点亮（Full Causal Chain Unlocked）：'),
              h('div', { style: { marginTop: '0.35rem', fontWeight: 700 } }, p.chain)
            )
          );
        }
      }

      draw();
    }
  );

  /* ------------------------------------------------------------------------
     3. Contrast-Humor Shareable Minimalist Language Quiz
        "测测你的「英文表达词库偏科症」/ What's Your Domain Vocabulary Profile?"
     ------------------------------------------------------------------------ */
  const VOCAB_QUIZ = {
    zh: {
      badge: '60 秒极简反差测试 · 可截图分享',
      langBtn: 'Switch to EN',
      progress: (i, n) => `第 ${i + 1} / ${n} 题`,
      copyBtn: '复制战绩去晒圈',
      copiedBtn: '已复制，快发群里对照！',
      downloadBtn: '保存词库诊断海报 PNG',
      retryBtn: '重测一次',
      rxLabel: 'Stage 3 语言升级处方（下一句地道英文）',
      watermark: 'Concepts Need a Place · 个人语言安置系统',
      questions: [
        {
          q: '连续两天没睡好，你要用英文跟外国同事解释「我今天脑子转不动」，最可能脱口而出的是？',
          opts: [
            { text: '"I am very tired today, my brain is very bad."（四个词走天下）', type: 'minimalist' },
            { text: '脑子里闪过 cognition、fatigue、insomnia，但不知道配哪个动词', type: 'collector' },
            { text: '先把中文「睡眠不足影响脑力」逐字翻译成十几个词，说到一半卡壳', type: 'decoder' },
            { text: '"My sleepy is very low efficiency."（形容词直接当主语硬造）', type: 'mixer' },
            { text: '"Sleep debt depleted my mental energy—I\'ll tackle deep work after a break."', type: 'callable' },
          ],
        },
        {
          q: '读一篇英文科技/商业长文，里面连续出现 attention residue、platform rule、opportunity cost，你的阅读体验是？',
          opts: [
            { text: '自动大脑过滤成：「哦，总之就是很忙、很贵、很难」', type: 'minimalist' },
            { text: '每个词我都背过中文释义！但连在一起还是觉得像天书', type: 'collector' },
            { text: '每读两行停下来点一次划词翻译，读完末尾忘了开头', type: 'decoder' },
            { text: '把 attention、efficient、quickly 全部记在同一张生词表里', type: 'mixer' },
            { text: '一眼归位到 Mind / Society / Value，顺着因果链丝滑读完', type: 'callable' },
          ],
        },
        {
          q: '你想用英文告诉同事「这不是拒绝你，而是我的下班时间边界」，你会怎么说？',
          opts: [
            { text: '"Sorry I am very busy tonight, maybe next time haha."', type: 'minimalist' },
            { text: '知道 boundary 这个词，但怕用错搭配，最后干脆回了个 "OK"', type: 'collector' },
            { text: '打开翻译软件输入中文，复制一段像法律合同一样的生硬英文', type: 'decoder' },
            { text: '"My boundary is no tonight, please don\'t angry."', type: 'mixer' },
            { text: '"This isn\'t rejection—it\'s my time boundary; I\'ll review it Monday at 10 AM."', type: 'callable' },
          ],
        },
        {
          q: '你平时整理英语笔记/概念库，打开一看最像下面哪种现场？',
          opts: [
            { text: '几乎不整理，全靠 good / bad / nice / problem 四个万能词撑场', type: 'minimalist' },
            { text: '按 A-Z 排了 5000 个孤立单词，没有一个例句和动词搭配', type: 'collector' },
            { text: '每篇英文文章下面贴满逐句双语机翻，从不提炼核心 RU', type: 'decoder' },
            { text: '动词、形容词、副词、名词全混在一个「高级词汇」列表里', type: 'mixer' },
            { text: '按八大生活域安置核心 RU，旁边只挂高频搭配动词和 1 句调用句', type: 'callable' },
          ],
        },
        {
          q: '给 AI 写英文 Prompt 时，你想让它「别编造数据，先核验来源」，你通常会打？',
          opts: [
            { text: '"Please write a very good and true report, don\'t be wrong."', type: 'minimalist' },
            { text: '塞了一堆专业术语，但忘了写清楚约束条件和验收标准', type: 'collector' },
            { text: '先写一段很长的中文，丢进翻译器转成英文再贴给 AI', type: 'decoder' },
            { text: '"Make your fluent very evidence and no hallucinate."', type: 'mixer' },
            { text: '"Separate fluency from evidence: verify every claim against primary sources."', type: 'callable' },
          ],
        },
        {
          q: '读完一章英文方法论书，别人问你「这章讲了啥」，你的现场表现是？',
          opts: [
            { text: '「写得特别好！特别有用！具体词我忘了……」', type: 'minimalist' },
            { text: '能报出 6 个高级英文名词，但串不成一句完整因果链', type: 'collector' },
            { text: '得翻开书重新逐句默读一遍才能复述', type: 'decoder' },
            { text: '中英文词性乱飞：「它就是让你更 efficient 地把 workflow 给 important 一下」', type: 'mixer' },
            { text: '用 2 个核心 RU + 精准动词，30 秒讲清整条因果链', type: 'callable' },
          ],
        },
      ],
      archetypes: {
        minimalist: {
          tag: '词库诊断 · 极简生存派',
          name: '「Very Good」万能词汇侠',
          latin: 'Homo Very-Goodus',
          roast: '八大生活领域、三百个精密概念，在你嘴里全部被压缩成了 good、bad、busy、tired 四个金刚词。不是你想法简单，是你的词库分辨率还停留在 240p。',
          stats: [
            { label: '万能词复用率', val: 98, tone: 'warn' },
            { label: '领域词汇分辨率', val: 18, tone: 'danger' },
            { label: '表达省力指数', val: 95, tone: 'accent' },
          ],
          rx: '「今天起，每遇一次 tired/busy/good，就换成一个精准 RU：sleep debt / unsplit project / acceptance criteria。」',
        },
        collector: {
          tag: '词库诊断 · 孤岛屯词派',
          name: '「名词孤岛」背词收藏家',
          latin: 'Nounus Isolatus',
          roast: '单词表里躺着 8,000 个高级名词，可一到真要造句，它们集体装不认识你——因为你只背了孤立词条，从没给每个 RU 配上围绕它运转的动词和形容词。',
          stats: [
            { label: '被动认词量', val: 94, tone: 'teal' },
            { label: '搭配动词调用率', val: 21, tone: 'danger' },
            { label: '张嘴卡壳概率', val: 87, tone: 'warn' },
          ],
          rx: '「别再背孤立名词！每个核心 RU 绑定 2 个高频动词（如 sleep debt + accumulate/repay）。」',
        },
        decoder: {
          tag: '词库诊断 · 逐字翻译派',
          name: '「逐字查词」词典解码器',
          latin: 'Decodorus Literalus',
          roast: '你的阅读速度取决于划词翻译的弹窗速度。单个单词明明都眼熟，一旦连成跨领域因果链，脑内缓存就瞬间溢出——因为你还没把词安置进领域地图。',
          stats: [
            { label: '划词插件依赖度', val: 96, tone: 'danger' },
            { label: '因果链直读流畅度', val: 24, tone: 'warn' },
            { label: '耐心毅力值', val: 92, tone: 'accent' },
          ],
          rx: '「读英文前先扫一眼它在哪个域说话（Body/Work/Society），熟悉 8 域骨架后就不再逐字卡壳。」',
        },
        mixer: {
          tag: '词库诊断 · 词性混装派',
          name: '「词性串台」概念混装党',
          latin: 'Mixus Pos-Chaoticus',
          roast: '你擅长把 efficient、quickly、important 直接塞进知识树主干，顺手把动词当名词用。树干一旦混进形容词和副词，整个语言系统就会瞬间失去挂载点。',
          stats: [
            { label: '词性自由发挥度', val: 95, tone: 'warn' },
            { label: 'RU 主树纯度', val: 26, tone: 'danger' },
            { label: '语法脑洞指数', val: 90, tone: 'accent' },
          ],
          rx: '「守住铁律：名词性 RU 住主树（efficiency / priority），动词形容词留在外圈当关联语言。」',
        },
        callable: {
          tag: '词库诊断 · 稀有母语级',
          name: '「八域可调用」RU 大师',
          latin: 'Callabilis Octo-Lingua',
          roast: '核心 RU 稳稳坐在八大领域抽屉里，搭配动词随叫随到。你读英文不再逐字解码，而是直接顺着因果链高速滑行——这才是语言系统真正长活的样子。',
          stats: [
            { label: '表达精度分辨率', val: 95, tone: 'success' },
            { label: 'RU + 动词搭配流畅度', val: 93, tone: 'teal' },
            { label: '划词卡顿率', val: 9, tone: 'accent' },
          ],
          rx: '「进入 Stage 4 实战：遇到陌生英文新词，30 秒现场给它安家并造出一句调用句。」',
        },
      },
      shareText: (a) =>
        `我刚测了《英文表达词库偏科症》，结果是【${a.name} (${a.latin})】！\n${a.roast}\n语言处方：${a.rx}\n——来自《Concepts Need a Place》Stage 3`,
    },
    en: {
      badge: '60-Sec Contrast-Humor Language Quiz · Screenshot Ready',
      langBtn: '切换中文',
      progress: (i, n) => `Question ${i + 1} / ${n}`,
      copyBtn: 'Copy Share Text',
      copiedBtn: 'Copied! Send to a friend',
      downloadBtn: 'Save Poster Card PNG',
      retryBtn: 'Retake Quiz',
      rxLabel: 'Stage 3 Language Rx (Your Next Callable Line)',
      watermark: 'Concepts Need a Place · Personal Language System',
      questions: [
        {
          q: 'After two bad nights of sleep, you need to explain your brain fog in English. What actually comes out?',
          opts: [
            { text: '"I am very tired today, my brain is very bad."', type: 'minimalist' },
            { text: 'You recall "fatigue" and "cognition," but freeze on which verb goes with them', type: 'collector' },
            { text: 'You translate a 15-word sentence word-by-word in your head and stall halfway', type: 'decoder' },
            { text: '"My sleepy is very low efficiency today."', type: 'mixer' },
            { text: '"Sleep debt depleted my mental energy—I\'ll tackle deep work after a break."', type: 'callable' },
          ],
        },
        {
          q: 'An English essay chains "attention residue," "platform rule," and "opportunity cost." Your reading flow?',
          opts: [
            { text: 'Mentally flattens into: "Basically busy, unfair, and expensive."', type: 'minimalist' },
            { text: 'You memorized every single word once, yet the paragraph still feels foggy', type: 'collector' },
            { text: 'You click a popup dictionary every two lines and forget the thesis by the end', type: 'decoder' },
            { text: 'You save "attention," "efficient," and "quickly" into the same flat vocab list', type: 'mixer' },
            { text: 'Each RU snaps into Mind / Society / Value and you glide straight through the causal chain', type: 'callable' },
          ],
        },
        {
          q: 'You want to tell a coworker in English: "This isn\'t rejection—it\'s my off-hours limit." You type…',
          opts: [
            { text: '"Sorry I am very busy tonight, maybe next time haha."', type: 'minimalist' },
            { text: 'You know the word "boundary," fear weird phrasing, and just reply "Sure!"', type: 'collector' },
            { text: 'You paste a stiff machine-translated paragraph that sounds like a legal notice', type: 'decoder' },
            { text: '"My boundary is no tonight, please don\'t angry."', type: 'mixer' },
            { text: '"This isn\'t rejection—it\'s my time boundary; I\'ll review it Monday at 10 AM."', type: 'callable' },
          ],
        },
        {
          q: 'Opening your personal vocabulary or concept notes looks most like…',
          opts: [
            { text: 'Empty—good, bad, busy, and problem do 90% of the heavy lifting', type: 'minimalist' },
            { text: '5,000 alphabetical nouns with zero orbiting verbs or use sentences', type: 'collector' },
            { text: 'Full bilingual translations of articles with zero extracted RUs', type: 'decoder' },
            { text: 'Verbs, adjectives, adverbs, and nouns dumped into one giant "Advanced Words" list', type: 'mixer' },
            { text: 'Clean domain containers holding core RUs + orbiting verbs + 1 callable sentence', type: 'callable' },
          ],
        },
        {
          q: 'Prompting an LLM in English not to fabricate numbers, you write…',
          opts: [
            { text: '"Please write a very good and true report, don\'t be wrong."', type: 'minimalist' },
            { text: 'You drop fancy jargon but omit explicit constraints and acceptance criteria', type: 'collector' },
            { text: 'You draft a long paragraph in your native language and run it through a translator', type: 'decoder' },
            { text: '"Make your fluent very evidence and no hallucinate."', type: 'mixer' },
            { text: '"Separate fluency from evidence: verify every claim against primary sources."', type: 'callable' },
          ],
        },
        {
          q: 'Someone asks what the English chapter you just read was about. You…',
          opts: [
            { text: '"So good! Super useful! Forgot the exact words though…"', type: 'minimalist' },
            { text: 'Name 6 fancy nouns but struggle to connect them into one causal sentence', type: 'collector' },
            { text: 'Have to reopen the book and reread line by line to summarize', type: 'decoder' },
            { text: 'Mix parts of speech freely: "It makes your workflow more efficient and important."', type: 'mixer' },
            { text: 'Pair 2 core RUs with sharp verbs and summarize the full causal chain in 30 seconds', type: 'callable' },
          ],
        },
      ],
      archetypes: {
        minimalist: {
          tag: 'VOCAB PROFILE · 240P SURVIVOR',
          name: 'The "Very Good" Minimalist',
          latin: 'Homo Very-Goodus',
          roast: 'Eight rich life domains compressed into four immortal words: good, bad, busy, and tired. Your thinking isn\'t blurry—your active vocabulary is just stuck at 240p.',
          stats: [
            { label: 'All-Purpose Word Reuse', val: 98, tone: 'warn' },
            { label: 'Domain Vocab Resolution', val: 18, tone: 'danger' },
            { label: 'Zero-Friction Survival', val: 95, tone: 'accent' },
          ],
          rx: '"Swap one vague word a day for a placed RU: tired → sleep debt; busy → unsplit project."',
        },
        collector: {
          tag: 'VOCAB PROFILE · LONELY NOUNS',
          name: 'The Lonely-Noun Collector',
          latin: 'Nounus Isolatus',
          roast: '8,000 impressive nouns live in your flashcards, yet none of them speak up in conversation—because you never paired each RU with its orbiting verbs and adjectives.',
          stats: [
            { label: 'Passive Word Recognition', val: 94, tone: 'teal' },
            { label: 'Collocation Verb Recall', val: 21, tone: 'danger' },
            { label: 'Mid-Sentence Freeze Rate', val: 87, tone: 'warn' },
          ],
          rx: '"Never store a lonely noun—pair every RU with 2 core verbs (e.g., sleep debt + accumulate/repay)."',
        },
        decoder: {
          tag: 'VOCAB PROFILE · POPUP READER',
          name: 'Word-by-Word Dictionary Decoder',
          latin: 'Decodorus Literalus',
          roast: 'Your reading speed equals your popup-dictionary latency. Individual words look familiar, yet full causal chains stall because terms aren\'t anchored to domain maps.',
          stats: [
            { label: 'Popup Dictionary Reliance', val: 96, tone: 'danger' },
            { label: 'Causal-Chain Flow', val: 24, tone: 'warn' },
            { label: 'Reading Stamina', val: 92, tone: 'accent' },
          ],
          rx: '"Spot which domain is speaking first—familiar containers let you read causal chains without pausing."',
        },
        mixer: {
          tag: 'VOCAB PROFILE · POS CHAOS',
          name: 'Cross-POS Spine Mixer',
          latin: 'Mixus Pos-Chaoticus',
          roast: 'You drop "efficient," "quickly," and "important" straight into your tree spine. Once adjectives and adverbs crowd the trunk, concepts lose their stable hooks.',
          stats: [
            { label: 'Part-of-Speech Freestyle', val: 95, tone: 'warn' },
            { label: 'RU Spine Purity', val: 26, tone: 'danger' },
            { label: 'Creative Grammar Improv', val: 90, tone: 'accent' },
          ],
          rx: '"Keep nominal RUs on the spine (efficiency / priority); keep verbs & adjectives orbiting outside."',
        },
        callable: {
          tag: 'VOCAB PROFILE · CALLABLE FLUENCY',
          name: '8-Domain Callable Speaker',
          latin: 'Callabilis Octo-Lingua',
          roast: 'Core RUs sit cleanly in all eight domain drawers with sharp verbs ready on call. You read dense English causal chains at full speed without stopping to decode.',
          stats: [
            { label: 'Semantic Resolution', val: 95, tone: 'success' },
            { label: 'RU + Verb Collocation Flow', val: 93, tone: 'teal' },
            { label: 'Dictionary Pause Rate', val: 9, tone: 'accent' },
          ],
          rx: '"Ready for Stage 4: place brand-new English terms on the fly in 30 seconds."',
        },
      },
      shareText: (a) =>
        `I just took the Domain Vocabulary Profile Quiz and got [${a.name} (${a.latin})]!\n${a.roast}\nLanguage Rx: ${a.rx}\n— from "Concepts Need a Place" Stage 3`,
    },
  };

  function wrapPosterText(ctx, text, x, y, maxWidth, lineHeight) {
    const isCJK = /[\u4e00-\u9fff]/.test(text);
    const units = isCJK ? text.split('') : text.split(' ');
    let line = '';
    let curY = y;
    for (let i = 0; i < units.length; i++) {
      const sep = isCJK ? '' : (line ? ' ' : '');
      const test = line + sep + units[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, curY);
        line = units[i];
        curY += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) {
      ctx.fillText(line, x, curY);
      curY += lineHeight;
    }
    return curY;
  }

  function downloadVocabPoster(arch, copy) {
    const canvas = document.createElement('canvas');
    const W = 900;
    const H = 1080;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(1, '#1e1b4b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(45, 212, 191, 0.4)';
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 36, W - 72, H - 72);

    ctx.fillStyle = 'rgba(45, 212, 191, 0.16)';
    ctx.fillRect(72, 78, 430, 42);
    ctx.fillStyle = '#2dd4bf';
    ctx.font = '700 20px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(arch.tag, 90, 106);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 50px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    let y = wrapPosterText(ctx, arch.name, 72, 188, W - 144, 62);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'italic 24px Georgia, serif';
    ctx.fillText(arch.latin, 72, y + 6);
    y += 56;

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '500 26px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    y = wrapPosterText(ctx, arch.roast, 72, y, W - 144, 42);
    y += 34;

    const toneColors = {
      danger: '#f87171',
      warn: '#fbbf24',
      accent: '#38bdf8',
      teal: '#2dd4bf',
      success: '#34d399',
    };
    arch.stats.forEach((s) => {
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '600 22px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.fillText(s.label, 72, y);
      ctx.fillStyle = toneColors[s.tone] || '#38bdf8';
      ctx.fillText(`${s.val}%`, W - 140, y);

      ctx.fillStyle = '#334155';
      ctx.fillRect(72, y + 14, W - 144, 16);
      ctx.fillStyle = toneColors[s.tone] || '#38bdf8';
      ctx.fillRect(72, y + 14, Math.round(((W - 144) * s.val) / 100), 16);
      y += 66;
    });

    y += 18;
    ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.fillRect(72, y, W - 144, 155);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(72, y, 8, 155);
    ctx.font = '700 20px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(copy.rxLabel, 100, y + 38);
    ctx.fillStyle = '#f1f5f9';
    ctx.font = '600 24px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    wrapPosterText(ctx, arch.rx, 100, y + 80, W - 200, 36);

    ctx.fillStyle = '#64748b';
    ctx.font = '600 20px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(copy.watermark, 72, H - 64);

    const link = document.createElement('a');
    link.download = 'domain-vocab-profile.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  R.register(
    'stage3-vocab-profile-quiz',
    {
      badge: '60-Sec Contrast-Humor Language Quiz · 极简反差测试',
      title: '测测你的「英文表达词库偏科症」/ Your Domain Vocabulary Profile',
      subtitle: '6 deadpan English reading & speaking dilemmas — get a screenshot-ready vocabulary diagnostic poster card.',
    },
    (root, { h, meter }) => {
      let lang = 'zh';
      let step = 0;
      let scores = { minimalist: 0, collector: 0, decoder: 0, mixer: 0, callable: 0 };

      function draw() {
        root.innerHTML = '';
        const copy = VOCAB_QUIZ[lang];
        const total = copy.questions.length;

        root.appendChild(
          h(
            'div',
            { class: 'ru-row', style: { justifyContent: 'space-between' } },
            h('span', { class: 'ru-chip' }, step < total ? copy.progress(step, total) : copy.badge),
            h(
              'button',
              {
                type: 'button',
                class: 'ru-btn ru-btn-sm ru-btn-ghost',
                onClick: () => {
                  lang = lang === 'zh' ? 'en' : 'zh';
                  draw();
                },
              },
              copy.langBtn
            )
          )
        );

        if (step < total) {
          const pct = Math.round(((step + 1) / total) * 100);
          root.appendChild(
            h(
              'div',
              { class: 'ru-meter-track', style: { height: '6px' } },
              h('div', { class: 'ru-meter-fill tone-teal', style: { width: `${pct}%` } })
            )
          );

          const item = copy.questions[step];
          root.appendChild(h('div', { class: 'ru-quiz-question' }, item.q));

          const list = h('div', { class: 'ru-quiz-options' });
          const letters = ['A', 'B', 'C', 'D', 'E'];
          item.opts.forEach((opt, idx) => {
            list.appendChild(
              h(
                'button',
                {
                  type: 'button',
                  class: 'ru-quiz-opt',
                  onClick: () => {
                    scores[opt.type] += 1;
                    step += 1;
                    draw();
                  },
                },
                h('span', { class: 'ru-quiz-letter' }, letters[idx]),
                h('span', {}, opt.text)
              )
            );
          });
          root.appendChild(list);
        } else {
          const winnerKey = Object.keys(scores).reduce((best, k) =>
            scores[k] > scores[best] ? k : best
          );
          const arch = copy.archetypes[winnerKey];

          const poster = h(
            'div',
            { class: 'ru-share-poster' },
            h('div', { class: 'ru-poster-tag' }, arch.tag),
            h('div', { class: 'ru-poster-name' }, arch.name),
            h('div', { class: 'ru-poster-latin' }, arch.latin),
            h('p', { class: 'ru-poster-roast' }, arch.roast),
            h(
              'div',
              { class: 'ru-poster-stats' },
              arch.stats.map((s) =>
                meter({ label: s.label, value: s.val, max: 100, tone: s.tone, suffix: '%' })
              )
            ),
            h(
              'div',
              { class: 'ru-poster-rx' },
              h('div', { class: 'ru-poster-rx-label' }, copy.rxLabel),
              h('div', { class: 'ru-poster-rx-text' }, arch.rx)
            ),
            h('div', { class: 'ru-poster-foot' }, copy.watermark)
          );
          root.appendChild(poster);

          const copyBtn = h(
            'button',
            {
              type: 'button',
              class: 'ru-btn ru-btn-primary',
              onClick: () => {
                const txt = copy.shareText(arch);
                if (navigator.clipboard && navigator.clipboard.writeText) {
                  navigator.clipboard.writeText(txt).then(() => {
                    copyBtn.textContent = copy.copiedBtn;
                    setTimeout(() => {
                      copyBtn.textContent = copy.copyBtn;
                    }, 2200);
                  });
                } else {
                  copyBtn.textContent = copy.copiedBtn;
                }
              },
            },
            copy.copyBtn
          );

          const dlBtn = h(
            'button',
            {
              type: 'button',
              class: 'ru-btn',
              onClick: () => downloadVocabPoster(arch, copy),
            },
            copy.downloadBtn
          );

          const retryBtn = h(
            'button',
            {
              type: 'button',
              class: 'ru-btn ru-btn-ghost',
              onClick: () => {
                step = 0;
                scores = { minimalist: 0, collector: 0, decoder: 0, mixer: 0, callable: 0 };
                draw();
              },
            },
            copy.retryBtn
          );

          root.appendChild(h('div', { class: 'ru-row' }, copyBtn, dlBtn, retryBtn));
        }
      }

      draw();
    }
  );
})(window);
