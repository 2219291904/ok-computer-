/* ==========================================================================
   跨时空传真 / 电报终端（TRANSIT TERMINAL）
   与 5 位计算机历史先驱进行预设问答，打字机逐字回传
   ========================================================================== */

const PIONEERS = [
  {
    id: 'turing',
    name: '艾伦·图灵',
    tag: '1950 · 曼彻斯特大学',
    greeting: '连线已建立。我是艾伦·图灵。如果你正通过某种高速屏幕读到这行字，看来我的纸带模型走得比预想中还要远。',
    qa: [
      {
        q: '“机器能够思考吗？”你现在怎么看？',
        a: '我在 1950 年的论文里说过，“思考”这个词太模糊了。我更关心机器能否在一场模仿游戏里，用语言与推理让我们难以分辨。如果今天它们已经能和你共同写代码、聊艺术，也许我们该换个问题：人类打算如何与这些新的思考者共处？'
      },
      {
        q: '通用图灵机为什么能成为所有电脑的祖宗？',
        a: '因为在此之前，人们总以为算弹道要造一台机器、算税表又要造另一台。而我证明了，只要把“规则”本身也写成符号放进纸带，一台足够简单的通用机器就能模仿世间一切可计算的过程。'
      },
      {
        q: '对 2026 年逛展馆的年轻人有什么话？',
        a: '我们向前只能看到很短的一段路，但那里已经足以看见许多值得去做的事。保持好奇，别害怕质疑那些看起来理所当然的规则。'
      }
    ]
  },
  {
    id: 'ada',
    name: '阿达·洛芙莱斯',
    tag: '1843 · 伦敦',
    greeting: '来自 1843 年的问候。我刚在巴贝奇先生的分析机笔记上写完注释 G——请问，你们的时代真的造出了能编织符号的机器吗？',
    qa: [
      {
        q: '分析机当时还没造出来，你怎么想到写程序的？',
        a: '工具尚未落地，并不妨碍思想先行。就像提花机用穿孔卡片织出花朵与树叶，分析机完全可以织出代数模式。我只是把计算伯努利数的每一步拆解成机器能懂的循环与状态表。'
      },
      {
        q: '你曾预言机器可以创作音乐，现在成真了！',
        a: '听到这个消息真令人欣喜！只要声音的和谐规律能用数学关系表达，引擎就能谱写出任何复杂程度的乐曲。但我仍坚持一点：机器没有自己的“意欲”，灵感与审美的火种源自人类。'
      },
      {
        q: '你觉得数学和诗歌是冲突的吗？',
        a: '恰恰相反，我称自己的工作为“诗意的科学”。想象力是发现隐藏联系的翅膀，而数学是让翅膀飞得稳健的骨架。'
      }
    ]
  },
  {
    id: 'neumann',
    name: '约翰·冯·诺依曼',
    tag: '1945 · 普林斯顿',
    greeting: '信号接通。我是冯·诺依曼。很高兴看到你们依然在用二进制和存储程序架构——顺便问一句，你们把“内存瓶颈”解决了吗？',
    qa: [
      {
        q: '为什么把“程序”和“数据”放在同一块内存里这么关键？',
        a: '在 ENIAC 上改一个任务要像电话接线员一样拔插几百根电缆，太慢了！既然指令本质上也是二进制数字，把它存进内存里，计算机就能自己读取、跳转甚至修改程序，软硬件才真正分家。'
      },
      {
        q: '为什么选二进制，而不是我们习惯的十进制？',
        a: '对电子元件来说，“通电”与“断电”两种状态最可靠、最抗干扰。与其让电路费力分辨十种电压等级，不如用最纯粹的 0 和 1 搭建大厦。'
      },
      {
        q: '看到今天的超级计算机你会惊讶吗？',
        a: '速度增长十亿倍令人惊叹，但更让我着迷的是你们用成千上万颗芯片并行模拟神经元——其实我晚年一直在研究《计算机与人脑》，你们正在续写我没写完的章节。'
      }
    ]
  },
  {
    id: 'bernerslee',
    name: '蒂姆·伯纳斯-李',
    tag: '1991 · 日内瓦 CERN',
    greeting: 'HTTP/1.0 200 OK。我是蒂姆·伯纳斯-李。欢迎通过一个公开链接访问这座展馆——这正是我发明万维网时最想看到的画面。',
    qa: [
      {
        q: '当年你为什么选择把万维网免费送给全人类？',
        a: '如果 HTML 和 HTTP 要收专利费，世界就会分裂成十几个互相不兼容的收费局域网。只有当每个人都能无需许可地发布网页、链接彼此，万维网才能真正成为全人类的知识公地。'
      },
      {
        q: '你对今天的互联网有什么担忧吗？',
        a: '我始终希望 Web 是去中心化、属于普通创造者的，而不是被少数封闭平台圈起来的围墙花园。所以每次看到学生或独立作者自己写网页、部署上线，我都会由衷开心。'
      },
      {
        q: '首个网站长什么样？',
        a: '全都是黑白纯文本和下划线链接，运行在我桌上的 NeXT 电脑里。我还在机箱上贴了张红字纸条：“这台机器是服务器，千万别关机！”'
      }
    ]
  },
  {
    id: 'linus',
    name: '林纳斯·托瓦兹',
    tag: '1991 · 赫尔辛基',
    greeting: '嘿，这里是林纳斯。别搞太肉麻的仪式感——Talk is cheap. Show me the code.',
    qa: [
      {
        q: '当初写 Linux 真的只是“业余爱好”吗？',
        a: '千真万确！我当时只是买了台 386 电脑，买不起昂贵的商业 UNIX，又觉得教学系统不够用，干脆自己写个内核玩玩。真没想到全世界会有几万人跑来一起改代码。'
      },
      {
        q: '开源协作为什么能跑得这么成功？',
        a: '因为每个人都出于解决自己痛点的诚实动机来贡献补丁，而且代码公开透明，好坏一目了然。顺便说一句，后来我为了管好 Linux 的海量代码，花两周顺手写了 Git——看你的仓库，你现在也在用它！'
      },
      {
        q: '给正在做项目的同学一条实在建议？',
        a: '别总想着一开始就设计出完美的庞然大物。先做出一个能跑起来、能点开的版本，然后一次一个小 commit 慢慢打磨它。'
      }
    ]
  }
];

export function createTerminalController(audio) {
  const modal = document.getElementById('terminalModal');
  const closeBtn = document.getElementById('closeTerminalModal');
  const pioneerListEl = document.getElementById('pioneerList');
  const titleEl = document.getElementById('terminalTitle');
  const statusEl = document.getElementById('terminalStatus');
  const logEl = document.getElementById('terminalLog');
  const questionsEl = document.getElementById('terminalQuestions');

  let activePioneer = PIONEERS[0];
  let typingTimer = null;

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
      idx += 2;
      el.textContent = fullText.slice(0, idx);
      logEl.scrollTop = logEl.scrollHeight;
      if (idx % 4 === 0) audio.playFaxTick();

      if (idx >= fullText.length) {
        clearTyping();
        el.textContent = fullText;
        statusEl.textContent = 'SIGNAL LOCKED';
      }
    }, 24);
  }

  function selectPioneer(pioneerId) {
    clearTyping();
    activePioneer = PIONEERS.find((p) => p.id === pioneerId) || PIONEERS[0];
    titleEl.textContent = `${activePioneer.name} · ${activePioneer.tag}`;
    statusEl.textContent = 'READY';

    // 更新左侧激活态
    pioneerListEl.querySelectorAll('.pioneer-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.id === activePioneer.id);
    });

    // 重置日志并显示开场白
    logEl.innerHTML = '';
    appendLine(`[SYS] 正在通过跨时空专线连接：${activePioneer.name} (${activePioneer.tag})...`, 'log-entry--system');
    typeReply(activePioneer.greeting);

    // 渲染预设提问芯片
    questionsEl.innerHTML = '';
    activePioneer.qa.forEach((item) => {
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
    PIONEERS.forEach((p) => {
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

  return { open, close };
}
