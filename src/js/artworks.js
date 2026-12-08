/* ==========================================================================
   16 件展品定制“航空安全卡 × 波普丝网线稿”SVG 插画库
   全本地矢量生成，零外链图片，100% 避免 404
   配色严格遵循 ui-spec.md：#14191F / #E63946 / #1D4ED8 / #FACC15 / #F4F7FA
   ========================================================================== */

const ARTWORKS = {
  // EX-01 分析机：黄铜齿轮 + 穿孔卡
  'ex-01': `
    <svg viewBox="0 0 260 150" role="img" aria-label="分析机与穿孔卡线稿">
      <rect x="18" y="22" width="96" height="106" fill="#F4F7FA" stroke="#14191F" stroke-width="2.5"/>
      <rect x="24" y="28" width="96" height="106" fill="none" stroke="#1D4ED8" stroke-width="1.5" stroke-dasharray="4 3"/>
      <g fill="#E63946">
        <rect x="32" y="38" width="12" height="6"/><rect x="52" y="38" width="22" height="6"/><rect x="84" y="38" width="14" height="6"/>
        <rect x="32" y="54" width="26" height="6"/><rect x="68" y="54" width="12" height="6"/><rect x="88" y="54" width="10" height="6"/>
        <rect x="32" y="70" width="10" height="6"/><rect x="48" y="70" width="18" height="6"/><rect x="74" y="70" width="24" height="6"/>
        <rect x="32" y="86" width="20" height="6"/><rect x="60" y="86" width="14" height="6"/><rect x="82" y="86" width="16" height="6"/>
      </g>
      <circle cx="176" cy="76" r="38" fill="#FACC15" stroke="#14191F" stroke-width="2.5"/>
      <circle cx="176" cy="76" r="14" fill="#F4F7FA" stroke="#14191F" stroke-width="2.5"/>
      <g stroke="#14191F" stroke-width="3">
        <line x1="176" y1="28" x2="176" y2="38"/><line x1="176" y1="114" x2="176" y2="124"/>
        <line x1="128" y1="76" x2="138" y2="76"/><line x1="214" y1="76" x2="224" y2="76"/>
        <line x1="142" y1="42" x2="149" y2="49"/><line x1="203" y1="103" x2="210" y2="110"/>
        <line x1="210" y1="42" x2="203" y2="49"/><line x1="149" y1="103" x2="142" y2="110"/>
      </g>
      <text x="32" y="116" font-family="monospace" font-size="10" font-weight="800" fill="#14191F">ADA // 1843</text>
    </svg>`,

  // EX-02 图灵机：无限纸带 + 读写头
  'ex-02': `
    <svg viewBox="0 0 260 150" role="img" aria-label="图灵机纸带与读写头线稿">
      <rect x="14" y="64" width="232" height="36" fill="#F4F7FA" stroke="#14191F" stroke-width="2.5"/>
      <g stroke="#14191F" stroke-width="2">
        <line x1="52" y1="64" x2="52" y2="100"/><line x1="90" y1="64" x2="90" y2="100"/>
        <line x1="128" y1="64" x2="128" y2="100"/><line x1="166" y1="64" x2="166" y2="100"/>
        <line x1="204" y1="64" x2="204" y2="100"/>
      </g>
      <rect x="90" y="64" width="38" height="36" fill="#FACC15" stroke="#14191F" stroke-width="2.5"/>
      <g font-family="monospace" font-size="18" font-weight="900" fill="#14191F" text-anchor="middle">
        <text x="33" y="88">0</text><text x="71" y="88">1</text><text x="109" y="88" fill="#E63946">1</text>
        <text x="147" y="88">0</text><text x="185" y="88">1</text><text x="223" y="88">0</text>
      </g>
      <polygon points="109,58 95,34 123,34" fill="#E63946" stroke="#14191F" stroke-width="2.5"/>
      <rect x="86" y="14" width="46" height="20" fill="#1D4ED8" stroke="#14191F" stroke-width="2"/>
      <text x="109" y="28" font-family="monospace" font-size="10" font-weight="800" fill="#FFF" text-anchor="middle">HEAD</text>
      <path d="M52 120 L204 120" stroke="#1D4ED8" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="130" y="136" font-family="monospace" font-size="10" font-weight="800" fill="#14191F" text-anchor="middle">UNIVERSAL TAPE // 1936</text>
    </svg>`,

  // EX-03 ENIAC：真空电子管阵列与拔插面板
  'ex-03': `
    <svg viewBox="0 0 260 150" role="img" aria-label="ENIAC 真空电子管阵列线稿">
      <rect x="20" y="20" width="220" height="110" fill="#F4F7FA" stroke="#14191F" stroke-width="2.5"/>
      <g stroke="#14191F" stroke-width="2">
        <rect x="36" y="34" width="28" height="52" rx="14" fill="#FACC15"/>
        <rect x="78" y="34" width="28" height="52" rx="14" fill="#E63946"/>
        <rect x="120" y="34" width="28" height="52" rx="14" fill="#F4F7FA"/>
        <rect x="162" y="34" width="28" height="52" rx="14" fill="#1D4ED8"/>
        <rect x="204" y="34" width="20" height="52" rx="10" fill="#F4F7FA"/>
      </g>
      <path d="M50 86 C50 116, 134 116, 134 86" fill="none" stroke="#E63946" stroke-width="2.5"/>
      <path d="M92 86 C92 122, 176 122, 176 86" fill="none" stroke="#1D4ED8" stroke-width="2.5"/>
      <text x="34" y="118" font-family="monospace" font-size="10" font-weight="800" fill="#14191F">17,468 TUBES // 30T</text>
    </svg>`,

  // EX-04 冯·诺依曼架构：五大部件框图
  'ex-04': `
    <svg viewBox="0 0 260 150" role="img" aria-label="冯诺依曼五大部件架构图">
      <rect x="16" y="54" width="44" height="42" fill="#F4F7FA" stroke="#14191F" stroke-width="2"/>
      <text x="38" y="79" font-family="monospace" font-size="10" font-weight="800" text-anchor="middle">IN</text>
      <rect x="84" y="20" width="92" height="36" fill="#1D4ED8" stroke="#14191F" stroke-width="2.5"/>
      <text x="130" y="42" font-family="monospace" font-size="11" font-weight="800" fill="#FFF" text-anchor="middle">CPU / ALU</text>
      <rect x="84" y="94" width="92" height="36" fill="#FACC15" stroke="#14191F" stroke-width="2.5"/>
      <text x="130" y="116" font-family="monospace" font-size="10" font-weight="800" fill="#14191F" text-anchor="middle">MEMORY (0/1)</text>
      <rect x="200" y="54" width="44" height="42" fill="#E63946" stroke="#14191F" stroke-width="2"/>
      <text x="222" y="79" font-family="monospace" font-size="10" font-weight="800" fill="#FFF" text-anchor="middle">OUT</text>
      <g stroke="#14191F" stroke-width="2.5" fill="none">
        <line x1="60" y1="75" x2="84" y2="75"/><line x1="176" y1="75" x2="200" y2="75"/>
        <line x1="118" y1="56" x2="118" y2="94"/><line x1="142" y1="56" x2="142" y2="94"/>
      </g>
    </svg>`,

  // EX-05 晶体管与集成电路：芯片引脚与晶圆
  'ex-05': `
    <svg viewBox="0 0 260 150" role="img" aria-label="晶体管与集成电路芯片线稿">
      <rect x="74" y="34" width="112" height="82" fill="#14191F" stroke="#14191F" stroke-width="2.5"/>
      <rect x="86" y="46" width="88" height="58" fill="#1D4ED8" stroke="#F4F7FA" stroke-width="2"/>
      <rect x="108" y="60" width="44" height="30" fill="#FACC15" stroke="#14191F" stroke-width="2"/>
      <g stroke="#14191F" stroke-width="3">
        <line x1="48" y1="48" x2="74" y2="48"/><line x1="48" y1="66" x2="74" y2="66"/>
        <line x1="48" y1="84" x2="74" y2="84"/><line x1="48" y1="102" x2="74" y2="102"/>
        <line x1="186" y1="48" x2="212" y2="48"/><line x1="186" y1="66" x2="212" y2="66"/>
        <line x1="186" y1="84" x2="212" y2="84"/><line x1="186" y1="102" x2="212" y2="102"/>
      </g>
      <circle cx="130" cy="75" r="7" fill="#E63946"/>
      <text x="130" y="136" font-family="monospace" font-size="10" font-weight="800" fill="#14191F" text-anchor="middle">SILICON IC // MOORE'S LAW</text>
    </svg>`,

  // EX-06 UNIX 与 C 语言：命令行管道与代码括号
  'ex-06': `
    <svg viewBox="0 0 260 150" role="img" aria-label="UNIX 管道与 C 语言线稿">
      <rect x="26" y="20" width="208" height="110" fill="#14191F" stroke="#14191F" stroke-width="2.5"/>
      <rect x="26" y="20" width="208" height="22" fill="#E63946" stroke="#14191F" stroke-width="2"/>
      <text x="36" y="35" font-family="monospace" font-size="10" font-weight="800" fill="#FFF">UNIX // PDP-7 TERMINAL</text>
      <text x="40" y="68" font-family="monospace" font-size="14" font-weight="800" fill="#FACC15">$ cat life | grep 01</text>
      <text x="40" y="92" font-family="monospace" font-size="13" font-weight="700" fill="#F4F7FA">main() { printf("OK"); }</text>
      <rect x="40" y="106" width="12" height="14" fill="#1D4ED8"/>
      <text x="60" y="117" font-family="monospace" font-size="10" fill="#93C5FD">C LANGUAGE · 1972</text>
    </svg>`,

  // EX-07 施乐 Alto：重叠窗口与三键鼠标
  'ex-07': `
    <svg viewBox="0 0 260 150" role="img" aria-label="施乐 Alto 图形界面与鼠标线稿">
      <rect x="26" y="18" width="132" height="112" fill="#F4F7FA" stroke="#14191F" stroke-width="2.5"/>
      <rect x="38" y="30" width="76" height="58" fill="#E6EDF2" stroke="#14191F" stroke-width="2"/>
      <rect x="38" y="30" width="76" height="14" fill="#1D4ED8"/>
      <rect x="66" y="54" width="80" height="62" fill="#FFF" stroke="#14191F" stroke-width="2"/>
      <rect x="66" y="54" width="80" height="14" fill="#E63946"/>
      <polygon points="104,80 104,104 112,97 119,106 123,103 116,94 124,94" fill="#14191F"/>
      <rect x="184" y="48" width="46" height="72" rx="18" fill="#FACC15" stroke="#14191F" stroke-width="2.5"/>
      <line x1="184" y1="74" x2="230" y2="74" stroke="#14191F" stroke-width="2"/>
      <line x1="200" y1="48" x2="200" y2="74" stroke="#14191F" stroke-width="2"/>
      <line x1="214" y1="48" x2="214" y2="74" stroke="#14191F" stroke-width="2"/>
      <path d="M207 48 C207 24, 178 24, 158 34" fill="none" stroke="#14191F" stroke-width="2"/>
    </svg>`,

  // EX-08 个人电脑：经典一体机轮廓
  'ex-08': `
    <svg viewBox="0 0 260 150" role="img" aria-label="经典个人电脑一体机线稿">
      <rect x="74" y="18" width="112" height="114" rx="8" fill="#F4F7FA" stroke="#14191F" stroke-width="2.5"/>
      <rect x="88" y="30" width="84" height="58" rx="4" fill="#14191F" stroke="#14191F" stroke-width="2"/>
      <text x="130" y="64" font-family="monospace" font-size="14" font-weight="900" fill="#FACC15" text-anchor="middle">HELLO.</text>
      <rect x="128" y="102" width="44" height="8" fill="#1D4ED8" stroke="#14191F" stroke-width="1.5"/>
      <rect x="88" y="102" width="18" height="12" fill="#E63946" stroke="#14191F" stroke-width="1.5"/>
      <path d="M28 118 L64 118 M196 118 L232 118" stroke="#1D4ED8" stroke-width="2" stroke-dasharray="4 3"/>
    </svg>`,

  // EX-09 ARPANET 与 TCP/IP：去中心化路由节点网
  'ex-09': `
    <svg viewBox="0 0 260 150" role="img" aria-label="ARPANET 与 TCP/IP 数据包网络线稿">
      <g stroke="#1D4ED8" stroke-width="2.5">
        <line x1="48" y1="42" x2="130" y2="30"/><line x1="48" y1="42" x2="96" y2="110"/>
        <line x1="130" y1="30" x2="212" y2="52"/><line x1="130" y1="30" x2="96" y2="110"/>
        <line x1="96" y1="110" x2="188" y2="114"/><line x1="212" y1="52" x2="188" y2="114"/>
      </g>
      <circle cx="48" cy="42" r="14" fill="#FACC15" stroke="#14191F" stroke-width="2.5"/>
      <circle cx="130" cy="30" r="14" fill="#E63946" stroke="#14191F" stroke-width="2.5"/>
      <circle cx="212" cy="52" r="14" fill="#F4F7FA" stroke="#14191F" stroke-width="2.5"/>
      <circle cx="96" cy="110" r="14" fill="#F4F7FA" stroke="#14191F" stroke-width="2.5"/>
      <circle cx="188" cy="114" r="14" fill="#1D4ED8" stroke="#14191F" stroke-width="2.5"/>
      <rect x="112" y="64" width="44" height="20" fill="#14191F"/>
      <text x="134" y="78" font-family="monospace" font-size="10" font-weight="800" fill="#FACC15" text-anchor="middle">TCP/IP</text>
    </svg>`,

  // EX-10 万维网 WWW：地球经纬线 + 超链接标签
  'ex-10': `
    <svg viewBox="0 0 260 150" role="img" aria-label="万维网超文本地球线稿">
      <circle cx="130" cy="75" r="50" fill="#F4F7FA" stroke="#14191F" stroke-width="2.5"/>
      <ellipse cx="130" cy="75" rx="24" ry="50" fill="none" stroke="#1D4ED8" stroke-width="2"/>
      <line x1="80" y1="75" x2="180" y2="75" stroke="#1D4ED8" stroke-width="2"/>
      <line x1="88" y1="50" x2="172" y2="50" stroke="#14191F" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="88" y1="100" x2="172" y2="100" stroke="#14191F" stroke-width="1.5" stroke-dasharray="4 3"/>
      <rect x="64" y="60" width="132" height="30" fill="#E63946" stroke="#14191F" stroke-width="2.5"/>
      <text x="130" y="80" font-family="monospace" font-size="14" font-weight="900" fill="#FFF" text-anchor="middle">&lt;HTTP://WWW&gt;</text>
    </svg>`,

  // EX-11 Linux 与开源：代码分支合并树与徽章
  'ex-11': `
    <svg viewBox="0 0 260 150" role="img" aria-label="开源协作分支图线稿">
      <path d="M44 112 L44 36" stroke="#14191F" stroke-width="4"/>
      <path d="M44 96 C90 96, 90 54, 136 54 L214 54" fill="none" stroke="#E63946" stroke-width="3.5"/>
      <path d="M44 74 C96 74, 108 102, 166 102 L214 102" fill="none" stroke="#1D4ED8" stroke-width="3.5"/>
      <circle cx="44" cy="36" r="10" fill="#FACC15" stroke="#14191F" stroke-width="2.5"/>
      <circle cx="44" cy="112" r="10" fill="#F4F7FA" stroke="#14191F" stroke-width="2.5"/>
      <circle cx="136" cy="54" r="10" fill="#E63946" stroke="#14191F" stroke-width="2.5"/>
      <circle cx="214" cy="54" r="10" fill="#F4F7FA" stroke="#14191F" stroke-width="2.5"/>
      <circle cx="166" cy="102" r="10" fill="#1D4ED8" stroke="#14191F" stroke-width="2.5"/>
      <text x="132" y="30" font-family="monospace" font-size="11" font-weight="800" fill="#14191F">OPEN SOURCE // GPL 1991</text>
    </svg>`,

  // EX-12 智能手机：多点触控玻璃屏与手势圆环
  'ex-12': `
    <svg viewBox="0 0 260 150" role="img" aria-label="智能手机与多点触控线稿">
      <rect x="92" y="14" width="76" height="122" rx="12" fill="#14191F" stroke="#14191F" stroke-width="2.5"/>
      <rect x="100" y="26" width="60" height="92" fill="#F4F7FA"/>
      <g stroke="#14191F" stroke-width="1.5">
        <rect x="108" y="36" width="18" height="18" fill="#E63946"/>
        <rect x="134" y="36" width="18" height="18" fill="#1D4ED8"/>
        <rect x="108" y="62" width="18" height="18" fill="#FACC15"/>
        <rect x="134" y="62" width="18" height="18" fill="#E6EDF2"/>
      </g>
      <circle cx="130" cy="126" r="4" fill="#F4F7FA"/>
      <circle cx="143" cy="96" r="16" fill="none" stroke="#E63946" stroke-width="2.5" stroke-dasharray="4 3"/>
      <circle cx="143" cy="96" r="6" fill="#E63946"/>
    </svg>`,

  // EX-13 GPU 与深度学习：并行矩阵 + 神经网络层
  'ex-13': `
    <svg viewBox="0 0 260 150" role="img" aria-label="GPU 并行与深度神经网络线稿">
      <rect x="22" y="34" width="74" height="82" fill="#14191F" stroke="#14191F" stroke-width="2.5"/>
      <g fill="#FACC15">
        <rect x="30" y="42" width="14" height="14"/><rect x="50" y="42" width="14" height="14"/><rect x="70" y="42" width="18" height="14"/>
        <rect x="30" y="62" width="14" height="14"/><rect x="50" y="62" width="14" height="14"/><rect x="70" y="62" width="18" height="14"/>
        <rect x="30" y="82" width="14" height="14"/><rect x="50" y="82" width="14" height="14"/><rect x="70" y="82" width="18" height="14"/>
      </g>
      <g stroke="#1D4ED8" stroke-width="1.8">
        <line x1="130" y1="36" x2="180" y2="54"/><line x1="130" y1="36" x2="180" y2="96"/>
        <line x1="130" y1="75" x2="180" y2="54"/><line x1="130" y1="75" x2="180" y2="96"/>
        <line x1="130" y1="114" x2="180" y2="54"/><line x1="130" y1="114" x2="180" y2="96"/>
        <line x1="180" y1="54" x2="228" y2="75"/><line x1="180" y1="96" x2="228" y2="75"/>
      </g>
      <circle cx="130" cy="36" r="8" fill="#F4F7FA" stroke="#14191F" stroke-width="2"/>
      <circle cx="130" cy="75" r="8" fill="#F4F7FA" stroke="#14191F" stroke-width="2"/>
      <circle cx="130" cy="114" r="8" fill="#F4F7FA" stroke="#14191F" stroke-width="2"/>
      <circle cx="180" cy="54" r="9" fill="#1D4ED8" stroke="#14191F" stroke-width="2"/>
      <circle cx="180" cy="96" r="9" fill="#1D4ED8" stroke="#14191F" stroke-width="2"/>
      <circle cx="228" cy="75" r="11" fill="#E63946" stroke="#14191F" stroke-width="2"/>
    </svg>`,

  // EX-14 AlphaGo：棋盘网格与第 37 手高亮
  'ex-14': `
    <svg viewBox="0 0 260 150" role="img" aria-label="AlphaGo 围棋棋盘与第37手线稿">
      <rect x="64" y="16" width="132" height="118" fill="#F4F7FA" stroke="#14191F" stroke-width="2.5"/>
      <g stroke="#14191F" stroke-width="1.5">
        <line x1="86" y1="16" x2="86" y2="134"/><line x1="108" y1="16" x2="108" y2="134"/>
        <line x1="130" y1="16" x2="130" y2="134"/><line x1="152" y1="16" x2="152" y2="134"/><line x1="174" y1="16" x2="174" y2="134"/>
        <line x1="64" y1="36" x2="196" y2="36"/><line x1="64" y1="56" x2="196" y2="56"/>
        <line x1="64" y1="76" x2="196" y2="76"/><line x1="64" y1="96" x2="196" y2="96"/><line x1="64" y1="116" x2="196" y2="116"/>
      </g>
      <circle cx="108" cy="56" r="9" fill="#14191F"/>
      <circle cx="130" cy="96" r="9" fill="#14191F"/>
      <circle cx="152" cy="76" r="9" fill="#FFF" stroke="#14191F" stroke-width="2"/>
      <circle cx="152" cy="56" r="12" fill="#E63946" stroke="#14191F" stroke-width="2.5"/>
      <text x="152" y="60" font-family="monospace" font-size="9" font-weight="900" fill="#FFF" text-anchor="middle">37</text>
      <text x="24" y="80" font-family="monospace" font-size="10" font-weight="800" fill="#1D4ED8">MOVE</text>
    </svg>`,

  // EX-15 Transformer：自注意力权重连线矩阵
  'ex-15': `
    <svg viewBox="0 0 260 150" role="img" aria-label="Transformer 自注意力机制线稿">
      <g stroke="#E63946" stroke-width="2" fill="none">
        <path d="M52 104 C52 52, 130 52, 130 104"/>
        <path d="M52 104 C52 30, 208 30, 208 104" stroke="#1D4ED8" stroke-width="2.5"/>
        <path d="M104 104 C104 60, 156 60, 156 104" stroke="#14191F" stroke-dasharray="4 3"/>
        <path d="M130 104 C130 48, 208 48, 208 104"/>
      </g>
      <g font-family="monospace" font-size="10" font-weight="900" text-anchor="middle">
        <rect x="34" y="104" width="36" height="24" fill="#FACC15" stroke="#14191F" stroke-width="2"/><text x="52" y="120">Q</text>
        <rect x="86" y="104" width="36" height="24" fill="#F4F7FA" stroke="#14191F" stroke-width="2"/><text x="104" y="120">K</text>
        <rect x="138" y="104" width="36" height="24" fill="#1D4ED8" stroke="#14191F" stroke-width="2"/><text x="156" y="120" fill="#FFF">V</text>
        <rect x="190" y="104" width="36" height="24" fill="#E63946" stroke="#14191F" stroke-width="2"/><text x="208" y="120" fill="#FFF">OUT</text>
      </g>
      <text x="130" y="24" font-family="monospace" font-size="10" font-weight="800" fill="#14191F" text-anchor="middle">SELF-ATTENTION // 2017</text>
    </svg>`,

  // EX-16 大语言模型与人机协作：人类与机器对话波普徽章
  'ex-16': `
    <svg viewBox="0 0 260 150" role="img" aria-label="大语言模型与人机协作线稿">
      <rect x="24" y="26" width="112" height="46" fill="#FACC15" stroke="#14191F" stroke-width="2.5"/>
      <text x="80" y="54" font-family="monospace" font-size="12" font-weight="900" fill="#14191F" text-anchor="middle">HUMAN PROMPT</text>
      <rect x="124" y="78" width="112" height="46" fill="#1D4ED8" stroke="#14191F" stroke-width="2.5"/>
      <text x="180" y="106" font-family="monospace" font-size="12" font-weight="900" fill="#FFF" text-anchor="middle">AI AGENT // 01</text>
      <path d="M142 49 L180 49 L180 72" fill="none" stroke="#E63946" stroke-width="3"/>
      <path d="M118 101 L80 101 L80 78" fill="none" stroke="#14191F" stroke-width="3"/>
      <circle cx="180" cy="49" r="6" fill="#E63946"/>
      <circle cx="80" cy="101" r="6" fill="#14191F"/>
    </svg>`
};

export function getExhibitArtwork(id) {
  return ARTWORKS[id] || ARTWORKS['ex-01'];
}
