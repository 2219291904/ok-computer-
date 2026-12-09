/* ==========================================================================
   Cross-Era Fax / Telegraph Terminal (Bilingual EN / ZH)
   ========================================================================== */

const PIONEERS_BY_LANG = {
  en: [
    {
      id: 'turing',
      name: 'Alan Turing',
      tag: '1950 · University of Manchester',
      greeting: 'Signal locked. Alan Turing here. If you are reading these words on a glowing pocket screen, my humble paper-tape model has traveled much farther than I imagined.',
      qa: [
        { q: '"Can machines think?" How do you see it today?', a: 'In my 1950 paper I argued that "thinking" is too slippery a word. I proposed an imitation game instead—judging machines by conversation and reasoning. If they now write code and debate art alongside you, perhaps the real question is how humans choose to live wisely with these new minds.' },
        { q: 'Why is the Universal Turing Machine the ancestor of every computer?', a: 'Before 1936, people assumed you needed one machine for artillery tables and another for accounting. I showed that if you encode the rules themselves as symbols on the tape, one simple universal machine can simulate any computable process.' },
        { q: 'Any words for visitors exploring this museum in 2026?', a: 'We can only see a short distance ahead, but we can see plenty there that needs to be done. Stay curious, and never be afraid to question assumptions everyone else takes for granted.' }
      ]
    },
    {
      id: 'ada',
      name: 'Ada Lovelace',
      tag: '1843 · London',
      greeting: 'Greetings from 1843. I have just finished writing Note G for Mr. Babbage’s Analytical Engine—tell me, did your century truly build machines that weave symbols?',
      qa: [
        { q: 'How did you write a computer program before the machine was even built?', a: 'Hardware delays never stop imagination. Just as the Jacquard loom weaves flowers and leaves using punched cards, the Analytical Engine can weave algebraic patterns. I simply mapped the loops and state transitions needed to compute Bernoulli numbers.' },
        { q: 'You predicted machines could compose music—it actually happened!', a: 'What a delight to hear! Whenever pitch and harmony can be expressed through mathematical relationships, an engine can compose intricate pieces. Still, I stand by my belief: a machine has no pretensions to originate—human spirit supplies the spark.' },
        { q: 'Do you think mathematics and poetry conflict?', a: 'Quite the opposite—I call my work "poetical science." Imagination discovers unseen connections, while mathematics gives those visions a structure strong enough to fly.' }
      ]
    },
    {
      id: 'neumann',
      name: 'John von Neumann',
      tag: '1945 · Princeton',
      greeting: 'Transmission received. John von Neumann speaking. Glad to see you are still using binary and stored-program architecture—by the way, did you ever fix the memory bottleneck?',
      qa: [
        { q: 'Why was putting programs and data in the same memory such a breakthrough?', a: 'Reprogramming ENIAC meant pulling and plugging hundreds of cables like a telephone switchboard—far too slow! Once instructions are stored as binary numbers in memory, the machine can load, branch, and switch tasks effortlessly.' },
        { q: 'Why choose binary (0 and 1) instead of our familiar base-10?', a: 'For electronic switches, "on" and "off" are vastly more reliable and noise-resistant than trying to distinguish ten delicate voltage levels. Pure 0s and 1s let us build skyscrapers of logic.' },
        { q: 'Would modern AI supercomputers surprise you?', a: 'A billionfold speedup is impressive, but what truly fascinates me is seeing thousands of chips simulate neural networks in parallel—in my final years I wrote "The Computer and the Brain," and you are writing its sequel.' }
      ]
    },
    {
      id: 'bernerslee',
      name: 'Tim Berners-Lee',
      tag: '1991 · CERN, Geneva',
      greeting: 'HTTP/1.0 200 OK. Tim Berners-Lee here. Welcome to this museum through an open public URL—this is the exact kind of creativity I dreamed of when building the Web.',
      qa: [
        { q: 'Why did you give the World Wide Web away to humanity for free?', a: 'If HTML and HTTP had carried licensing fees, the world would have fractured into incompatible walled networks. Only by making it royalty-free could anyone publish a page and link freely across a shared global commons.' },
        { q: 'What do you hope the Web preserves in the future?', a: 'That it stays decentralized and empowering for individual creators. Every time a student builds an interactive site from scratch and puts it live on a public link, the spirit of the open Web stays alive.' },
        { q: 'What did the very first website look like?', a: 'Pure monochrome text and underlined links running on my NeXT workstation. I taped a red handwritten warning onto the casing: "This machine is a server. DO NOT POWER IT DOWN!!"' }
      ]
    },
    {
      id: 'linus',
      name: 'Linus Torvalds',
      tag: '1991 · Helsinki',
      greeting: 'Hey, Linus here. Skip the grand speeches—Talk is cheap. Show me the code.',
      qa: [
        { q: 'Was Linux really started as "just a hobby"?', a: 'Absolutely! I bought a 386 PC, couldn’t afford commercial UNIX, and wanted a better terminal system to tinker with. I never expected tens of thousands of developers around the planet to jump in and build it with me.' },
        { q: 'Why did open-source collaboration work so remarkably well?', a: 'Because people scratched their own itches honestly, and when code is open for everyone to inspect, good ideas win fast. By the way, I later wrote Git in two weeks just to manage Linux patches—looks like you used it for this museum too!' },
        { q: 'One practical tip for anyone building a project?', a: 'Don’t try to architect a giant cathedral on day one. Ship something clean that actually runs, then refine it one clear commit at a time.' }
      ]
    }
  ],
  zh: [
    {
      id: 'turing',
      name: '艾伦·图灵',
      tag: '1950 · 曼彻斯特大学',
      greeting: '连线已建立。我是艾伦·图灵。如果你正通过某种高速屏幕读到这行字，看来我的纸带模型走得比预想中还要远。',
      qa: [
        { q: '“机器能够思考吗？”你现在怎么看？', a: '我在 1950 年的论文里说过，“思考”这个词太模糊了。我更关心机器能否在一场模仿游戏里，用语言与推理让我们难以分辨。如果今天它们已经能和你共同写代码、聊艺术，也许我们该换个问题：人类打算如何与这些新的思考者共处？' },
        { q: '通用图灵机为什么能成为所有电脑的祖宗？', a: '因为在此之前，人们总以为算弹道要造一台机器、算税表又要造另一台。而我证明了，只要把“规则”本身也写成符号放进纸带，一台足够简单的通用机器就能模仿世间一切可计算的过程。' },
        { q: '对 2026 年逛展馆的年轻人有什么话？', a: '我们向前只能看到很短的一段路，但那里已经足以看见许多值得去做的事。保持好奇，别害怕质疑那些看起来理所当然的规则。' }
      ]
    },
    {
      id: 'ada',
      name: '阿达·洛芙莱斯',
      tag: '1843 · 伦敦',
      greeting: '来自 1843 年的问候。我刚在巴贝奇先生的分析机笔记上写完注释 G——请问，你们的时代真的造出了能编织符号的机器吗？',
      qa: [
        { q: '分析机当时还没造出来，你怎么想到写程序的？', a: '工具尚未落地，并不妨碍思想先行。就像提花机用穿孔卡片织出花朵与树叶，分析机完全可以织出代数模式。我只是把计算伯努利数的每一步拆解成机器能懂的循环与状态表。' },
        { q: '你曾预言机器可以创作音乐，现在成真了！', a: '听到这个消息真令人欣喜！只要声音的和谐规律能用数学关系表达，引擎就能谱写出任何复杂程度的乐曲。但我仍坚持一点：机器没有自己的“意欲”，灵感与审美的火种源自人类。' },
        { q: '你觉得数学和诗歌是冲突的吗？', a: '恰恰相反，我称自己的工作为“诗意的科学”。想象力是发现隐藏联系的翅膀，而数学是让翅膀飞得稳健的骨架。' }
      ]
    },
    {
      id: 'neumann',
      name: '约翰·冯·诺依曼',
      tag: '1945 · 普林斯顿',
      greeting: '信号接通。我是冯·诺依曼。很高兴看到你们依然在用二进制和存储程序架构——顺便问一句，你们把“内存瓶颈”解决了吗？',
      qa: [
        { q: '为什么把“程序”和“数据”放在同一块内存里这么关键？', a: '在 ENIAC 上改一个任务要像电话接线员一样拔插几百根电缆，太慢了！既然指令本质上也是二进制数字，把它存进内存里，计算机就能自己读取、跳转甚至修改程序，软硬件才真正分家。' },
        { q: '为什么选二进制，而不是我们习惯的十进制？', a: '对电子元件来说，“通电”与“断电”两种状态最可靠、最抗干扰。与其让电路费力分辨十种电压等级，不如用最纯粹的 0 和 1 搭建大厦。' },
        { q: '看到今天的超级计算机你会惊讶吗？', a: '速度增长十亿倍令人惊叹，但更让我着迷的是你们用成千上万颗芯片并行模拟神经元——其实我晚年一直在研究《计算机与人脑》，你们正在续写我没写完的章节。' }
      ]
    },
    {
      id: 'bernerslee',
      name: '蒂姆·伯纳斯-李',
      tag: '1991 · 日内瓦 CERN',
      greeting: 'HTTP/1.0 200 OK。我是蒂姆·伯纳斯-李。欢迎通过一个公开链接访问这座展馆——这正是我发明万维网时最想看到的画面。',
      qa: [
        { q: '当年你为什么选择把万维网免费送给全人类？', a: '如果 HTML 和 HTTP 要收专利费，世界就会分裂成十几个互相不兼容的收费局域网。只有当每个人都能无需许可地发布网页、链接彼此，万维网才能真正成为全人类的知识公地。' },
        { q: '你对今天的互联网有什么担忧吗？', a: '我始终希望 Web 是去中心化、属于普通创造者的，而不是被少数封闭平台圈起来的围墙花园。所以每次看到学生或独立作者自己写网页、部署上线，我都会由衷开心。' },
        { q: '首个网站长什么样？', a: '全都是黑白纯文本和下划线链接，运行在我桌上的 NeXT 电脑里。我还在机箱上贴了张红字纸条：“这台机器是服务器，千万别关机！”' }
      ]
    },
    {
      id: 'linus',
      name: '林纳斯·托瓦兹',
      tag: '1991 · 赫尔辛基',
      greeting: '嘿，这里是林纳斯。别搞太肉麻的仪式感——Talk is cheap. Show me the code.',
      qa: [
        { q: '当初写 Linux 真的只是“业余爱好”吗？', a: '千真万确！我当时只是买了台 386 电脑，买不起昂贵的商业 UNIX，又觉得教学系统不够用，干脆自己写个内核玩玩。真没想到全世界会有几万人跑来一起改代码。' },
        { q: '开源协作为什么能跑得这么成功？', a: '因为每个人都出于解决自己痛点的诚实动机来贡献补丁，而且代码公开透明，好坏一目了然。顺便说一句，后来我为了管好 Linux 的海量代码，花两周顺手写了 Git——看你的仓库，你现在也在用它！' },
        { q: '给正在做项目的同学一条实在建议？', a: '别总想着一开始就设计出完美的庞然大物。先做出一个能跑起来、能点开的版本，然后一次一个小 commit 慢慢打磨它。' }
      ]
    }
  ]
};

export function createTerminalController(audio) {
  const modal = document.getElementById('terminalModal');
  const closeBtn = document.getElementById('closeTerminalModal');
  const pioneerListEl = document.getElementById('pioneerList');
  const titleEl = document.getElementById('terminalTitle');
  const statusEl = document.getElementById('terminalStatus');
  const logEl = document.getElementById('terminalLog');
  const questionsEl = document.getElementById('terminalQuestions');

  let currentLang = 'en';
  let activePioneerId = 'turing';
  let typingTimer = null;

  function getList() {
    return PIONEERS_BY_LANG[currentLang] || PIONEERS_BY_LANG.en;
  }

  function clearTyping() {
    if (typingTimer) {
      window.clearInterval(typingTimer);
      typingTimer = null;
    }
  }

  function appendLine(text, className) {
    const div = document.createElement('div');
    div.className = `log-entry ${className}`;
    div.textContent = text;
    logEl.appendChild(div);
    logEl.scrollTop = logEl.scrollHeight;
    return div;
  }

  function typeReply(fullText) {
    clearTyping();
    statusEl.textContent = 'RECEIVING...';
    const el = appendLine('', 'log-entry--reply');
    let idx = 0;

    typingTimer = window.setInterval(() => {
      idx += 3;
      el.textContent = fullText.slice(0, idx);
      logEl.scrollTop = logEl.scrollHeight;
      if (idx % 6 === 0) audio.playFaxTick();

      if (idx >= fullText.length) {
        clearTyping();
        el.textContent = fullText;
        statusEl.textContent = 'SIGNAL LOCKED';
      }
    }, 22);
  }

  function selectPioneer(pioneerId) {
    clearTyping();
    const list = getList();
    const pioneer = list.find((p) => p.id === pioneerId) || list[0];
    activePioneerId = pioneer.id;

    titleEl.textContent = `${pioneer.name} · ${pioneer.tag}`;
    statusEl.textContent = 'READY';

    pioneerListEl.querySelectorAll('.pioneer-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.id === pioneer.id);
    });

    logEl.innerHTML = '';
    const sysText =
      currentLang === 'zh'
        ? `[SYS] 正在通过跨时空专线连接：${pioneer.name} (${pioneer.tag})...`
        : `[SYS] Establishing cross-era link: ${pioneer.name} (${pioneer.tag})...`;
    appendLine(sysText, 'log-entry--system');
    typeReply(pioneer.greeting);

    questionsEl.innerHTML = '';
    pioneer.qa.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'question-chip';
      btn.textContent = item.q;
      btn.addEventListener('click', () => {
        audio.playClick(740);
        appendLine(`> YOU: ${item.q}`, 'log-entry--user');
        typeReply(item.a);
      });
      questionsEl.appendChild(btn);
    });
  }

  function renderPioneers() {
    pioneerListEl.innerHTML = '';
    getList().forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pioneer-btn';
      btn.dataset.id = p.id;
      btn.innerHTML = `<strong>${p.name}</strong><span>${p.tag}</span>`;
      btn.addEventListener('click', () => {
        audio.playClick(640);
        selectPioneer(p.id);
      });
      pioneerListEl.appendChild(btn);
    });
  }

  function setLanguage(lang) {
    currentLang = lang === 'zh' ? 'zh' : 'en';
    renderPioneers();
    if (!modal.hidden) {
      selectPioneer(activePioneerId);
    }
  }

  function open(pioneerId = 'turing') {
    audio.unlockOnGesture();
    audio.playClick(820);
    modal.hidden = false;
    document.body.classList.add('modal-open');
    selectPioneer(pioneerId);
  }

  function close() {
    clearTyping();
    modal.hidden = true;
    document.body.classList.remove('modal-open');
  }

  renderPioneers();
  closeBtn.addEventListener('click', () => {
    audio.playClick(500);
    close();
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  return { open, close, setLanguage };
}
