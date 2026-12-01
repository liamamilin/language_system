/* ==========================================================================
   RUToys — Seed → Tension → Growth Interactive Games & Shareable Mini-Test
   1. viral-concept-hoarder-quiz (Minimalist contrast-humor shareable quiz)
   2. seed-callable-duel (2-min game: Dictionary Brain vs. Placed Brain)
   3. growth-tension-simulator (2-min evolution toy: Tension forces each stage)
   ========================================================================== */
(function (global) {
  'use strict';

  const R = global.RUToys;
  if (!R) return;

  /* ------------------------------------------------------------------------
     1. Minimalist Contrast-Humor Shareable Mini-Test
        "测测你的「大脑概念违建度」 / Your Brain's Concept-Hoarding Archetype"
     ------------------------------------------------------------------------ */
  const QUIZ_DATA = {
    zh: {
      badge: '60 秒极简反差小测试 · 可截图分享',
      title: '测测你的「大脑概念违建度」',
      subtitle: '6 道扎心日常题，45 秒测出你收藏的干货在脑子里到底住在哪里',
      langBtn: 'Switch to EN',
      progress: (i, n) => `第 ${i + 1} / ${n} 题`,
      copyBtn: '复制战绩文案',
      copiedBtn: '已复制，快去发群里！',
      downloadBtn: '保存截图卡片 PNG',
      retryBtn: '再测一次',
      rxLabel: 'RU 树处方（下一句能改变行动的话）',
      watermark: 'Concepts Need a Place · 概念需要位置',
      questions: [
        {
          q: '凌晨 2 点刷到一篇《多巴胺戒断指南》，你的第一反应是？',
          opts: [
            { text: '立刻收藏进「明天必看」文件夹，然后接着刷到 3 点', type: 'hoarder' },
            { text: '痛骂自己毫无自制力，顺手买了个 299 元的自律 App', type: 'prosecutor' },
            { text: '转发给同样熬夜的朋友，并精准科普什么是奖赏回路', type: 'theorist' },
            { text: '给它贴个「睡眠负债」标签，关掉手机先去睡觉', type: 'architect' },
          ],
        },
        {
          q: '连续两天只睡 5 小时，盯着空白文档发呆 40 分钟，你脑内的旁白是？',
          opts: [
            { text: '「我收藏的 87 个写作框架怎么一个都想不起来？」', type: 'hoarder' },
            { text: '「我真是个懒惰、拖延、没有前途的废物」', type: 'prosecutor' },
            { text: '「这显然是前额叶皮层疲劳……但我还是写不出来」', type: 'theorist' },
            { text: '「这不是懒，是睡眠负债导致脑力掉线，先补觉再写」', type: 'architect' },
          ],
        },
        {
          q: 'AI 给你吐出一段文采飞扬、排比工整、但毫无证据的废话，你会？',
          opts: [
            { text: '哇写得真高级，先存进知识库，以后肯定用得上', type: 'hoarder' },
            { text: '觉得 AI 比我聪明一百倍，瞬间陷入存在主义焦虑', type: 'prosecutor' },
            { text: '跟朋友大谈特谈「大语言模型的幻觉机制」，但忘了核实原文', type: 'theorist' },
            { text: '冷静拆解：流畅度 ≠ 证据，立刻核查原始出处', type: 'architect' },
          ],
        },
        {
          q: '同事周五晚上 9 点发来微信：「在吗，有个小忙」，你的操作是？',
          opts: [
            { text: '立刻打开 B 站搜索《如何优雅拒绝别人》并收藏 6 个视频', type: 'hoarder' },
            { text: '内心在尖叫，手上却秒回「在的在的」，怕被说不合群', type: 'prosecutor' },
            { text: '心里默背一遍「个人边界理论」，然后回了个「好吧我看看」', type: 'theorist' },
            { text: '回复：「这不是拒绝，但我今晚下线了，周一上午 10 点给你处理」', type: 'architect' },
          ],
        },
        {
          q: '你手机里的「干货收藏夹」目前更像什么？',
          opts: [
            { text: '赛博兵马俑：整齐排列，气势恢宏，从未出土', type: 'hoarder' },
            { text: '罪证陈列馆：每次打开都在提醒我「你又没学完」', type: 'prosecutor' },
            { text: '高端词汇词典：聊天时能甩出术语，自己遇事全忘光', type: 'theorist' },
            { text: '精简工具箱：只留高频调用的少数概念，旧的定期清理', type: 'architect' },
          ],
        },
        {
          q: '一个项目卡住一周毫无进展，你最常做的「假装在推进」是？',
          opts: [
            { text: '花 3 小时把 Notion 封面和配色换成极简莫兰迪风', type: 'hoarder' },
            { text: '深夜发朋友圈反思：是不是我童年缺乏抗挫力？', type: 'prosecutor' },
            { text: '买一本《深度工作》读完目录，觉得自己已经掌握精髓', type: 'theorist' },
            { text: '停下自责，把它拆成一个 15 分钟能做完的单一行动任务', type: 'architect' },
          ],
        },
      ],
      archetypes: {
        hoarder: {
          tag: '大脑违建等级 · SSS',
          name: '赛博兵马俑收藏家',
          latin: 'Homo Collectus Digitalis',
          roast: '你的收藏夹里住着 300 位顶级思想家，现实中却连周三下午 3 点的犯困都打不过。收藏那一秒的多巴胺，就是你和这个概念最后的缘分。',
          stats: [
            { label: '收藏夹通胀率', val: 98, tone: 'danger' },
            { label: '概念调用率', val: 11, tone: 'warn' },
            { label: '假装在学习演技', val: 94, tone: 'accent' },
          ],
          rx: '「收藏不是安置。如果一个词不能帮我说出下一句行动，今天就把它留在门外。」',
        },
        prosecutor: {
          tag: '大脑违建等级 · SS+',
          name: '道德自我审判官',
          latin: 'Auto-Prosecutor Maximus',
          roast: '睡 4 小时写不出稿，你的第一反应不是补觉，而是怀疑自己灵魂不够高尚。你擅长把所有身体、流程与市场问题，一键打包成「我不够自律」。',
          stats: [
            { label: '道德自责敏感度', val: 99, tone: 'danger' },
            { label: '领域坍缩指数', val: 92, tone: 'warn' },
            { label: '对自己温柔程度', val: 8, tone: 'teal' },
          ],
          rx: '「这不是我懒，而是睡眠负债 + 任务未拆分。先修底盘，再谈意志力。」',
        },
        theorist: {
          tag: '大脑违建等级 · S',
          name: '理论懂王·嘴瓢大师',
          latin: 'Theorista Fluentis',
          roast: '你能把「非暴力沟通」讲成 TED 演讲，但同事周五晚 9 点发来「在吗」，你还是秒回「在的在的」。你的大脑是百科全书，嘴巴却停留在出厂设置。',
          stats: [
            { label: '嘴瓢但懂王指数', val: 96, tone: 'accent' },
            { label: '临场调用延迟', val: 88, tone: 'warn' },
            { label: '词典词汇量', val: 95, tone: 'teal' },
          ],
          rx: '「识别不等于可调用。给每个核心概念配一句 15 字以内的现场台词。」',
        },
        architect: {
          tag: '大脑违建等级 · 稀缺物种',
          name: '概念安置建筑师',
          latin: 'Architectus Callabilis',
          roast: '别人还在把情绪当事实、把缺觉当懒惰，你已经冷静地给问题贴好了门牌号。恭喜，你的大脑不是杂物间，而是一套活的语言运行系统。',
          stats: [
            { label: '概念可调用率', val: 94, tone: 'success' },
            { label: '反领域坍缩护盾', val: 91, tone: 'teal' },
            { label: '收藏夹水分含量', val: 12, tone: 'accent' },
          ],
          rx: '「保持轻盈：每月做一次漂移检查，防止活系统悄悄变成博物馆。」',
        },
      },
      shareText: (a) =>
        `我刚测了《大脑概念违建度》，结果是【${a.name} (${a.latin})】！\n${a.roast}\nRU 树处方：${a.rx}\n——来自《Concepts Need a Place》`,
    },
    en: {
      badge: '60-Sec Minimalist Quiz · Screenshot Ready',
      title: "What's Your Brain's Concept-Hoarding Archetype?",
      subtitle: '6 deadpan everyday scenarios to see where your saved "insights" actually live',
      langBtn: '切换中文',
      progress: (i, n) => `Question ${i + 1} / ${n}`,
      copyBtn: 'Copy Shareable Result',
      copiedBtn: 'Copied! Ready to share',
      downloadBtn: 'Save Share Card PNG',
      retryBtn: 'Retake Quiz',
      rxLabel: 'RU Tree Prescription (Your Next Callable Sentence)',
      watermark: 'Concepts Need a Place · RU Tree',
      questions: [
        {
          q: 'At 2 AM you find a thread on "Dopamine Detox." Your first move?',
          opts: [
            { text: 'Bookmark it into "Read Tomorrow," then keep scrolling until 3 AM', type: 'hoarder' },
            { text: 'Call yourself undisciplined and buy a $49 focus app', type: 'prosecutor' },
            { text: 'DM it to a friend with a mini-lecture on reward loops', type: 'theorist' },
            { text: 'Tag it under Sleep Debt, lock the phone, and go to sleep', type: 'architect' },
          ],
        },
        {
          q: 'After two 5-hour nights, you stare at a blank doc for 40 minutes. Inner monologue?',
          opts: [
            { text: '"Why can\'t I recall any of the 87 writing frameworks I saved?"', type: 'hoarder' },
            { text: '"I am just lazy and fundamentally broken."', type: 'prosecutor' },
            { text: '"Classic prefrontal fatigue… still can\'t type a word though."', type: 'theorist' },
            { text: '"This is sleep debt draining mental energy, not laziness. Rest first."', type: 'architect' },
          ],
        },
        {
          q: 'An AI hands you a silky, eloquent paragraph with zero real evidence. You…',
          opts: [
            { text: 'Save it to your knowledge base—looks super smart!', type: 'hoarder' },
            { text: 'Spiral into existential dread that AI writes better than you', type: 'prosecutor' },
            { text: 'Explain "LLM hallucinations" to a coworker, still forget to fact-check', type: 'theorist' },
            { text: 'Separate fluency from evidence and verify the primary source', type: 'architect' },
          ],
        },
        {
          q: 'Coworker texts at 9 PM Friday: "Quick favor?" You…',
          opts: [
            { text: 'Watch 4 YouTube videos on "How to Say No Gracefully" and save 6 more', type: 'hoarder' },
            { text: 'Scream internally while instantly replying "Sure, happy to!"', type: 'prosecutor' },
            { text: 'Mentally recite boundary theory, then reply "Okay let me look"', type: 'theorist' },
            { text: 'Reply: "This isn\'t rejection—I\'m offline tonight, I\'ll review Monday at 10 AM."', type: 'architect' },
          ],
        },
        {
          q: 'Your phone\'s "Saved / Read Later" folder currently resembles…',
          opts: [
            { text: 'A digital terracotta army: neatly lined up, never unearthed', type: 'hoarder' },
            { text: 'An evidence locker proving you never finish anything', type: 'prosecutor' },
            { text: 'A fancy dictionary you quote at parties but forget in crises', type: 'theorist' },
            { text: 'A lean toolbox of callable concepts you prune regularly', type: 'architect' },
          ],
        },
        {
          q: 'A project has been stuck for a week. Your favorite way to "pretend to progress"?',
          opts: [
            { text: 'Spend 3 hours redesigning the Notion cover and color palette', type: 'hoarder' },
            { text: 'Question your childhood resilience at midnight', type: 'prosecutor' },
            { text: 'Buy Deep Work, read the Table of Contents, feel enlightened', type: 'theorist' },
            { text: 'Drop the guilt and carve out one 15-minute Single Action Task', type: 'architect' },
          ],
        },
      ],
      archetypes: {
        hoarder: {
          tag: 'CONCEPT HOARDING · TIER SSS',
          name: 'Cyber-Squirrel Collector',
          latin: 'Homo Collectus Digitalis',
          roast: 'Your bookmarks house 300 world-class thinkers, yet none of them show up to help you beat a 3 PM slump. The bookmark dopamine hit was the entire relationship.',
          stats: [
            { label: 'Bookmark Inflation', val: 98, tone: 'danger' },
            { label: 'Live Callability', val: 11, tone: 'warn' },
            { label: 'Productive-Looking Acting', val: 94, tone: 'accent' },
          ],
          rx: '"Saving is not placing. If a word cannot power a sentence today, leave it outside the gate."',
        },
        prosecutor: {
          tag: 'DOMAIN COLLAPSE · TIER SS+',
          name: 'Moral Self-Prosecutor',
          latin: 'Auto-Prosecutor Maximus',
          roast: 'You slept 4 hours and can\'t write—so naturally you put your soul on trial. You convert every body, workflow, and market limit into "I lack discipline."',
          stats: [
            { label: 'Self-Blame Sensitivity', val: 99, tone: 'danger' },
            { label: 'Domain Collapse Index', val: 92, tone: 'warn' },
            { label: 'Mercy Toward Self', val: 8, tone: 'teal' },
          ],
          rx: '"This is not laziness—it is sleep debt plus an undefined next step. Fix the base first."',
        },
        theorist: {
          tag: 'FLUENCY GAP · TIER S',
          name: 'Fluent-in-Theory, Tongue-Tied Master',
          latin: 'Theorista Fluentis',
          roast: 'You could give a TED talk on boundaries—yet one 9 PM "quick favor?" turns you into an instant yes-machine. Encyclopedia brain, factory-default mouth.',
          stats: [
            { label: 'Theory-vs-Action Gap', val: 96, tone: 'accent' },
            { label: 'Live Recall Latency', val: 88, tone: 'warn' },
            { label: 'Jargon Vocabulary', val: 95, tone: 'teal' },
          ],
          rx: '"Recognition is not use. Pair every core concept with one 12-word sentence you can actually say."',
        },
        architect: {
          tag: 'RARE SPECIES · CALLABLE BRAIN',
          name: 'Concept Placement Architect',
          latin: 'Architectus Callabilis',
          roast: 'While everyone else treats fatigue as a moral flaw and fluency as truth, you already gave the problem a street address and a next move.',
          stats: [
            { label: 'Live Callability', val: 94, tone: 'success' },
            { label: 'Anti-Collapse Shield', val: 91, tone: 'teal' },
            { label: 'Bookmark Bloat', val: 12, tone: 'accent' },
          ],
          rx: '"Stay light: run a monthly drift check so your living tree never hardens into a museum."',
        },
      },
      shareText: (a) =>
        `I just took the Concept-Hoarding Quiz and got [${a.name} (${a.latin})]!\n${a.roast}\nRU Tree Rx: ${a.rx}\n— from "Concepts Need a Place"`,
    },
  };

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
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

  function downloadResultCardPNG(arch, copy) {
    const canvas = document.createElement('canvas');
    const W = 900;
    const H = 1080;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Background gradient (editorial dark poster)
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(1, '#1e293b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Subtle border frame
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 36, W - 72, H - 72);

    // Tag pill
    ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.fillRect(72, 78, 360, 42);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '700 20px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(arch.tag, 90, 106);

    // Archetype Name
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 50px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    let y = wrapCanvasText(ctx, arch.name, 72, 188, W - 144, 62);

    // Latin taxonomy
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'italic 24px Georgia, serif';
    ctx.fillText(arch.latin, 72, y + 6);
    y += 56;

    // Roast text
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '500 26px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    y = wrapCanvasText(ctx, arch.roast, 72, y, W - 144, 42);
    y += 34;

    // Stats bars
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

      // Track
      ctx.fillStyle = '#334155';
      ctx.fillRect(72, y + 14, W - 144, 16);
      // Fill
      ctx.fillStyle = toneColors[s.tone] || '#38bdf8';
      ctx.fillRect(72, y + 14, Math.round(((W - 144) * s.val) / 100), 16);
      y += 66;
    });

    y += 18;
    // Prescription box
    ctx.fillStyle = 'rgba(13, 148, 136, 0.16)';
    ctx.fillRect(72, y, W - 144, 155);
    ctx.fillStyle = '#2dd4bf';
    ctx.fillRect(72, y, 8, 155);
    ctx.font = '700 20px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(copy.rxLabel, 100, y + 38);
    ctx.fillStyle = '#f1f5f9';
    ctx.font = '600 24px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    wrapCanvasText(ctx, arch.rx, 100, y + 80, W - 200, 36);

    // Footer watermark
    ctx.fillStyle = '#64748b';
    ctx.font = '600 20px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(copy.watermark, 72, H - 64);

    const link = document.createElement('a');
    link.download = 'concept-hoarder-card.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  R.register(
    'viral-concept-hoarder-quiz',
    {
      badge: '60-Sec Contrast-Humor Test · 极简反差测试',
      title: '测测你的「大脑概念违建度」/ Your Brain\'s Concept-Hoarding Archetype',
      subtitle: 'Play in 45 seconds — get a deadpan, screenshot-ready diagnostic poster card.',
    },
    (root, { h, meter }) => {
      let lang = 'zh';
      let step = 0;
      let scores = { hoarder: 0, prosecutor: 0, theorist: 0, architect: 0 };

      function draw() {
        root.innerHTML = '';
        const copy = QUIZ_DATA[lang];
        const total = copy.questions.length;

        // Top bar with language toggle + progress
        const topBar = h(
          'div',
          { class: 'ru-row', style: { justifyContent: 'space-between' } },
          h(
            'span',
            { class: 'ru-chip' },
            step < total ? copy.progress(step, total) : copy.badge
          ),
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
        );
        root.appendChild(topBar);

        if (step < total) {
          // Progress bar
          const pct = Math.round(((step + 1) / total) * 100);
          root.appendChild(
            h(
              'div',
              { class: 'ru-meter-track', style: { height: '6px' } },
              h('div', { class: 'ru-meter-fill tone-accent', style: { width: `${pct}%` } })
            )
          );

          const item = copy.questions[step];
          root.appendChild(
            h('div', { class: 'ru-quiz-question' }, item.q)
          );

          const list = h('div', { class: 'ru-quiz-options' });
          item.opts.forEach((opt, idx) => {
            const letter = ['A', 'B', 'C', 'D'][idx];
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
                h('span', { class: 'ru-quiz-letter' }, letter),
                h('span', {}, opt.text)
              )
            );
          });
          root.appendChild(list);
        } else {
          // Determine winning archetype
          const winnerKey = Object.keys(scores).reduce((best, k) =>
            scores[k] > scores[best] ? k : best
          );
          const arch = copy.archetypes[winnerKey];

          // Minimalist screenshot-ready poster card
          const statNodes = arch.stats.map((s) =>
            meter({ label: s.label, value: s.val, max: 100, tone: s.tone, suffix: '%' })
          );

          const poster = h(
            'div',
            { class: 'ru-share-poster' },
            h('div', { class: 'ru-poster-tag' }, arch.tag),
            h('div', { class: 'ru-poster-name' }, arch.name),
            h('div', { class: 'ru-poster-latin' }, arch.latin),
            h('p', { class: 'ru-poster-roast' }, arch.roast),
            h('div', { class: 'ru-poster-stats' }, statNodes),
            h(
              'div',
              { class: 'ru-poster-rx' },
              h('div', { class: 'ru-poster-rx-label' }, copy.rxLabel),
              h('div', { class: 'ru-poster-rx-text' }, arch.rx)
            ),
            h('div', { class: 'ru-poster-foot' }, copy.watermark)
          );
          root.appendChild(poster);

          // Action buttons: Copy text, Download PNG card, Retake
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
              onClick: () => downloadResultCardPNG(arch, copy),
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
                scores = { hoarder: 0, prosecutor: 0, theorist: 0, architect: 0 };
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

  /* ------------------------------------------------------------------------
     2. 2-Minute Language Game: Dictionary Brain vs. Placed Brain
        (Embedded in The Seed — teaches why recognition ≠ callability)
     ------------------------------------------------------------------------ */
  const DUEL_ROUNDS = [
    {
      scene: '周三下午 3 点，你睡了 5 小时，盯着屏幕 20 分钟写不出第一行字。/ 3 PM after 5h sleep; staring at a blank screen.',
      weak: {
        label: '词典脑 / 道德标签（Floating Label）',
        sentence: '「我今天真是太懒了，毫无自律可言。」/ "I am just lazy and undisciplined today."',
        clarity: 15,
        guilt: 90,
        why: '「懒」是模糊的道德标签，它只制造羞耻感，却不指向任何可执行的身体修复动作。/ "Lazy" is a moral label that triggers guilt without pointing to a physical fix.',
      },
      strong: {
        label: '安置脑 / 可调用句子（Callable Sentence）',
        sentence: '「这是睡眠负债导致的脑力掉线，先闭眼休息 20 分钟，再写 100 字草稿。」/ "Sleep debt drained my mental energy—rest 20m first, then draft 100 words."',
        clarity: 92,
        guilt: 12,
        why: '把模糊感受安置到「睡眠负债 → 脑力」后，动作立刻从「自责」切换为「恢复 + 降负载」。/ Placing the state under Sleep Debt shifts action from guilt to recovery.',
      },
    },
    {
      scene: '同事周五晚 9 点发消息：「能帮我今晚改下 PPT 吗？」/ Coworker at 9 PM Friday: "Can you fix these slides tonight?"',
      weak: {
        label: '词典脑 / 关系混淆（Floating Label）',
        sentence: '「如果我拒绝，他们一定会觉得我冷漠不合群。」/ "If I say no, they will think I am cold and unhelpful."',
        clarity: 20,
        guilt: 85,
        why: '把「时间边界」误安置成了「拒绝别人」，导致要么委屈答应，要么陷入内疚。/ Misplacing a time boundary as rejection traps you in resentment or guilt.',
      },
      strong: {
        label: '安置脑 / 可调用句子（Callable Sentence）',
        sentence: '「这不是拒绝你，而是我的下班时间边界；周一上午 10 点前我发你修改版。」/ "This isn\'t rejection—it\'s my evening time boundary; I\'ll send edits Monday at 10 AM."',
        clarity: 94,
        guilt: 15,
        why: '清晰区分「边界」与「拒绝」，既保护精力，又给出可预期的协作承诺。/ Separating boundary from rejection protects recovery while keeping trust intact.',
      },
    },
    {
      scene: 'AI 输出了一段极其流畅、听起来像专家的行业分析。/ AI generates a silky, expert-sounding market analysis.',
      weak: {
        label: '词典脑 / 流畅度错觉（Floating Label）',
        sentence: '「写得这么顺、这么自信，肯定是对的，直接放进汇报吧。」/ "It sounds so fluent and confident—it must be right."',
        clarity: 18,
        guilt: 40,
        why: '把「语言流畅度」误当成了「证据标准」，是 AI 时代最高频的跨领域错位。/ Confusing linguistic fluency with evidence standard is the #1 AI-era misplacement.',
      },
      strong: {
        label: '安置脑 / 可调用句子（Callable Sentence）',
        sentence: '「语言模型给了初稿结构，但关键数字和主张必须回溯原始来源再验收。」/ "The model drafted the structure, but every claim still needs primary-source verification."',
        clarity: 95,
        guilt: 10,
        why: '把 AI 留在「草稿工具」位置，把「真假判断」留给「证据与验收标准」。/ Keeps the model in its drafting slot and reserves truth for Evidence Standards.',
      },
    },
    {
      scene: '你发了一篇认真写的文章，阅读量只有 37，瞬间觉得自己写得很烂。/ Your careful post gets 37 views; you feel your ideas are worthless.',
      weak: {
        label: '词典脑 / 价值坍缩（Floating Label）',
        sentence: '「没人看，说明我的想法根本没有价值。」/ "Nobody clicked, so my ideas must be worthless."',
        clarity: 14,
        guilt: 88,
        why: '把「平台分发规则」直接坍缩成了「内容质量与自我价值」。/ Collapses Platform Distribution Rules directly into personal worth.',
      },
      strong: {
        label: '安置脑 / 可调用句子（Callable Sentence）',
        sentence: '「低阅读首先反映平台分发规则与标题入口，我会分开检验内容本身的质量标准。」/ "Low views reflect platform rules first; I will evaluate content quality separately."',
        clarity: 91,
        guilt: 18,
        why: '拆开「平台生态」与「质量标准」后，你可以冷静改标题，而不必否定自己。/ Separating Platform Ecology from Quality Standard lets you iterate without self-doubt.',
      },
    },
    {
      scene: '一个大项目拖了一周毫无进展，每次想到就胸口发闷。/ A big project stalls for a week; thinking about it makes you anxious.',
      weak: {
        label: '词典脑 / 情绪化定性（Floating Label）',
        sentence: '「我最近状态太差了，需要找回激情和动力。」/ "I lost my passion; I need to find motivation first."',
        clarity: 22,
        guilt: 78,
        why: '把「未拆分的项目」误当成了「动机缺失」，于是干等灵感降临。/ Misplaces an oversized project as missing motivation, leaving you waiting for inspiration.',
      },
      strong: {
        label: '安置脑 / 可调用句子（Callable Sentence）',
        sentence: '「这不是没动力，而是项目缺少 15 分钟能做完的单一行动任务——我现在只写大纲第一段。」/ "Not a motivation gap—this project lacks a 15-min Single Action Task. I\'ll write only paragraph 1."',
        clarity: 96,
        guilt: 10,
        why: '一旦把「大项目」降维成「单一行动任务」，摩擦力立刻减半，行动自然启动。/ Converting a vague project into a Single Action Task cuts startup friction in half.',
      },
    },
  ];

  R.register(
    'seed-callable-duel',
    {
      badge: '2-Min Language Game · 2 分钟悟懂核心种子',
      title: 'Dictionary Brain vs. Placed Brain（词典脑 vs 安置脑）',
      subtitle: 'Play 5 quick rounds: pick the response that actually changes action and watch Clarity vs. Self-Blame shift.',
    },
    (root, { h, meter }) => {
      let round = 0;
      let score = 0;
      let picked = null;

      function draw() {
        root.innerHTML = '';
        if (round >= DUEL_ROUNDS.length) {
          root.appendChild(
            h(
              'div',
              { class: 'ru-callout tone-success' },
              h('strong', {}, `完成！你的「可调用直觉」得分：${score} / ${DUEL_ROUNDS.length}（Callability Score: ${score}/${DUEL_ROUNDS.length}）`),
              h(
                'p',
                { style: { margin: '0.45rem 0 0' } },
                '你刚刚用 2 分钟亲身体会了全书唯一的种子：同一个困境，用模糊词叫它「懒、冷漠、没价值」，行动就会卡死；给它一个准确位置，一句话就能改变下一步。/ You just felt the Seed: vague labels paralyze action; one placed sentence unlocks the next move.'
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
                  score = 0;
                  picked = null;
                  draw();
                },
              },
              '再玩一局 / Play Again'
            )
          );
          return;
        }

        const item = DUEL_ROUNDS[round];
        // Alternate visual order deterministically so strong isn't always bottom
        const choices = round % 2 === 0
          ? [{ key: 'weak', data: item.weak }, { key: 'strong', data: item.strong }]
          : [{ key: 'strong', data: item.strong }, { key: 'weak', data: item.weak }];

        root.appendChild(
          h(
            'div',
            { class: 'ru-row', style: { justifyContent: 'space-between' } },
            h('span', { class: 'ru-chip' }, `Round ${round + 1} / ${DUEL_ROUNDS.length}`),
            h('span', { class: 'ru-chip' }, `Score: ${score}`)
          )
        );

        root.appendChild(
          h('div', { class: 'ru-panel' }, h('h5', {}, '现场困境 / Live Situation'), h('div', {}, item.scene))
        );

        const grid = h('div', { class: 'ru-grid-2' });
        choices.forEach((c) => {
          const isSelected = picked === c.key;
          const cls = isSelected
            ? `ru-duel-card is-selected ${c.key === 'strong' ? 'is-win' : 'is-trap'}`
            : 'ru-duel-card';
          grid.appendChild(
            h(
              'button',
              {
                type: 'button',
                class: cls,
                disabled: picked !== null,
                onClick: () => {
                  picked = c.key;
                  if (c.key === 'strong') score += 1;
                  draw();
                },
              },
              h('div', { class: 'ru-duel-tag' }, picked ? c.data.label : '选择这句回应 / Choose Response'),
              h('div', { class: 'ru-duel-text' }, c.data.sentence)
            )
          );
        });
        root.appendChild(grid);

        if (picked) {
          const chosen = picked === 'strong' ? item.strong : item.weak;
          const mGrid = h(
            'div',
            { class: 'ru-grid-2' },
            meter({
              label: '行动清晰度 / Action Clarity',
              value: chosen.clarity,
              tone: chosen.clarity > 70 ? 'success' : 'danger',
            }),
            meter({
              label: '自责与迷雾 / Self-Blame Fog',
              value: chosen.guilt,
              tone: chosen.guilt < 30 ? 'teal' : 'warn',
            })
          );
          root.appendChild(mGrid);

          root.appendChild(
            h(
              'div',
              { class: `ru-callout ${picked === 'strong' ? 'tone-success' : 'tone-warn'}` },
              h('strong', {}, picked === 'strong' ? '命中可调用句子！/ Callable Sentence Unlocked: ' : '踩中词典脑陷阱！/ Floating-Label Trap: '),
              chosen.why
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
                  picked = null;
                  draw();
                },
              },
              round + 1 < DUEL_ROUNDS.length ? '下一关 / Next Round →' : '查看总结 / See Result'
            )
          );
        }
      }

      draw();
    }
  );

  /* ------------------------------------------------------------------------
     3. 2-Minute Evolution Toy: Watch Tension Force Every Stage to Grow
        (Embedded in Chapter 4 — Stage 3 Synthesis)
     ------------------------------------------------------------------------ */
  const GROWTH_STEPS = [
    {
      stage: 'Stage 0 → Stage 1',
      have: '只有一颗种子：想把认识的词变成能用的句子。/ Only The Seed: wanting words to become callable.',
      trap: '💥 现实撞墙（张力）：一周内你收藏了 80 个高级热词，结果大脑变成杂物仓；而且「压力」「更好」这种词滑不溜秋，根本抓不住。/ 80 trendy terms flood your notes, and words like "stress" are too slippery to pin down.',
      unlock: '长出 Stage 1：主体增益原则（Subject Gain）+ 可指称单位（RU）',
      solved: '✅ 门卫拦住 90% 的噪音，只留下真正提升能力的单位，并把「压力」锻造成具体可指称的 RU。/ Bouncer filters noise; fuzzy words become crisp, pointable RUs.',
    },
    {
      stage: 'Stage 1 → Stage 2',
      have: '已有 40 个干净、高增益的 RU，全放进一个平铺清单。/ 40 clean RUs sitting in a flat list.',
      trap: '💥 现实撞墙（张力）：两周后清单失控——写「价值」太抽象没法行动，写「周六加班错过休息」太具体没法复用。/ Flat list collapses: "Value" is too broad; one weekend anecdote is too narrow to reuse.',
      unlock: '长出 Stage 2：四层地址结构（Theme → Group → Container → Leaf）',
      solved: '✅ 四层缩放地址让 Container（如 Opportunity Cost）成为黄金复用抓手，Leaf 锚定当下真实生活。/ 4-layer zoom makes Containers reusable and Leaves concrete.',
    },
    {
      stage: 'Stage 2 → Stage 3',
      have: '已有四层门牌模板，但顶层 Theme 是随手乱起的。/ 4-layer address template, but ad-hoc top Themes.',
      trap: '💥 现实撞墙（张力）：发生「领域坍缩」——把缺觉叫「懒惰」，把流程差叫「没自律」，把平台限流叫「我没价值」。/ Domain Collapse: sleep debt becomes "laziness"; platform rules become "low self-worth."',
      unlock: '长出 Stage 3：八大领域语言沿因果链依次生长（Body → Mind → Language → Work → Relationship → Society → Technology → Value）',
      solved: '✅ 听懂八种独立领域语言，不再拿道德大棒去修身体和工作流的毛病。/ Each domain speaks its own language, stopping moralized misplacement.',
    },
    {
      stage: 'Stage 3 → Stage 4',
      have: '听懂了八大领域语言，脑子里有一张干净的全景地图。/ All 8 domain languages and the full map on paper.',
      trap: '💥 现实撞墙（张力）：真实周二从不按目录出牌——先冒出一个陌生新词，接着爆出一团混杂着累、烦、拖延的乱麻。/ Real life sends unknown buzzwords and tangled multi-domain knots.',
      unlock: '长出 Stage 4：六步新概念安置法 + 概念性诊断（症状 / 结构 / 判断）',
      solved: '✅ 面对陌生词能现场安置，面对乱麻能拆出因果链并选出真正对症的第一步干预。/ Place new terms on the fly and untangle knots into one right intervention.',
    },
    {
      stage: 'Stage 4 → Stage 5',
      have: '用了三个月，现场安置和诊断都很顺手。/ 3 months of live placement and diagnosis working well.',
      trap: '💥 现实撞墙（张力）：成功带来系统老化——容器爆满、早期位置变别扭、一个词偷偷干四份活，系统开始变成博物馆。/ System rot: overcrowded containers, stale slots, overloaded words calcify the tree.',
      unlock: '长出 Stage 5：周/月漂移检查 + 移动 / 拆分 / 合并（Move / Split / Merge）',
      solved: '✅ 轻量维护让树保持鲜活，完整闭环回到那颗种子：永远能说出下一句清晰的话。/ Light renewal keeps the tree alive—full circle back to The Seed.',
    },
  ];

  R.register(
    'growth-tension-simulator',
    {
      badge: '2-Min Evolution Toy · 2 分钟看懂全书生长链',
      title: 'Seed → Tension → Growth Simulator（张力逼出新概念模拟器）',
      subtitle: 'Start with zero structure. Hit each real-life wall, feel the tension snap, and unlock the exact module it forces to grow.',
    },
    (root, { h }) => {
      let idx = 0;
      let phase = 'ready'; // 'ready' | 'snapped' | 'grown'

      function draw() {
        root.innerHTML = '';

        // Stage pills
        const dots = h(
          'div',
          { class: 'ru-step-dots' },
          GROWTH_STEPS.map((s, i) =>
            h(
              'button',
              {
                type: 'button',
                class: `ru-step-dot ${i === idx ? 'is-current' : i < idx ? 'is-done' : ''}`,
                onClick: () => {
                  idx = i;
                  phase = 'ready';
                  draw();
                },
              },
              `${i + 1}. ${s.stage}`
            )
          )
        );
        root.appendChild(dots);

        const cur = GROWTH_STEPS[idx];

        root.appendChild(
          h('div', { class: 'ru-panel' }, h('h5', {}, '当前已拥有 / Current Toolkit'), h('div', {}, cur.have))
        );

        if (phase === 'ready') {
          root.appendChild(
            h(
              'button',
              {
                type: 'button',
                class: 'ru-btn ru-btn-primary',
                onClick: () => {
                  phase = 'snapped';
                  draw();
                },
              },
              '⚡ 放进真实生活测试（触发张力）/ Test Against Real Life'
            )
          );
        }

        if (phase === 'snapped' || phase === 'grown') {
          root.appendChild(
            h('div', { class: 'ru-callout tone-danger' }, cur.trap)
          );
        }

        if (phase === 'snapped') {
          root.appendChild(
            h(
              'button',
              {
                type: 'button',
                class: 'ru-btn ru-btn-primary',
                onClick: () => {
                  phase = 'grown';
                  draw();
                },
              },
              '🌱 顺着张力长出下一阶 / Grow Next Module'
            )
          );
        }

        if (phase === 'grown') {
          root.appendChild(
            h(
              'div',
              { class: 'ru-callout tone-success' },
              h('strong', {}, cur.unlock),
              h('div', { style: { marginTop: '0.35rem' } }, cur.solved)
            )
          );

          const isLast = idx === GROWTH_STEPS.length - 1;
          root.appendChild(
            h(
              'button',
              {
                type: 'button',
                class: 'ru-btn',
                onClick: () => {
                  idx = isLast ? 0 : idx + 1;
                  phase = 'ready';
                  draw();
                },
              },
              isLast ? '🔄 从种子重新演化 / Replay From Seed' : '进入下一阶张力 / Next Tension →'
            )
          );
        }
      }

      draw();
    }
  );
})(window);
