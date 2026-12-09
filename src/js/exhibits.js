const GALLERIES_EN = [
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

const GALLERIES_ZH = [
  {
    id: 'gate-1',
    gateCode: 'GATE 01',
    period: '1843–1946',
    title: '机械与逻辑奠基',
    accent: 'blue',
    summary: '在硅芯片尚未诞生的世纪里，数学家与工程师用黄铜齿轮、纸带与真空管，第一次证明了“计算”可以被抽象成通用机器。',
    exhibits: [
      {
        id: 'ex-01',
        code: 'EX-01',
        year: '1843',
        title: '分析机与首位程序员',
        figure: '查尔斯·巴贝奇 / 阿达·洛芙莱斯',
        milestone: '人类历史上第一份面向通用计算机器的算法程序诞生',
        facts: {
          time: '1843 年（维多利亚时代伦敦）',
          figure: '查尔斯·巴贝奇（构想分析机）、阿达·洛芙莱斯（撰写算法与预言）',
          event: '阿达在翻译分析机论文时写下详尽注释，设计出计算伯努利数的穿孔卡步骤表。',
          significance: '首次提出计算机不仅能算数字，还能处理音乐与符号，奠定了软件编程思想。'
        },
        description:
          '1843 年，英国数学家查尔斯·巴贝奇提出可编程机械计算机“分析机”的蓝图，而诗人拜伦之女阿达·洛芙莱斯在为其撰写的长篇注释中，设计出世界上第一个供机器执行的伯努利数计算算法。尽管受限于十九世纪精密加工水平，分析机未能完整制造出来，但阿达敏锐地预见到通用机器不仅能处理算术，还能编织音乐、图像与符号。她的洞见让人类第一次把“程序”从“硬件”中独立出来，开启了软件文化的起点。',
        pioneerId: 'ada',
        compare: {
          then: { title: '蒸汽驱动穿孔卡与黄铜齿轮', badge: '约 0.1 次/秒', desc: '设计体量如同一台小型蒸汽机车，通过手工打孔纸卡输入指令，需要数秒钟转动齿轮完成一次算术运算。', meter: 8 },
          now: { title: '现代高级语言与编译器生态', badge: '每秒千亿级指令', desc: '同样基于循环与分支控制思想，如今一行 Python 或 C 代码可在毫秒内调度全球数百万台服务器并发运算。', meter: 96 }
        }
      },
      {
        id: 'ex-02',
        code: 'EX-02',
        year: '1936',
        title: '图灵机与密码破译',
        figure: '艾伦·图灵',
        milestone: '用一条无限纸带定义了“什么是可计算的”理论边界',
        facts: {
          time: '1936 年发表论文 / 1940 年布莱切利园实战',
          figure: '艾伦·图灵（英国数学家、计算机科学之父）',
          event: '提出抽象数学模型“通用图灵机”，并在二战中主导改进“炸弹机”破译恩尼格玛密码。',
          significance: '确立了现代计算机的理论基石，并在 1950 年以“图灵测试”叩响人工智能大门。'
        },
        description:
          '1936 年，年仅 24 岁的艾伦·图灵发表论文《论可计算数》，构建了一种仅靠无限长纸带、读写头与状态转移表就能模拟一切逻辑运算的抽象模型——通用图灵机。二战期间，他在英国布莱切利园主导研制机电破译设备“炸弹机”，成功攻破德军恩尼格玛密码，被公认使战争提前结束约两年。图灵不仅在理论上证明了单台通用机器可以胜任所有可计算任务，更用理性之光照亮了计算机科学与人工智能的源头。',
        pioneerId: 'turing',
        compare: {
          then: { title: '纸带抽象模型与机电转轮', badge: '数千次组合/分钟', desc: '布莱切利园的机电破译机依靠旋转鼓轮和继电器逐一排除密码配置，轰鸣声响彻整间机房。', meter: 12 },
          now: { title: '图灵完备的现代通用计算设备', badge: '全栈算力普及', desc: '从智能手表到云端超算，每一台现代数字设备在数学本质上依然等价于图灵在 1936 年画下的那台纸带机器。', meter: 94 }
        }
      },
      {
        id: 'ex-03',
        code: 'EX-03',
        year: '1946',
        title: 'ENIAC 电子管巨兽',
        figure: '约翰·莫奇利 / 普雷斯珀·埃克特',
        milestone: '世界第一台通用电子数字计算机正式公开运行',
        facts: {
          time: '1946 年 2 月 14 日（美国宾夕法尼亚大学）',
          figure: '约翰·莫奇利、普雷斯珀·埃克特及六位女性程序员团队',
          event: '使用近 18,000 只真空电子管建成 ENIAC，实现每秒 5,000 次加法运算。',
          significance: '宣告计算正式从机械齿轮迈入电子脉冲时代，运算速度较机械时代暴涨上千倍。'
        },
        description:
          '1946 年 2 月，宾夕法尼亚大学正式公开 ENIAC（电子数值积分计算机）。这台由莫奇利与埃克特主导研制、由六位先驱女程序员完成布线编程的巨型机器，装有近 18,000 只真空电子管，重达 30 吨，占地 170 平方米，满载功耗高达 150 千瓦。尽管每次换程序都要手工拔插数百根电缆，但它每秒 5,000 次加法的速度把原本需数周的弹道计算缩短至几秒，彻底拉开了电子计算机时代的序幕。',
        pioneerId: null,
        compare: {
          then: { title: '30 吨重、占地一间大教室', badge: '5,000 次加法/秒', desc: '17,468 只真空管频繁烧毁，耗电 150 千瓦，传闻开机时周边街区灯光都会微微一暗。', meter: 10 },
          now: { title: '掌心智能手机 SoC 芯片', badge: '超千万倍算力', desc: '重量不足 200 克、功耗仅数瓦，指甲盖大小的芯片塞入超百亿颗晶体管，算力远超当年整栋楼的电子管。', meter: 99 }
        }
      },
      {
        id: 'ex-04',
        code: 'EX-04',
        year: '1945',
        title: '冯·诺依曼存储程序架构',
        figure: '约翰·冯·诺依曼',
        milestone: '程序与数据共同存入内存，终结“插拔线缆改程序”的历史',
        facts: {
          time: '1945 年 6 月（《EDVAC 报告草案》）',
          figure: '约翰·冯·诺依曼（匈牙利裔美国数学家）',
          event: '系统总结出运算器、控制器、存储器、输入与输出五大部件及二进制存储程序原则。',
          significance: '成为近八十年来绝大多数电脑、手机与服务器至今仍在沿用的底层硬件蓝图。'
        },
        description:
          '1945 年，数学家约翰·冯·诺依曼在《关于 EDVAC 的报告草案》中，将早期电子计算机的工程经验提炼为清晰优雅的体系结构：计算机由运算器、控制器、存储器、输入与输出五大模块组成，最关键的是将“程序指令”与“待处理数据”一起以二进制形式放进同一块内存。从此以后，修改计算机功能不再需要重新焊接电路或拔插电缆，只需加载新程序即可，这一范式至今仍是现代计算设备的通用骨架。',
        pioneerId: 'neumann',
        compare: {
          then: { title: '水银延迟线存储器与串行指令', badge: '约 1,000 字内存', desc: '早期 EDVAC 靠声波在水银管里循环来暂存区区几千字节的数据，指令按顺序一条条缓慢读取。', meter: 14 },
          now: { title: '多级高速缓存与异构内存总线', badge: '数十 GB 级内存', desc: '虽然五大部件与存储程序思想从未改变，但多核流水线、片上缓存和 HBM 高带宽显存极大缓解了“冯·诺依曼瓶颈”。', meter: 92 }
        }
      }
    ]
  },
  {
    id: 'gate-2',
    gateCode: 'GATE 02',
    period: '1947–1984',
    title: '微缩与个人觉醒',
    accent: 'red',
    summary: '当晶体管把房间级巨兽缩小到桌面，操作系统与图形界面把机器从少数专家手中交到了每个普通人的指尖。',
    exhibits: [
      {
        id: 'ex-05',
        code: 'EX-05',
        year: '1947',
        title: '晶体管与集成电路',
        figure: '巴丁 / 布拉顿 / 肖克利 / 杰克·基尔比',
        milestone: '硅谷的物理起点：把亿万个电子开关微缩进一片硅晶圆',
        facts: {
          time: '1947 年晶体管诞生 / 1958 年集成电路问世',
          figure: '贝尔实验室三人组与德州仪器工程师杰克·基尔比',
          event: '发明固态半导体晶体管，并进一步将多个元件集成在同一块半导体芯片上。',
          significance: '开启了摩尔定律半个多世纪的指数级微缩狂飙，让廉价便携电子设备成为可能。'
        },
        description:
          '1947 年底，贝尔实验室的巴丁、布拉顿与肖克利发明了点接触晶体管，用体积微小的固态半导体取代了脆弱发烫的真空管；1958 年，杰克·基尔比又在同一块半导体材料上做出了首块集成电路。这一物理突破不仅让航天飞船能带上机载电脑飞向月球，更催生了“芯片上晶体管数量每两年翻倍”的摩尔定律，奠定了整个硅谷产业与数字硬件爆炸的物质根基。',
        pioneerId: null,
        compare: {
          then: { title: '手工焊接的单枚点接触晶体管', badge: '厘米级单个元件', desc: '早期晶体管像一颗小金属帽，一块芯片上最初只能勉强集成几个到几十个晶体管。', meter: 10 },
          now: { title: '3 纳米极紫外光刻制程芯片', badge: '单芯片超千亿晶体管', desc: '人类已能在指甲盖面积内雕刻出宽度仅数十个原子排列的电路，密度提升超过十亿倍。', meter: 98 }
        }
      },
      {
        id: 'ex-06',
        code: 'EX-06',
        year: '1969',
        title: 'UNIX 与 C 语言诞生',
        figure: '肯·汤普逊 / 丹尼斯·里奇',
        milestone: '“一切皆文件”的简洁哲学与现代系统编程的共同母语',
        facts: {
          time: '1969–1972 年（美国新泽西州贝尔实验室）',
          figure: '肯·汤普逊（UNIX 缔造者）、丹尼斯·里奇（C 语言之父）',
          event: '在闲置小型机上写出 UNIX 系统，并发明 C 语言重写内核以实现跨硬件移植。',
          significance: '定义了“做一件事并做到极致”的软件工程美学，直接孕育了 Linux、macOS 与 Android。'
        },
        description:
          '1969 年，贝尔实验室的肯·汤普逊为了在一台老旧的 PDP-7 小型机上运行自己写的太空游戏，顺手开发出轻量优雅的操作系统 UNIX；随后丹尼斯·里奇设计出 C 语言，并用它重写了 UNIX 内核，打破了操作系统必须绑定特定硬件汇编语言的魔咒。UNIX 倡导的“管道组合、文本流、一切皆文件”哲学至今仍在你的手机、云端服务器和每一行系统代码的血脉里跳动。',
        pioneerId: null,
        compare: {
          then: { title: 'PDP-7 小型机与纸带电传打字机', badge: '约 8 KB 内存', desc: '没有彩色显示器，程序员对着滴答作响的纸卷终端敲入简短的两个字母命令（如 ls、cp、rm）。', meter: 16 },
          now: { title: '遍布全球云端与手机的类 UNIX 家族', badge: '全球数十亿终端', desc: '从 macOS、iOS 到 Android 与 90% 以上的云服务器，半个世纪前定下的命令与 C 语言接口依然坚如磐石。', meter: 95 }
        }
      },
      {
        id: 'ex-07',
        code: 'EX-07',
        year: '1973',
        title: '施乐 Alto 与图形界面',
        figure: '施乐帕克研究中心（Xerox PARC）团队',
        milestone: '窗口、图标、鼠标与所见即所得桌面概念的真正发源地',
        facts: {
          time: '1973 年（美国加州帕洛阿尔托）',
          figure: '查克·萨克、巴特勒·兰普森、艾伦·凯等 PARC 科学家',
          event: '研制出首台配备位图显示屏、鼠标、窗口菜单与以太网接口的个人工作站 Alto。',
          significance: '把计算机从冰冷的命令行黑屏变成了直观的“数字桌面”，启发了后来的苹果与微软。'
        },
        description:
          '在 1973 年绝大多数电脑还在靠打字机和闪烁绿字交互时，施乐帕克研究中心已经造出了领先时代十年的 Alto 工作站。它首次将位图图形屏幕、三键鼠标、重叠窗口、“所见即所得”文档编辑和局域网以太网融为一体。虽然 Alto 未能大规模商业化，但 1979 年乔布斯造访 PARC 后大受震撼，将这套图形用户界面（GUI）理念带向了全世界千家万户。',
        pioneerId: null,
        compare: {
          then: { title: '黑白竖屏工作站与实验室内网', badge: '606×808 单色屏幕', desc: '单台造价超过数万美元，仅生产了约两千台，主要供顶尖研究院与高校实验室内部使用。', meter: 20 },
          now: { title: '高刷视网膜多点触控与空间界面', badge: '人人皆懂的图形交互', desc: '桌面图标、文件夹、回收站和剪贴板这些 1973 年发明的视觉隐喻，今天连三岁孩童都能无师自通。', meter: 94 }
        }
      },
      {
        id: 'ex-08',
        code: 'EX-08',
        year: '1984',
        title: '个人电脑浪潮：Apple II 与 Mac',
        figure: '史蒂夫·乔布斯 / 史蒂夫·沃兹尼亚克',
        milestone: '计算机不再属于政府与大公司，而是成为“心灵的自行车”',
        facts: {
          time: '1977 年 Apple II / 1984 年 Macintosh 发布',
          figure: '史蒂夫·沃兹尼亚克、史蒂夫·乔布斯及 IBM PC 兼容机生态',
          event: '推出面向大众的彩色个人电脑与首款大众化图形界面电脑 Macintosh。',
          significance: '彻底打破大型机的垄断，将计算权力普及至家庭、学校与独立创作者手中。'
        },
        description:
          '1977 年沃兹尼亚克设计的 Apple II 让普通家庭第一次能买到开箱即用的彩色电脑；1984 年，乔布斯伴随震撼广告推出 Macintosh，把鼠标、精致字体与图形界面变成大众消费品。与此同时，IBM PC 的开放架构催生了庞大的兼容机生态。个人电脑浪潮不仅是一项商业奇迹，更是一场文化解放运动——普通人第一次拥有了属于自己的出版工具、音乐工作站与编程画布。',
        pioneerId: null,
        compare: {
          then: { title: '128 KB 内存的初代 Macintosh', badge: '8 MHz 处理器', desc: '售价 2,495 美元（折合今天超 7,000 美元），靠 3.5 英寸软盘启动，内置 9 英寸黑白一体屏幕。', meter: 22 },
          now: { title: '轻薄静音的全天候个人计算终端', badge: '多核神经引擎笔记本', desc: '续航可达十余小时，轻松剪辑 4K 视频、运行本地大模型，个人创造力的杠杆被放大了数万倍。', meter: 93 }
        }
      }
    ]
  },
  {
    id: 'gate-3',
    gateCode: 'GATE 03',
    period: '1969–2007',
    title: '互联与开源生态',
    accent: 'blue',
    summary: '孤立的机器被协议编织成网，超文本与开源精神让知识与代码在地球两端自由流淌，并最终装进了每个人的口袋。',
    exhibits: [
      {
        id: 'ex-09',
        code: 'EX-09',
        year: '1969',
        title: 'ARPANET 与 TCP/IP 协议',
        figure: '文特·瑟夫 / 鲍勃·卡恩',
        milestone: '第一条跨主机数据包发出，去中心化的互联网高速公路通车',
        facts: {
          time: '1969 年首次连线 / 1983 年全面启用 TCP/IP',
          figure: '伦纳德·克兰罗克、文特·瑟夫、鲍勃·卡恩',
          event: '实现跨大学分组交换通信（首条消息因崩溃只发出了“LO”），并确立 TCP/IP 通用协议。',
          significance: '让全球互不相干的异构网络得以无缝互联，构成了现代互联网最底层的交通规则。'
        },
        description:
          '1969 年 10 月 29 日晚，加州大学洛杉矶分校向斯坦福研究院发送了人类第一条跨网络消息“LOGIN”，系统在传完“LO”两个字母后崩溃——却意外写下了互联网最浪漫的开场白。随后文特·瑟夫与鲍勃·卡恩设计出 TCP/IP 协议族，把信息切成独立数据包在去中心化网络中自动寻路重聚。1983 年 TCP/IP 成为标准，真正意义上的全球互联网由此诞生。',
        pioneerId: null,
        compare: {
          then: { title: '4 台高校主机与 50 Kbps 专线', badge: '4 个网络节点', desc: '全网仅连接美国西海岸四所科研机构，传输一张现代高清照片需要耗费数分钟。', meter: 12 },
          now: { title: '覆盖地球的海底光缆与星链网络', badge: '超 55 亿网民互联', desc: '每秒钟有数亿亿字节的数据包沿着 TCP/IP 协议穿越洲际海底光缆与无线基站，永不停歇。', meter: 98 }
        }
      },
      {
        id: 'ex-10',
        code: 'EX-10',
        year: '1989',
        title: '万维网（WWW）诞生',
        figure: '蒂姆·伯纳斯-李',
        milestone: 'HTML、HTTP 与 URL 三件套把互联网变成人人可逛的数字世界',
        facts: {
          time: '1989 年提出构想 / 1991 年首个网站上线',
          figure: '蒂姆·伯纳斯-李（欧洲核子研究中心 CERN 科学家）',
          event: '发明超文本标记语言 HTML、HTTP 协议、网址 URL 与世界首款浏览器，并无偿向公众开放。',
          significance: '将原本只有科研人员会用的命令行网络，变成了普通人点一下链接就能漫游的知识海洋。'
        },
        description:
          '1989 年，在瑞士 CERN 工作的英国计算机科学家蒂姆·伯纳斯-李为了方便全球物理学家共享文档，提出将超文本与互联网结合的“万维网（World Wide Web）”方案。他亲手写出了首个网页、首个服务器和首款浏览器，并在 1993 年说服 CERN 放弃专利、将万维网技术无偿赠予全人类。正是这份无私的开放决定，让你今天只需点开一个公开链接，就能看到眼前的这座数字展馆。',
        pioneerId: 'bernerslee',
        compare: {
          then: { title: '纯黑白文字的 info.cern.ch 首页', badge: '全球第 1 个网站', desc: '没有图片、没有样式表，仅靠蓝色下划线文字链接跳转，服务器机身还贴着“请勿断电”的手写纸条。', meter: 15 },
          now: { title: '承载全人类交互应用的开放 Web', badge: '超十亿活跃站点', desc: '从视频流媒体、在线协作文档到你此刻正在互动的 Canvas 与 Web Audio，Web 已成为最普及的应用平台。', meter: 97 }
        }
      },
      {
        id: 'ex-11',
        code: 'EX-11',
        year: '1991',
        title: 'Linux 与开源协作运动',
        figure: '林纳斯·托瓦兹 / 理查德·斯托曼',
        milestone: '一封“只是业余爱好”的邮件，点燃了改变世界的全球代码共享',
        facts: {
          time: '1991 年 8 月 25 日（芬兰赫尔辛基）',
          figure: '林纳斯·托瓦兹（Linux 内核创始人）与 GNU 自由软件社区',
          event: '21 岁的大学生林纳斯在新闻组公开自研内核源码，并采用 GPL 开源协议邀请全球黑客协作。',
          significance: '证明了去中心化的全球开源协作能够打造出世界最稳定、最庞大的数字基础设施。'
        },
        description:
          '1991 年，21 岁的芬兰大学生林纳斯·托瓦兹在网络新闻组发帖称，自己正在写一个免费操作系统内核，“只是业余爱好，不会像 GNU 那么庞大专业”。他把源代码公开在网上，结合理查德·斯托曼发起的 GNU 自由软件协议，吸引了全球数万名陌生开发者共同修补与进化。三十多年后，这份“业余爱好”驱动着全球绝大多数云服务器、超级计算机、车载系统与数十亿台安卓手机。',
        pioneerId: 'linus',
        compare: {
          then: { title: '0.01 版仅一万行 C 代码内核', badge: '1 位大学生发起', desc: '最初只能运行在 386 个人电脑上，通过大学 FTP 服务器供几十位极客下载测试。', meter: 18 },
          now: { title: '超三千万行代码的全球协作奇迹', badge: '100% 全球前 500 超算', desc: '每年有来自上百家科技企业与独立社区的数千名开发者提交数万次改动，成为数字文明的公共基石。', meter: 96 }
        }
      },
      {
        id: 'ex-12',
        code: 'EX-12',
        year: '2007',
        title: '智能手机与移动计算革命',
        figure: '多点触控与移动应用生态先驱',
        milestone: '键盘消失、屏幕成为一切，互联网从书桌走进全天候口袋生活',
        facts: {
          time: '2007 年（初代 iPhone 与随后 Android 生态崛起）',
          figure: '乔布斯、安迪·鲁宾及全球移动通信与触控芯片工程师',
          event: '将电容多点触控屏、桌面级移动浏览器与无线蜂窝网络融合进一块玻璃机身。',
          significance: '让几十亿从未买过台式机的人直接接入互联网，彻底重塑了社交、支付、出行与媒介文化。'
        },
        description:
          '2007 年，初代 iPhone 的发布彻底改写了“个人计算设备”的形态——取消固定物理键盘，用一整块支持多点触控的玻璃屏幕承载随应用而变的交互界面；紧随其后的 Android 开源阵营将智能手机迅速普及至全球。随着 4G/5G 网络与应用商店生态成熟，计算设备不再是下班后才打开的桌面机器，而是长在人类掌心、24 小时在线的感官延伸。',
        pioneerId: null,
        compare: {
          then: { title: '3.5 英寸屏幕与 2G 慢速蜂窝网', badge: '128 MB 内存 · 无应用商店', desc: '初代机仅预装十几个内置工具，甚至还不支持复制粘贴，但手指一划的惯性滚动瞬间惊艳了世界。', meter: 28 },
          now: { title: '口袋里的全能摄影棚与 AI 终端', badge: '全球超 68 亿部在用', desc: '你现在用手机横竖屏都能无障碍打开这座展馆，本身就是移动计算与响应式 Web 共同演进的成果。', meter: 95 }
        }
      }
    ]
  },
  {
    id: 'gate-4',
    gateCode: 'GATE 04',
    period: '2012–2026',
    title: '智能与算力纪元',
    accent: 'red',
    summary: '当并行算力唤醒沉睡数十年的神经网络，计算机开始从“严格执行人类指令”跨向“理解语言、生成创造与协同思考”。',
    exhibits: [
      {
        id: 'ex-13',
        code: 'EX-13',
        year: '2012',
        title: 'GPU 与深度神经网络爆发',
        figure: '杰弗里·辛顿 / 亚历克斯·克里热夫斯基 / 伊利亚·苏茨克维',
        milestone: '原本用来打游戏的显卡，意外点燃了现代深度学习的算力引擎',
        facts: {
          time: '2012 年 9 月（ImageNet 图像识别大赛）',
          figure: '多伦多大学杰弗里·辛顿团队（AlexNet）与李飞飞（ImageNet 数据集）',
          event: '利用两张消费级 GPU 训练深度卷积网络 AlexNet，以断层优势刷新视觉识别纪录。',
          significance: '开启了“大数据 + 大算力 + 深度神经网络”三位一体的现代人工智能浪潮。'
        },
        description:
          '在经历数十年“AI 寒冬”后，2012 年多伦多大学的辛顿团队用两张普通的 NVIDIA 游戏显卡，在李飞飞团队构建的 ImageNet 百万级数据集上训练出 AlexNet 深度神经网络，将图像识别错误率大幅压低超 10 个百分点。人们惊讶地发现，擅长并行矩阵运算的 GPU 竟是训练人工神经元的绝佳温床。自此，计算机视觉、语音识别与自动驾驶全面迎来爆发期。',
        pioneerId: null,
        compare: {
          then: { title: '卧室里的两张 GTX 580 游戏显卡', badge: '6,000 万参数', desc: '单台主机连续训练五六天，在当时已经是一次极具想象力的并行算力工程实验。', meter: 24 },
          now: { title: '数万张专用 AI 加速卡组成的智算集群', badge: '万亿级参数规模', desc: '液冷数据中心通过高速光互联将成千上万颗加速芯片拧成一台超级大脑，算力增长超过百万倍。', meter: 99 }
        }
      },
      {
        id: 'ex-14',
        code: 'EX-14',
        year: '2016',
        title: 'AlphaGo 与深度强化学习',
        figure: '戴密斯·哈萨比斯 / 大卫·席尔瓦（DeepMind）',
        milestone: '第 37 手“神之一手”让全人类重新审视机器直觉与创造力',
        facts: {
          time: '2016 年 3 月（韩国首尔人机围棋五番棋）',
          figure: 'DeepMind 团队与世界围棋冠军李世石',
          event: 'AlphaGo 以 4:1 击败顶级人类棋手，其第二局第 37 手跳出传统棋理却惊艳棋坛。',
          significance: '证明机器不仅能靠穷举取胜，更能通过自我对弈与强化学习习得超越人类经验的策略。'
        },
        description:
          '围棋的落子变化数超过宇宙中的原子总数，曾被视为人类直觉最后的堡垒。2016 年 3 月，DeepMind 开发的 AlphaGo 融合深度神经网络与蒙特卡洛树搜索，在首尔以 4:1 击败世界冠军李世石。第二局第 37 手那记连职业九段都直呼“不可思议”的肩冲，第一次向公众展现了机器通过数千万盘自我博弈涌现出的非人类视角，也让全球真正意识到 AI 时代已经到来。',
        pioneerId: null,
        compare: {
          then: { title: '吸收人类棋谱 + 强化学习的 AlphaGo', badge: '1,920 CPU + 280 GPU', desc: '需要庞大的分布式集群支撑每一步搜索计算，专注攻克围棋这一单一完美信息博弈领域。', meter: 45 },
          now: { title: '走向科学发现的 AlphaFold 与通用推理', badge: '预测超 2 亿种蛋白质结构', desc: '同样源自强化学习与神经网络的技术已走出棋盘，助力生物医药、材料设计与数学定理探索。', meter: 94 }
        }
      },
      {
        id: 'ex-15',
        code: 'EX-15',
        year: '2017',
        title: 'Transformer 架构论文',
        figure: '阿希什·瓦斯瓦尼等 8 位 Google Brain 作者',
        milestone: '一篇《Attention Is All You Need》统一了现代多模态 AI 的底层语言',
        facts: {
          time: '2017 年 6 月（NeurIPS 论文发表）',
          figure: 'Google Brain 与 Google Research 八位研究者',
          event: '摒弃传统串行循环结构，提出完全基于“自注意力机制”的 Transformer 神经网络架构。',
          significance: '实现了海量文本的极速并行训练，成为后来几乎所有大语言模型与生成式 AI 的共同心脏。'
        },
        description:
          '2017 年，八位研究者发表了标题极其简洁却影响深远的论文《Attention Is All You Need》（注意力就是你所需要的一切）。他们设计的 Transformer 架构抛弃了过去逐字缓慢记忆的循环网络，让句子里的每个词都能并行“看见”并计算与其他所有词的关联权重。这种优雅而高度可并行化的结构，让模型参数得以按规模定律（Scaling Law）一路膨胀，直接引爆了大语言模型革命。',
        pioneerId: null,
        compare: {
          then: { title: '为机器翻译而生的初代 Transformer', badge: '6,500 万参数 · 512 词窗口', desc: '最初只用于提升英德、英法翻译质量，8 张 P100 显卡训练 3.5 天即可完成。', meter: 30 },
          now: { title: '百万级上下文的多模态基础模型', badge: '文本/代码/图像/音视频统一', desc: '如今同一个注意力机制骨架可以一口气读完一整座代码仓库、理解数小时视频并生成连贯创作。', meter: 98 }
        }
      },
      {
        id: 'ex-16',
        code: 'EX-16',
        year: '2022–2026',
        title: '大语言模型与人机协作时代',
        figure: '全球生成式 AI 研究者与开源社区',
        milestone: '自然语言成为新的编程语言，每个人都能与智能体共同创造',
        facts: {
          time: '2022 年底至 2026 年（生成式 AI 全面普及期）',
          figure: 'OpenAI、Google DeepMind、Anthropic 及全球开源模型社区',
          event: '对话式大语言模型与具备工具调用能力的智能体（Agent）进入大众工作、学习与研发日常。',
          significance: '彻底改写人机交互边界，从“人学机器的语法”转向“机器理解人的意图并协同执行”。'
        },
        description:
          '自 2022 年底对话式大语言模型破圈以来，人工智能在短短数年间完成了从“能写诗聊天”到“深度推理、看图听声、自主编写与调试完整工程”的跃迁。到了 2026 年，AI 智能体已能像合作搭档一样参与软件开发、科学研究与艺术表达。回望 1843 年阿达·洛芙莱斯关于“通用符号机器”的预言，人类终于站在了一个全新的路口：机器负责高速演算，而提出好问题、守护审美与价值判断，依然属于人类自己。',
        pioneerId: 'turing',
        compare: {
          then: { title: '规则死板的早期聊天程序 ELIZA（1966）', badge: '关键词模板匹配', desc: '仅靠几百行脚本把用户的话换个句式反问回去，完全不理解语义，很快就会露馅。', meter: 14 },
          now: { title: '多模态深度推理与自主协作智能体', badge: '自然语言即编程接口', desc: '你只需说出“我想要 OK Computer 的车流感觉加一点波普风”，人机协同就能在几分钟内把灵感变成可访问的活网页。', meter: 100 }
        }
      }
    ]
  }
];

export function getGalleries(lang = 'en') {
  return lang === 'zh' ? GALLERIES_ZH : GALLERIES_EN;
}

export function getAllExhibits(lang = 'en') {
  return getGalleries(lang).flatMap((gallery) =>
    gallery.exhibits.map((exhibit) => ({
      ...exhibit,
      gateId: gallery.id,
      gateCode: gallery.gateCode,
      gateTitle: gallery.title
    }))
  );
}
