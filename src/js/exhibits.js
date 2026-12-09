export const GALLERIES = [
  {
    id: 'gate-1',
    gateCode: 'GATE 01',
    period: '1843–1946',
    title: 'Engines & Logic',
    accent: 'blue',
    summary: 'Before silicon chips existed, mathematicians and engineers used brass gears, paper tape, and glowing vacuum tubes to prove that computation could be universal.',
    exhibits: [
      {
        id: 'ex-01',
        code: 'EX-01',
        year: '1843',
        title: 'The Analytical Engine & the First Program',
        figure: 'Charles Babbage / Ada Lovelace',
        milestone: 'The first published algorithm written for a general-purpose computing machine',
        facts: {
          time: '1843 (Victorian London)',
          figure: 'Charles Babbage (machine architect) & Ada Lovelace (algorithm author)',
          event: 'Ada published Note G detailing a punched-card algorithm to compute Bernoulli numbers on Babbage’s Analytical Engine.',
          significance: 'Separated software logic from hardware mechanics and envisioned computers manipulating music and symbols beyond pure arithmetic.'
        },
        description:
          'In 1843, mathematician Charles Babbage drafted plans for the Analytical Engine, a steam-powered mechanical computer controlled by punched cards. Translating an Italian memoir on the machine, Ada Lovelace added extensive notes containing the world’s first published computer algorithm—a step-by-step sequence to calculate Bernoulli numbers. Although nineteenth-century machining never completed the full engine, Ada saw further than anyone else: she recognized that a general-purpose engine could weave music, graphics, and abstract symbols just as easily as numbers, founding the culture of software.',
        pioneerId: 'ada',
        compare: {
          then: {
            title: 'Steam-Driven Brass Gears & Punched Cards',
            badge: '~0.1 OPS / SEC',
            desc: 'Designed at the scale of a small locomotive, requiring manually punched paper cards and several seconds of gear rotation per operation.',
            meter: 8
          },
          now: {
            title: 'Modern High-Level Languages & Cloud Compilers',
            badge: 'BILLIONS OF OPS / SEC',
            desc: 'Built on the exact same loops and branching logic Ada described, a few lines of code today orchestrate global server clusters in milliseconds.',
            meter: 96
          }
        }
      },
      {
        id: 'ex-02',
        code: 'EX-02',
        year: '1936',
        title: 'The Turing Machine & Codebreaking',
        figure: 'Alan Turing',
        milestone: 'An infinite strip of paper tape defined the mathematical limits of computation',
        facts: {
          time: '1936 (paper) / 1940 (Bletchley Park)',
          figure: 'Alan Turing (British mathematician & father of computer science)',
          event: 'Formalized the Universal Turing Machine and led the electromechanical Bombe design that cracked the Enigma cipher.',
          significance: 'Established the theoretical foundation of all modern computers and launched AI philosophy with the 1950 Turing Test.'
        },
        description:
          'In 1936, 24-year-old Alan Turing published "On Computable Numbers," introducing an abstract device consisting of an infinite tape, a read/write head, and a table of state rules—the Universal Turing Machine. During World War II at Bletchley Park, he helped engineer the electromechanical Bombe to break German Enigma ciphers, shortening the war by an estimated two years. Turing proved that a single programmable machine could simulate any computable process, laying both the mathematical bedrock of computer science and the earliest philosophical blueprint for artificial intelligence.',
        pioneerId: 'turing',
        compare: {
          then: {
            title: 'Abstract Paper Tape & Electromechanical Drums',
            badge: 'THOUSANDS OF CHECKS / MIN',
            desc: 'Bletchley Park Bombes spun dozens of wired drums and relays in roaring rooms to test Enigma key settings one by one.',
            meter: 12
          },
          now: {
            title: 'Turing-Complete Pocket & Cloud Devices',
            badge: 'UNIVERSAL DIGITAL COMPUTE',
            desc: 'From smartwatches to supercomputers, every digital processor on Earth remains mathematically equivalent to Turing’s 1936 tape machine.',
            meter: 94
          }
        }
      },
      {
        id: 'ex-03',
        code: 'EX-03',
        year: '1946',
        title: 'ENIAC: The Vacuum-Tube Giant',
        figure: 'John Mauchly / J. Presper Eckert / The ENIAC Six',
        milestone: 'The first programmable electronic general-purpose digital computer unveiled',
        facts: {
          time: 'February 14, 1946 (University of Pennsylvania)',
          figure: 'John Mauchly, J. Presper Eckert, and six pioneering women programmers',
          event: 'Built ENIAC with nearly 18,000 vacuum tubes capable of performing 5,000 additions per second.',
          significance: 'Proved electronic pulses could outrun mechanical relays by a factor of a thousand, ushering in the electronic computing era.'
        },
        description:
          'Unveiled in February 1946 at the University of Pennsylvania, ENIAC (Electronic Numerical Integrator and Computer) was an industrial colossus: 17,468 vacuum tubes, 30 tons of steel, 170 square meters of floor space, and 150 kilowatts of electrical draw. Programmed via plugboards and switches by six brilliant women mathematicians, ENIAC performed 5,000 additions per second—shrinking ballistic calculations that once took human computers weeks into mere seconds. Despite frequent tube burnouts, it proved that high-speed electronic computing was no longer science fiction.',
        pioneerId: null,
        compare: {
          then: {
            title: '30-Ton Room-Sized Vacuum-Tube Array',
            badge: '5,000 ADDITIONS / SEC',
            desc: 'Required manual cable rewiring to switch programs and drew enough power to heat a small neighborhood.',
            meter: 10
          },
          now: {
            title: 'Palm-Sized Smartphone SoC',
            badge: '10,000,000x+ FASTER',
            desc: 'Weighing under 200 grams and sipping a few watts, a fingernail-sized chip packs billions of transistors and dwarfs ENIAC’s entire hall.',
            meter: 99
          }
        }
      },
      {
        id: 'ex-04',
        code: 'EX-04',
        year: '1945',
        title: 'Von Neumann Stored-Program Architecture',
        figure: 'John von Neumann',
        milestone: 'Storing instructions alongside data in memory ended manual cable rewiring',
        facts: {
          time: 'June 1945 (First Draft of a Report on the EDVAC)',
          figure: 'John von Neumann (Hungarian-American polymath)',
          event: 'Synthesized the five-part computer model (ALU, control unit, memory, input, output) using unified binary memory.',
          significance: 'Defined the core hardware blueprint still powering nearly every laptop, smartphone, and server eight decades later.'
        },
        description:
          'In 1945, mathematician John von Neumann distilled early electronic computer engineering into the "First Draft of a Report on the EDVAC." He articulated a clean five-unit architecture—arithmetic logic unit, control unit, memory, input, and output—and championed storing both program instructions and raw data as binary numbers in the same memory space. Switching tasks no longer meant physically rewiring switches and cables; a computer could simply load a new program into memory, creating the universal software-driven machine we rely on today.',
        pioneerId: 'neumann',
        compare: {
          then: {
            title: 'Mercury Delay-Line Memory & Serial Fetch',
            badge: '~1,000 WORDS OF RAM',
            desc: 'Early stored-program machines bounced acoustic pulses through liquid mercury tubes to remember a few kilobytes of binary instructions.',
            meter: 14
          },
          now: {
            title: 'Multi-Core Caches & High-Bandwidth Memory',
            badge: 'TENS OF GIGABYTES',
            desc: 'The five core blocks remain intact, enhanced by multi-level on-die caches and HBM stacks that tame the classic Von Neumann bottleneck.',
            meter: 92
          }
        }
      }
    ]
  },
  {
    id: 'gate-2',
    gateCode: 'GATE 02',
    period: '1947–1984',
    title: 'Silicon & Personal Power',
    accent: 'red',
    summary: 'Transistors shrank room-sized beasts onto desks, while operating systems and graphical interfaces handed computing power directly to individuals.',
    exhibits: [
      {
        id: 'ex-05',
        code: 'EX-05',
        year: '1947',
        title: 'The Transistor & Integrated Circuit',
        figure: 'Bardeen / Brattain / Shockley / Jack Kilby',
        milestone: 'The physical spark of Silicon Valley: etching billions of switches onto silicon',
        facts: {
          time: '1947 (Transistor) / 1958 (Integrated Circuit)',
          figure: 'Bell Labs trio (Bardeen, Brattain, Shockley) & Texas Instruments’ Jack Kilby',
          event: 'Invented solid-state semiconductor switches and integrated multiple components onto a single monolithic chip.',
          significance: 'Launched Moore’s Law’s decades-long exponential shrinkage, making guidance computers and pocket electronics possible.'
        },
        description:
          'In December 1947, Bell Labs physicists John Bardeen, Walter Brattain, and William Shockley demonstrated the point-contact transistor, replacing fragile, power-hungry vacuum tubes with a tiny solid-state semiconductor switch. Eleven years later, Jack Kilby built the first integrated circuit by placing multiple components onto one semiconductor substrate. Together, these breakthroughs enabled Apollo guidance computers to reach the Moon and ignited Moore’s Law—doubling transistor density roughly every two years to build the physical foundation of the digital age.',
        pioneerId: null,
        compare: {
          then: {
            title: 'Hand-Assembled Point-Contact Transistor',
            badge: 'CENTIMETER-SCALE SINGLE SWITCH',
            desc: 'Early transistors looked like tiny metal caps, and the very first integrated circuits held only a handful of components.',
            meter: 10
          },
          now: {
            title: '3-Nanometer EUV Lithography Processors',
            badge: '100B+ TRANSISTORS / CHIP',
            desc: 'Extreme ultraviolet light now carves features just dozens of atoms wide, multiplying circuit density by more than a billionfold.',
            meter: 98
          }
        }
      },
      {
        id: 'ex-06',
        code: 'EX-06',
        year: '1969',
        title: 'UNIX & the C Programming Language',
        figure: 'Ken Thompson / Dennis Ritchie',
        milestone: 'The "everything is a file" philosophy and the shared mother tongue of systems code',
        facts: {
          time: '1969–1972 (Bell Labs, New Jersey)',
          figure: 'Ken Thompson (UNIX creator) & Dennis Ritchie (creator of C)',
          event: 'Built the minimalist UNIX operating system on a spare minicomputer and invented C to rewrite its kernel portably.',
          significance: 'Defined timeless software engineering elegance—composability, pipes, and portability—birthing Linux, macOS, and Android.'
        },
        description:
          'In 1969, Bell Labs researcher Ken Thompson wanted a clean environment to run a space-travel game on an unused PDP-7 minicomputer and ended up crafting UNIX. Soon after, Dennis Ritchie designed the C programming language so the UNIX kernel could be rewritten without tying it to one vendor’s assembly code. UNIX’s philosophy—small tools that do one job well, chained together via text pipes—quietly shaped modern computing culture and still beats beneath macOS, Linux servers, and billions of smartphones.',
        pioneerId: null,
        compare: {
          then: {
            title: 'PDP-7 Minicomputer & Paper Teletype',
            badge: '~8 KB OF MEMORY',
            desc: 'No color screen in sight—programmers typed crisp two-letter commands (ls, cp, rm) onto clacking rolls of paper.',
            meter: 16
          },
          now: {
            title: 'Global UNIX-Like Cloud & Mobile Ecosystem',
            badge: 'BILLIONS OF ENDPOINTS',
            desc: 'Over half a century later, C interfaces and POSIX shell pipelines remain the bedrock of cloud infrastructure and mobile OSes.',
            meter: 95
          }
        }
      },
      {
        id: 'ex-07',
        code: 'EX-07',
        year: '1973',
        title: 'Xerox Alto & the Graphical Interface',
        figure: 'Xerox PARC Research Team',
        milestone: 'Birthplace of windows, icons, the mouse, and the modern digital desktop',
        facts: {
          time: '1973 (Palo Alto, California)',
          figure: 'Chuck Thacker, Butler Lampson, Alan Kay & Xerox PARC engineers',
          event: 'Engineered the Alto personal workstation with a bitmapped display, 3-button mouse, overlapping windows, and Ethernet.',
          significance: 'Transformed computers from intimidating command prompts into visual workspaces, inspiring both Apple and Microsoft.'
        },
        description:
          'At a time when most computers still spoke only in blinking green command lines, researchers at Xerox PARC built the Alto in 1973—a workstation a full decade ahead of its time. It combined a crisp bitmapped portrait monitor, a three-button mouse, overlapping windows, WYSIWYG document editing, and Ethernet local networking. Although Xerox never mass-marketed the Alto, Steve Jobs’s famous 1979 visit to PARC sparked the graphical user interface revolution that brought visual computing into everyday life.',
        pioneerId: null,
        compare: {
          then: {
            title: 'Monochrome Portrait Lab Workstation',
            badge: '606×808 MONOCHROME',
            desc: 'Costing tens of thousands of dollars per unit, only around 2,000 Altos were built for elite labs and universities.',
            meter: 20
          },
          now: {
            title: 'High-Refresh Retina & Spatial Interfaces',
            badge: 'UNIVERSAL VISUAL LITERACY',
            desc: 'Folders, icons, scrollbars, and cut-and-paste metaphors invented in 1973 are now intuitive to children worldwide.',
            meter: 94
          }
        }
      },
      {
        id: 'ex-08',
        code: 'EX-08',
        year: '1984',
        title: 'The Personal Computer Wave: Apple II & Mac',
        figure: 'Steve Jobs / Steve Wozniak',
        milestone: 'Computers left corporate basements to become "a bicycle for the mind"',
        facts: {
          time: '1977 (Apple II) / 1984 (Macintosh)',
          figure: 'Steve Wozniak, Steve Jobs, and the open IBM PC compatible ecosystem',
          event: 'Delivered ready-to-use home color computers and the first mass-market GUI personal computer.',
          significance: 'Shattered mainframe monopolies and turned ordinary people into independent publishers, musicians, and programmers.'
        },
        description:
          'Steve Wozniak’s 1977 Apple II brought an approachable, color-capable personal computer into living rooms and classrooms. Seven years later, the 1984 Macintosh introduced millions to the mouse, crisp typography, and friendly graphical icons, while the open IBM PC standard fueled an explosion of affordable compatible hardware. More than a commercial boom, the personal computer revolution was a cultural shift: for the first time, individuals owned their own printing press, synth studio, and coding canvas right on their desk.',
        pioneerId: null,
        compare: {
          then: {
            title: 'Original 128 KB Macintosh',
            badge: '8 MHz CPU · 3.5" FLOPPY',
            desc: 'Priced at $2,495 (over $7,000 adjusted for inflation) with a built-in 9-inch monochrome screen and no hard drive.',
            meter: 22
          },
          now: {
            title: 'Silent All-Day Personal Workstations',
            badge: 'MULTI-CORE + NEURAL ENGINE',
            desc: 'Featherweight laptops now edit 4K cinema, run local AI models, and last all day on a single charge.',
            meter: 93
          }
        }
      }
    ]
  },
  {
    id: 'gate-3',
    gateCode: 'GATE 03',
    period: '1969–2007',
    title: 'Networks & Open Source',
    accent: 'blue',
    summary: 'Isolated machines linked into a global web of packets, hypertext, and open-source code—eventually shrinking into a connected glass slab in every pocket.',
    exhibits: [
      {
        id: 'ex-09',
        code: 'EX-09',
        year: '1969',
        title: 'ARPANET & the TCP/IP Protocol',
        figure: 'Vint Cerf / Bob Kahn / Leonard Kleinrock',
        milestone: 'The first packet-switched message opened the decentralized global highway',
        facts: {
          time: '1969 (ARPANET link) / 1983 (TCP/IP adoption)',
          figure: 'Leonard Kleinrock, Vint Cerf, and Bob Kahn',
          event: 'Sent the first host-to-host message ("LO" before crashing) and standardized TCP/IP for interconnecting diverse networks.',
          significance: 'Created the universal traffic rules of the modern Internet, allowing any machine anywhere to exchange data reliably.'
        },
        description:
          'On the night of October 29, 1969, UCLA sent the first host-to-host ARPANET message to Stanford: "LOGIN." The system crashed after transmitting just "LO"—accidentally writing the most poetic opening line in network history. Soon after, Vint Cerf and Bob Kahn engineered the TCP/IP protocol suite to slice information into independent packets that route around failures and reassemble at their destination. When ARPANET adopted TCP/IP in 1983, the true global Internet was born.',
        pioneerId: null,
        compare: {
          then: {
            title: '4 University Mainframes on 50 Kbps Lines',
            badge: '4 NETWORK NODES',
            desc: 'Connected only four West Coast research sites; transferring a single modern smartphone photo would have taken minutes.',
            meter: 12
          },
          now: {
            title: 'Subsea Fiber & Satellite Mesh Internet',
            badge: '5.5B+ CONNECTED PEOPLE',
            desc: 'Exabytes of TCP/IP packets race continuously across undersea fiber-optic cables and wireless networks every second.',
            meter: 98
          }
        }
      },
      {
        id: 'ex-10',
        code: 'EX-10',
        year: '1989',
        title: 'Birth of the World Wide Web',
        figure: 'Tim Berners-Lee',
        milestone: 'HTML, HTTP, and URLs turned the Internet into an open public library',
        facts: {
          time: '1989 (proposal) / 1991 (first live website at CERN)',
          figure: 'Tim Berners-Lee (British computer scientist at CERN)',
          event: 'Invented HTML, HTTP, URLs, and the first web browser, then persuaded CERN to release the Web royalty-free.',
          significance: 'Transformed an academic command-line network into an accessible medium anyone can browse or publish to with a single link.'
        },
        description:
          'In 1989, British scientist Tim Berners-Lee at CERN proposed linking hypertext documents over the Internet so physicists worldwide could share knowledge effortlessly. He coded the first web server, the first browser, and the first webpage himself. Most crucially, in 1993 he convinced CERN to place the World Wide Web into the public domain royalty-free. That generous gift is the exact reason you can open a public URL right now and walk through this digital museum without asking permission.',
        pioneerId: 'bernerslee',
        compare: {
          then: {
            title: 'Plain-Text info.cern.ch Homepage',
            badge: 'WEBSITE #1 ON EARTH',
            desc: 'Pure monochrome text and underlined links hosted on a NeXT cube wearing a handwritten sticker: "DO NOT POWER DOWN."',
            meter: 15
          },
          now: {
            title: 'Interactive Open Web Platform',
            badge: '1B+ WEBSITES',
            desc: 'From collaborative apps and streaming cinema to the Canvas traffic and Web Audio running in this tab, the Web is humanity’s shared canvas.',
            meter: 97
          }
        }
      },
      {
        id: 'ex-11',
        code: 'EX-11',
        year: '1991',
        title: 'Linux & the Open-Source Movement',
        figure: 'Linus Torvalds / Richard Stallman',
        milestone: 'A "just a hobby" post ignited the largest collaborative software effort in history',
        facts: {
          time: 'August 25, 1991 (Helsinki, Finland)',
          figure: 'Linus Torvalds (Linux kernel) & Richard Stallman (GNU & GPL)',
          event: '21-year-old student Linus posted his homegrown kernel online under the GPL license, inviting global hackers to contribute.',
          significance: 'Proved that open, decentralized community collaboration can build the world’s most reliable digital infrastructure.'
        },
        description:
          'In August 1991, 21-year-old Finnish student Linus Torvalds posted a modest note to a Usenet newsgroup announcing a free operating system kernel—"just a hobby, won’t be big and professional like GNU." Paired with Richard Stallman’s GNU tools and the GPL open-source license, Linux attracted thousands of volunteer programmers across the globe. Three decades later, that "hobby" powers virtually every major cloud server, 100% of the world’s top 500 supercomputers, and billions of Android phones.',
        pioneerId: 'linus',
        compare: {
          then: {
            title: 'Linux 0.01 (~10,000 Lines of C)',
            badge: '1 STUDENT AUTHOR',
            desc: 'Ran only on 386 PCs and was shared over a university FTP server with a few dozen curious enthusiasts.',
            meter: 18
          },
          now: {
            title: '30M+ Lines of Global Shared Infrastructure',
            badge: '100% OF TOP 500 SUPERCOMPUTERS',
            desc: 'Thousands of developers from independent communities and tech giants merge tens of thousands of patches every year.',
            meter: 96
          }
        }
      },
      {
        id: 'ex-12',
        code: 'EX-12',
        year: '2007',
        title: 'Smartphones & Mobile Computing',
        figure: 'Multi-Touch & Mobile Ecosystem Pioneers',
        milestone: 'Physical keys vanished as computing moved from the desk into every pocket',
        facts: {
          time: '2007 (original iPhone launch & rapid Android rise)',
          figure: 'Steve Jobs, Andy Rubin & global mobile silicon and telecom engineers',
          event: 'Fused capacitive multi-touch glass, full desktop-class web browsing, and cellular broadband into a handheld computer.',
          significance: 'Brought billions of people online without ever owning a PC, reshaping communication, photography, payments, and media culture.'
        },
        description:
          'In 2007, the debut of the original iPhone redefined personal hardware: fixed plastic keyboards disappeared in favor of a single multi-touch glass canvas that reshaped itself for every app. Paired with the rapid global expansion of open-source Android devices and 4G/5G networks, computing ceased to be a place you sat down at after work. It became an always-on, pocket-sized extension of human memory, cameras, maps, and social life.',
        pioneerId: null,
        compare: {
          then: {
            title: '3.5-Inch Screen & 2G Cellular Edge',
            badge: '128 MB RAM · NO APP STORE',
            desc: 'Shipped with just a handful of built-in utilities and no copy-paste, yet inertial finger scrolling stunned the world.',
            meter: 28
          },
          now: {
            title: 'Pocket Cinema Studio & AI Companion',
            badge: '6.8B+ ACTIVE SMARTPHONES',
            desc: 'The fact that you can open this responsive museum smoothly on a vertical phone screen is a direct legacy of the mobile web era.',
            meter: 95
          }
        }
      }
    ]
  },
  {
    id: 'gate-4',
    gateCode: 'GATE 04',
    period: '2012–2026',
    title: 'Intelligence & Scale',
    accent: 'red',
    summary: 'Parallel GPUs awakened neural networks from decades of winter, moving computers from rigid instruction-following toward language, reasoning, and creative partnership.',
    exhibits: [
      {
        id: 'ex-13',
        code: 'EX-13',
        year: '2012',
        title: 'GPUs & the Deep Learning Breakthrough',
        figure: 'Geoffrey Hinton / Alex Krizhevsky / Ilya Sutskever',
        milestone: 'Gaming graphics cards unexpectedly ignited the modern deep learning engine',
        facts: {
          time: 'September 2012 (ImageNet Challenge)',
          figure: 'Geoffrey Hinton’s University of Toronto team (AlexNet) & Fei-Fei Li (ImageNet)',
          event: 'Trained a deep convolutional neural network on two consumer GPUs, slashing image recognition error rates by over 10 points.',
          significance: 'Proved the winning formula of big data, parallel GPU compute, and deep neural networks that kicked off the modern AI boom.'
        },
        description:
          'After decades of "AI winters," University of Toronto researchers Alex Krizhevsky, Ilya Sutskever, and Geoffrey Hinton trained AlexNet in 2012 using two off-the-shelf NVIDIA gaming GPUs and Fei-Fei Li’s million-image ImageNet dataset. Their deep neural network crushed traditional vision algorithms by an unprecedented margin. Researchers suddenly realized that graphics chips built for 3D video games were ideal engines for parallel neural matrix math—igniting breakthroughs in computer vision, speech, and autonomous systems.',
        pioneerId: null,
        compare: {
          then: {
            title: 'Two GTX 580 Gaming GPUs in a Bedroom PC',
            badge: '60M PARAMETERS',
            desc: 'Trained for five to six days on a single desktop workstation—an audacious parallel-computing experiment at the time.',
            meter: 24
          },
          now: {
            title: 'Liquid-Cooled AI Superclusters',
            badge: 'TRILLION-PARAMETER SCALE',
            desc: 'Tens of thousands of dedicated AI accelerators linked by optical interconnects operate as unified brains with millions of times more compute.',
            meter: 99
          }
        }
      },
      {
        id: 'ex-14',
        code: 'EX-14',
        year: '2016',
        title: 'AlphaGo & Deep Reinforcement Learning',
        figure: 'Demis Hassabis / David Silver (DeepMind)',
        milestone: 'Move 37 stunned Go grandmasters and revealed non-human strategic intuition',
        facts: {
          time: 'March 2016 (Seoul, South Korea)',
          figure: 'DeepMind research team & 18-time world champion Lee Sedol',
          event: 'AlphaGo defeated Lee Sedol 4–1 in Go, playing the audacious, creative Move 37 in Game 2.',
          significance: 'Showed machines could transcend brute-force search to discover original strategies through self-play, later accelerating science via AlphaFold.'
        },
        description:
          'With more board configurations than atoms in the observable universe, Go was long viewed as the final fortress of human intuition. In March 2016, DeepMind’s AlphaGo combined deep neural networks with Monte Carlo tree search to defeat world champion Lee Sedol 4–1 in Seoul. Its iconic Move 37 in Game 2 broke centuries of classical wisdom yet proved devastatingly effective—demonstrating to the entire world that reinforcement learning through millions of self-play games can uncover genuinely novel insight.',
        pioneerId: null,
        compare: {
          then: {
            title: 'Distributed AlphaGo Match Cluster',
            badge: '1,920 CPUS + 280 GPUS',
            desc: 'Dedicated massive distributed search power to mastering a single perfect-information board game.',
            meter: 45
          },
          now: {
            title: 'AlphaFold & Scientific Discovery AI',
            badge: '200M+ PROTEIN STRUCTURES',
            desc: 'Descendant deep learning and RL systems now leave the game board behind to unlock biology, materials science, and mathematics.',
            meter: 94
          }
        }
      },
      {
        id: 'ex-15',
        code: 'EX-15',
        year: '2017',
        title: 'The Transformer Architecture',
        figure: 'Ashish Vaswani & 7 Google Brain Co-Authors',
        milestone: '"Attention Is All You Need" unified the engine behind modern generative AI',
        facts: {
          time: 'June 2017 (NeurIPS Paper)',
          figure: 'Eight researchers at Google Brain and Google Research',
          event: 'Replaced slow sequential recurrent networks with a fully parallelizable self-attention neural architecture.',
          significance: 'Unlocked scaling laws across massive datasets, becoming the shared core of virtually every modern LLM and multimodal model.'
        },
        description:
          'In 2017, eight researchers published a concise paper with an unforgettable title: "Attention Is All You Need." Their Transformer architecture discarded older step-by-step recurrent loops, letting every word in a sequence attend to every other word simultaneously in parallel. That elegant design allowed neural networks to absorb internet-scale knowledge efficiently, unlocking predictable scaling laws and directly powering the explosion of large language and multimodal models.',
        pioneerId: null,
        compare: {
          then: {
            title: 'Original Translation Transformer',
            badge: '65M PARAMS · 512 TOKENS',
            desc: 'Built to improve English-German and English-French translation, trained in just 3.5 days on eight P100 GPUs.',
            meter: 30
          },
          now: {
            title: 'Million-Token Multimodal Foundation Models',
            badge: 'TEXT / CODE / VISION / AUDIO',
            desc: 'The same self-attention backbone now ingests entire codebases, hours of video, and complex reasoning chains in a single pass.',
            meter: 98
          }
        }
      },
      {
        id: 'ex-16',
        code: 'EX-16',
        year: '2022–2026',
        title: 'Large Language Models & Human-AI Collaboration',
        figure: 'Global Generative AI & Open-Weights Community',
        milestone: 'Natural language became a new programming interface for creative partnership',
        facts: {
          time: 'Late 2022 – 2026 (Generative AI & Agentic Era)',
          figure: 'Global AI labs, researchers, and open-source model communities',
          event: 'Conversational LLMs and tool-using AI agents entered everyday coding, research, design, and education.',
          significance: 'Shifted computing from humans memorizing machine syntax to machines understanding human intent and collaborating on creation.'
        },
        description:
          'Since conversational large language models entered mainstream life in late 2022, computing has leapt from text generation to deep reasoning, multimodal perception, and autonomous software engineering agents. By 2026, anyone can collaborate with AI partners to prototype websites, explore research, and visualize ideas using everyday language. Looking back to Ada Lovelace’s 1843 vision of a universal symbolic engine, humanity stands at a defining crossroads: machines handle relentless speed, while taste, curiosity, and purpose remain ours.',
        pioneerId: 'turing',
        compare: {
          then: {
            title: 'Rule-Based ELIZA Chatbot (1966)',
            badge: 'KEYWORD PATTERN SCRIPT',
            desc: 'Used a few hundred lines of template substitutions to echo user sentences as questions without understanding meaning.',
            meter: 14
          },
          now: {
            title: 'Multimodal Reasoning & Autonomous Agents',
            badge: 'NATURAL LANGUAGE AS CODE',
            desc: 'Describing "an OK Computer traffic vibe with Pop Art accents" lets human-AI collaboration bring a live museum online in minutes.',
            meter: 100
          }
        }
      }
    ]
  }
];

export const ALL_EXHIBITS = GALLERIES.flatMap((gallery) =>
  gallery.exhibits.map((exhibit) => ({
    ...exhibit,
    gateId: gallery.id,
    gateCode: gallery.gateCode,
    gateTitle: gallery.title
  }))
);
