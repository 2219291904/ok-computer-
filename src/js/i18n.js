/* ==========================================================================
   UI Bilingual Dictionary (Default: 'en', Toggleable: 'zh')
   ========================================================================== */

export const UI_TEXT = {
  en: {
    docTitle: 'OK, COMPUTER · Digital Museum of Computing Culture',
    introEyebrow: 'COMPUTER CULTURE DIGITAL PAVILION',
    introSubtitle: 'Digital Museum of Computing Culture · 16 Milestones Along the Information Highway',
    introRouteLabel: 'EXHIBITION ROUTE // RECOMMENDED ORDER',
    introRoutes: [
      { gate: 'GATE 01', title: 'Engines & Logic', meta: '1843–1946 · 4 Exhibits' },
      { gate: 'GATE 02', title: 'Silicon & Personal Power', meta: '1947–1984 · 4 Exhibits' },
      { gate: 'GATE 03', title: 'Networks & Open Source', meta: '1969–2007 · 4 Exhibits' },
      { gate: 'GATE 04', title: 'Intelligence & Scale', meta: '2012–2026 · 4 Exhibits' }
    ],
    introTipsHtml:
      '<strong>GUIDE:</strong> Scroll to trigger <code>010101</code> data flow · Click any exhibit to inspect its archive &amp; Then-vs-Now comparison · Open the Pioneer Fax Terminal anytime · Ambient sound is ON by default',
    enterBtn: 'ENTER EXHIBITION →',
    brandSub: 'Digital Museum of Computing Culture',
    navGuide: 'GUIDE',
    navTerminal: 'FAX TERMINAL',
    motionOn: '01 FLOW: ON',
    motionOff: '01 FLOW: OFF',
    soundOn: 'SOUND: ON',
    soundOff: 'SOUND: OFF',
    langBtn: '中文 / EN',
    viewedLabel: 'VIEWED',
    heroLeadHtml:
      'From Victorian brass gears to trillion-parameter neural networks, humanity spent nearly two centuries building a restless information highway. Every exhibit here is a technical dossier capturing the ambition and poetry of its era—scroll down to ride the traffic lights and <code>010101</code> streams across four gates.',
    heroStartBtn: 'START AT GATE 01 ↓',
    heroTerminalBtn: 'CALL PIONEER TERMINAL',
    statLabels: ['THEMED GATES', 'CORE EXHIBITS', 'YEARS SPANNED', 'PIONEER CHATS'],
    placardNoteHtml:
      'TIP: Click any exhibit card to stamp it <strong>VIEWED</strong> and toggle the <strong>Then vs. Now</strong> scale comparison.',
    exhibitCountSuffix: 'EXHIBITS',
    hoverPrefix: 'MILESTONE: ',
    cardCtaLeft: 'Includes Then vs. Now',
    cardCtaRight: 'INSPECT ARCHIVE →',
    footerBody:
      'Computers were never just silicon and current. They are a mirror reflecting how humans turn logic, imagination, and open collaboration into physical reality. Thank you for traveling this 1843–2026 highway of computing culture.',
    footerProgressLabel: 'YOUR ARCHIVE PROGRESS',
    footerProgressValue: (c, t) => `${c} / ${t} Exhibits Inspected`,
    footerTerminalBtn: 'MESSAGE A PIONEER',
    footerTopBtn: 'BACK TO TOP ↑',
    footerCredit: 'OK, COMPUTER · Digital Museum of Computing Culture · Built with Vanilla HTML5 / CSS3 / Canvas',
    fabText: 'FAX // PIONEER CHAT',
    factKeys: ['TIME', 'WHO', 'WHAT', 'WHY'],
    compareLabel: 'TIME COMPARE // THEN VS. NOW',
    compareThen: 'THEN',
    compareNow: 'TODAY',
    talkPioneerBtn: 'CONNECT TO PIONEER →',
    prevBtn: '← PREV',
    nextBtn: 'NEXT →',
    terminalBadge: 'TRANSIT FAX // CROSS-ERA TERMINAL',
    terminalSelectLabel: 'SELECT HISTORICAL SIGNAL',
    terminalPromptLabel: 'SEND A PRESET QUESTION (LIVE TYPEWRITER TRANSMISSION)'
  },
  zh: {
    docTitle: 'OK, COMPUTER · 计算机文化数字展馆',
    introEyebrow: 'COMPUTER CULTURE DIGITAL PAVILION',
    introSubtitle: '计算机文化数字展馆 · 信息高速公路十六件历史档案',
    introRouteLabel: '参观动线 / EXHIBITION ROUTE',
    introRoutes: [
      { gate: 'GATE 01', title: '机械与逻辑奠基', meta: '1843–1946 · 4 件' },
      { gate: 'GATE 02', title: '微缩与个人觉醒', meta: '1947–1984 · 4 件' },
      { gate: 'GATE 03', title: '互联与开源生态', meta: '1969–2007 · 4 件' },
      { gate: 'GATE 04', title: '智能与算力纪元', meta: '2012–2026 · 4 件' }
    ],
    introTipsHtml:
      '<strong>交互提示：</strong>滑动页面触发 <code>010101</code> 数据流涌动 · 点击展品展开档案与「当年 vs 今天」对照 · 随时呼叫先驱传真终端 · 环境音效默认开启',
    enterBtn: '进入展馆 / ENTER TRANSIT →',
    brandSub: '计算机文化数字展馆',
    navGuide: '导览',
    navTerminal: '先驱终端',
    motionOn: '01流: ON',
    motionOff: '01流: OFF',
    soundOn: 'SOUND: ON',
    soundOff: 'SOUND: OFF',
    langBtn: 'EN / 中文',
    viewedLabel: '已阅',
    heroLeadHtml:
      '从蒸汽黄铜齿轮到万亿参数神经网络，人类用近两个世纪修筑了一条永不停歇的信息高速公路。在这里，每一件展品都是一张封存时代焦虑与理想的技术档案卡——向下滑动，随车流与 <code>010101</code> 代码穿越四个纪元。',
    heroStartBtn: '从第一展厅开始 ↓',
    heroTerminalBtn: '呼叫历史现场终端',
    statLabels: ['主题展厅', '核心展品', '跨越年份', '先驱对话'],
    placardNoteHtml:
      '提示：点击任意展品卡片即可盖下<strong>「已阅」</strong>印章，并切换<strong>当年 vs 今天</strong>的算力与体量对照。',
    exhibitCountSuffix: '件展品',
    hoverPrefix: '里程碑：',
    cardCtaLeft: '含「当年 vs 今天」对照',
    cardCtaRight: '查阅技术档案 →',
    footerBody:
      '计算机从来不只是硅片与电流的堆叠，它是人类把逻辑、想象力与协作精神刻进物质世界的镜子。谢谢你走完这趟从 1843 到 2026 的信息高速之旅。',
    footerProgressLabel: '你的馆藏印章进度',
    footerProgressValue: (c, t) => `${c} / ${t} 件展品已查阅`,
    footerTerminalBtn: '与先驱再聊几句',
    footerTopBtn: '返回序厅 ↑',
    footerCredit: 'OK, COMPUTER · 计算机文化数字展馆 · 原生 HTML5 / CSS3 / Canvas 零依赖构建',
    fabText: 'FAX // 历史现场对话',
    factKeys: ['时间', '人物', '事件', '意义'],
    compareLabel: 'TIME COMPARE // 时间对照',
    compareThen: '当年现场',
    compareNow: '今天对比',
    talkPioneerBtn: '呼叫相关先驱对话 →',
    prevBtn: '← 上一件',
    nextBtn: '下一件 →',
    terminalBadge: 'TRANSIT FAX // 跨时空终端',
    terminalSelectLabel: '选择历史连线对象',
    terminalPromptLabel: '点击发送预设提问（打字机实时回传）'
  }
};
