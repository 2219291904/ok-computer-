/* ==========================================================================
   Cross-Era Fax / Telegraph Terminal (TRANSIT TERMINAL)
   Preset historical Q&A with 5 computing pioneers + live typewriter output
   ========================================================================== */

const PIONEERS = [
  {
    id: 'turing',
    name: 'Alan Turing',
    tag: '1950 · University of Manchester',
    greeting: 'Signal locked. Alan Turing here. If you are reading these words on a glowing pocket screen, my humble paper-tape model has traveled much farther than I imagined.',
    qa: [
      {
        q: '"Can machines think?" How do you see it today?',
        a: 'In my 1950 paper I argued that "thinking" is too slippery a word. I proposed an imitation game instead—judging machines by conversation and reasoning. If they now write code and debate art alongside you, perhaps the real question is how humans choose to live wisely with these new minds.'
      },
      {
        q: 'Why is the Universal Turing Machine the ancestor of every computer?',
        a: 'Before 1936, people assumed you needed one machine for artillery tables and another for accounting. I showed that if you encode the rules themselves as symbols on the tape, one simple universal machine can simulate any computable process.'
      },
      {
        q: 'Any words for visitors exploring this museum in 2026?',
        a: 'We can only see a short distance ahead, but we can see plenty there that needs to be done. Stay curious, and never be afraid to question assumptions everyone else takes for granted.'
      }
    ]
  },
  {
    id: 'ada',
    name: 'Ada Lovelace',
    tag: '1843 · London',
    greeting: 'Greetings from 1843. I have just finished writing Note G for Mr. Babbage’s Analytical Engine—tell me, did your century truly build machines that weave symbols?',
    qa: [
      {
        q: 'How did you write a computer program before the machine was even built?',
        a: 'Hardware delays never stop imagination. Just as the Jacquard loom weaves flowers and leaves using punched cards, the Analytical Engine can weave algebraic patterns. I simply mapped the loops and state transitions needed to compute Bernoulli numbers.'
      },
      {
        q: 'You predicted machines could compose music—it actually happened!',
        a: 'What a delight to hear! Whenever pitch and harmony can be expressed through mathematical relationships, an engine can compose intricate pieces. Still, I stand by my belief: a machine has no pretensions to originate—human spirit supplies the spark.'
      },
      {
        q: 'Do you think mathematics and poetry conflict?',
        a: 'Quite the opposite—I call my work "poetical science." Imagination discovers unseen connections, while mathematics gives those visions a structure strong enough to fly.'
      }
    ]
  },
  {
    id: 'neumann',
    name: 'John von Neumann',
    tag: '1945 · Princeton',
    greeting: 'Transmission received. John von Neumann speaking. Glad to see you are still using binary and stored-program architecture—by the way, did you ever fix the memory bottleneck?',
    qa: [
      {
        q: 'Why was putting programs and data in the same memory such a breakthrough?',
        a: 'Reprogramming ENIAC meant pulling and plugging hundreds of cables like a telephone switchboard—far too slow! Once instructions are stored as binary numbers in memory, the machine can load, branch, and switch tasks effortlessly.'
      },
      {
        q: 'Why choose binary (0 and 1) instead of our familiar base-10?',
        a: 'For electronic switches, "on" and "off" are vastly more reliable and noise-resistant than trying to distinguish ten delicate voltage levels. Pure 0s and 1s let us build skyscrapers of logic.'
      },
      {
        q: 'Would modern AI supercomputers surprise you?',
        a: 'A billionfold speedup is impressive, but what truly fascinates me is seeing thousands of chips simulate neural networks in parallel—in my final years I wrote "The Computer and the Brain," and you are writing its sequel.'
      }
    ]
  },
  {
    id: 'bernerslee',
    name: 'Tim Berners-Lee',
    tag: '1991 · CERN, Geneva',
    greeting: 'HTTP/1.0 200 OK. Tim Berners-Lee here. Welcome to this museum through an open public URL—this is the exact kind of creativity I dreamed of when building the Web.',
    qa: [
      {
        q: 'Why did you give the World Wide Web away to humanity for free?',
        a: 'If HTML and HTTP had carried licensing fees, the world would have fractured into incompatible walled networks. Only by making it royalty-free could anyone publish a page and link freely across a shared global commons.'
      },
      {
        q: 'What do you hope the Web preserves in the future?',
        a: 'That it stays decentralized and empowering for individual creators. Every time a student builds an interactive site from scratch and puts it live on a public link, the spirit of the open Web stays alive.'
      },
      {
        q: 'What did the very first website look like?',
        a: 'Pure monochrome text and underlined links running on my NeXT workstation. I taped a red handwritten warning onto the casing: "This machine is a server. DO NOT POWER IT DOWN!!"'
      }
    ]
  },
  {
    id: 'linus',
    name: 'Linus Torvalds',
    tag: '1991 · Helsinki',
    greeting: 'Hey, Linus here. Skip the grand speeches—Talk is cheap. Show me the code.',
    qa: [
      {
        q: 'Was Linux really started as "just a hobby"?',
        a: 'Absolutely! I bought a 386 PC, couldn’t afford commercial UNIX, and wanted a better terminal system to tinker with. I never expected tens of thousands of developers around the planet to jump in and build it with me.'
      },
      {
        q: 'Why did open-source collaboration work so remarkably well?',
        a: 'Because people scratched their own itches honestly, and when code is open for everyone to inspect, good ideas win fast. By the way, I later wrote Git in two weeks just to manage Linux patches—looks like you used it for this museum too!'
      },
      {
        q: 'One practical tip for anyone building a project?',
        a: 'Don’t try to architect a giant cathedral on day one. Ship something clean that actually runs, then refine it one clear commit at a time.'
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
    activePioneer = PIONEERS.find((p) => p.id === pioneerId) || PIONEERS[0];
    titleEl.textContent = `${activePioneer.name} · ${activePioneer.tag}`;
    statusEl.textContent = 'READY';

    pioneerListEl.querySelectorAll('.pioneer-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.id === activePioneer.id);
    });

    logEl.innerHTML = '';
    appendLine(`[SYS] Establishing cross-era link: ${activePioneer.name} (${activePioneer.tag})...`, 'log-entry--system');
    typeReply(activePioneer.greeting);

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
