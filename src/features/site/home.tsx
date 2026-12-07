import {
  AnthropicClaudeIcon,
  DeepSeekIcon,
  GoogleGeminiIcon,
  MiniMaxIcon,
  MistralIcon,
  MoonshotKimiIcon,
  OllamaIcon,
  OpenAIIcon,
  OpenRouterIcon,
  SiliconCloudIcon,
  ZaiGlmIcon,
} from '@/components/common/icons';
import { getLocalePath } from '@/lib/i18n';
import { absoluteUrl } from '@/lib/metadata';
import {
  breadcrumbSchema,
  JsonLdScript,
  softwareApplicationSchema,
  webPageSchema,
} from '@/lib/json-ld';
import { MeadowHero, type MeadowHeroContent } from './meadow-hero';
import {
  BridgeShowcaseSection,
  CapabilitiesSection,
  EvySection,
  ModEcosystemSection,
  PhilosophyBand,
  ScenariosSection,
  SkyArchitectureBand,
  SupportAndClosingSection,
  type CreatorSpotlightContent,
  type ModPathItem,
  type ProviderItem,
  type ScenarioItem,
} from './home-sections';

interface HomeCopy {
  hero: MeadowHeroContent;
  bridge: {
    caption: string;
    imageAlt: string;
    badges: { href: string; src: string; darkSrc?: string; alt: string }[];
  };
  philosophy: {
    statement: string;
    pillars: {
      icon: 'tray' | 'shortcut' | 'selection' | 'page';
      title: string;
      note: string;
    }[];
  };
  capabilities: {
    title: string;
    intro: string;
    selectionAlt: string;
    highlights: { title: string; desc: string }[];
    executionHeading: string;
    executionSubheading: string;
    executionItems: {
      icon: 'globe' | 'terminal' | 'file' | 'layers';
      title: string;
      desc: string;
    }[];
  };
  scenarios: {
    title: string;
    subtitle: string;
    items: ScenarioItem[];
  };
  providersHarness: {
    providersTitle: string;
    providersDesc: string;
    configureLabel: string;
    cloudTagline: string;
    harnessTitle: string;
    harnessDesc: string;
    harnessItems: { title: string; desc: string }[];
  };
  mods: {
    title: string;
    intro: string;
    licenseNote: string;
    paths: ModPathItem[];
    creatorSpotlight: CreatorSpotlightContent;
    links: { label: string; href: string }[];
  };
  evy: {
    title: string;
    story: string;
    trademarkLabel: string;
    bannerAlt: string;
    sheetAlt: string;
    openSheetLabel: string;
    sheetTitle: string;
    closeLabel: string;
  };
  support: {
    supportTitle: string;
    supportDesc: string;
    starLabel: string;
    githubSponsorsLabel: string;
    afdianLabel: string;
    sponsorsTitle: string;
    sponsorsDesc: string;
  };
  closing: {
    title: string;
    description: string;
    platformsNote: string;
    downloadLabel: string;
    docsLabel: string;
  };
}

const contentMap: Record<'en' | 'zh', HomeCopy> = {
  en: {
    hero: {
      titleLine1: 'Understands what’s on your screen.',
      titleLine2: 'Carries the work through.',
      subtitle:
        'A desktop AI agent you can summon anywhere. \nstart straight from your active window, selected text, or files.',
      downloadLabel: 'Download Everywhere',
      quickStartLabel: 'Quick Start',
      watchDemoLabel: 'Watch Demo',
      platformNote: 'Available for Windows, macOS, and Linux',
      demoUrl: 'https://youtu.be/BGujYa5hbXo',
      imageAlt:
        'Evy standing on a sunlit green meadow beneath clear blue sky and sunlit cumulus clouds',
    },
    bridge: {
      caption:
        'Sits quietly in your system tray until needed, \npress a shortcut inside any app and hand off what is in front of you.',
      imageAlt:
        'Summoning Everywhere alongside an exhibition webpage with the current page attached to ask about closing hours and reservations',
      badges: [
        {
          href: 'https://trendshift.io/repositories/15106',
          src: '/api/badges/trendshift',
          darkSrc: '/api/badges/trendshift',
          alt: 'Sylinko/Everywhere | Trendshift',
        },
        {
          href: 'https://www.producthunt.com/products/everywhere?embed=true&utm_source=badge-featured&utm_medium=badge&utm_source=badge-everywhere',
          src: '/api/badges/producthuntLight',
          darkSrc: '/api/badges/producthuntDark',
          alt: 'Product Hunt',
        },
        {
          href: 'https://hellogithub.com/repository/Sylinko/Everywhere',
          src: '/api/badges/hellogithubLight',
          darkSrc: '/api/badges/hellogithubDark',
          alt: 'Featured | HelloGitHub',
        },
      ],
    },
    philosophy: {
      statement:
        'It never locks you into another workspace, \nit meets you inside the app you are already using.',
      pillars: [
        {
          icon: 'tray',
          title: 'Quiet in the tray',
          note: 'Stays lightweight in the background without stealing focus.',
        },
        {
          icon: 'shortcut',
          title: 'One shortcut away',
          note: 'Appears in place over browsers, videos, or terminals.',
        },
        {
          icon: 'selection',
          title: 'Select and ask',
          note: 'Keep highlighted text attached for natural follow-up.',
        },
        {
          icon: 'page',
          title: 'Full-page context',
          note: 'Reads webpage content even beyond the visible viewport.',
        },
      ],
    },
    capabilities: {
      title: 'Summon in Place, Context Included',
      intro:
        'Skip screenshots, copy-pasting, and repetitive setup. \nPress your shortcut or select text to bring screen context straight into chat.',
      selectionAlt:
        'Selecting "blue hour" in a photography article, clicking Explain / Define, and following up on shooting well-exposed night photos on a phone',
      highlights: [
        {
          title: 'Screen & UI Awareness',
          desc: 'Combines structured UI trees with targeted screenshots to understand the active window, selected text, or attached files while keeping your flow intact.',
        },
        {
          title: 'Selection Toolbar & Strategy Engine',
          desc: 'Highlight text and click once to translate, explain, or rewrite. Your original selection stays in the thread so you can follow up or pull supporting sources.',
        },
      ],
      executionHeading: 'Lightweight Entry, Full Execution Depth',
      executionSubheading:
        'Behind a calm popup sits the tooling needed to inspect files, run commands, produce Office documents, and coordinate multi-step tasks.',
      executionItems: [
        {
          icon: 'globe',
          title: 'Web & Local Files',
          desc: 'Search the web and extract clean article text; locate local files quickly by name to read, search, edit, or build entire projects.',
        },
        {
          icon: 'terminal',
          title: 'Terminal & System Integration',
          desc: 'Run shell commands and scripts, inspect UI controls when desktop actions help, and natively read or write Reminders and Calendar on macOS.',
        },
        {
          icon: 'file',
          title: 'Native Office Documents',
          desc: 'Built-in OfficeCLI creates, inspects, and edits formatted Word (.docx), Excel (.xlsx), and PowerPoint (.pptx) files without Microsoft Office installed.',
        },
        {
          icon: 'layers',
          title: 'Long Tasks & Subagents',
          desc: 'Break work into todo lists, delegate subtasks to parallel subagents and background jobs, ask clarifying questions, and compact long conversations automatically.',
        },
      ],
    },
    scenarios: {
      title: 'Real Desktop Work, Not Isolated Prompts',
      subtitle:
        'Hand open webpages, unfamiliar terms, or failing terminal windows directly to Everywhere.',
      items: [
        {
          title: 'Turn an Open Webpage into Slides and a Briefing Memo',
          quote:
            'Compare rain gardens and permeable pavement and build a presentation deck, plus a Word memo covering suitable sites and maintenance notes.',
          desc: 'Summon Everywhere in your browser with the current page attached. Parallel subagents research both options, then built-in OfficeCLI writes formatted .pptx slides and a .docx memo straight to your desktop.',
          baseName: 'office',
          imageAlt:
            'Everywhere researching rain gardens and permeable pavement in parallel, with generated presentation slides and a research memo beside it',
        },
        {
          title: 'Turn an Unfamiliar Term into a Weekend Itinerary',
          quote:
            'I want a two-day trip to South Cape this weekend — check a few travelogues and save a route checklist to my desktop.',
          desc: 'Highlight "island hopping" in a travel post and click Explain / Define. Stay in the same conversation, say how many days you have, and let Everywhere compare guides and save a Markdown checklist.',
          baseName: 'research',
          imageAlt:
            'Selecting "island hopping" in a travel article, asking Everywhere to plan a weekend route, and saving a Markdown checklist to the desktop',
        },
        {
          title: 'Troubleshoot On the Spot, Confirm Before Execution',
          quote:
            'Why won’t the dev server start? Leave other running services untouched, and show me the command before running anything.',
          desc: 'Hand the failing terminal window to Everywhere. It sees port 5173 is bound and suggests previewing on 5174 cleanly. In Ask for approval mode, you review the exact command before clicking Allow or Deny.',
          baseName: 'approval',
          imageAlt:
            'Terminal showing port 5173 in use while Everywhere previews a PowerShell command for port 5174 and waits for approval',
        },
      ],
    },
    providersHarness: {
      providersTitle: 'Leading Models, Ready Out of the Box',
      providersDesc:
        'Start with Everywhere Cloud, or connect OpenAI, Anthropic (Claude), Google (Gemini), Mistral, DeepSeek, Moonshot AI (Kimi), MiniMax, Z.ai / Zhipu (GLM), OpenRouter, SiliconFlow, any OpenAI-compatible endpoint, or local Ollama.',
      configureLabel: 'Configure providers',
      cloudTagline: 'Zero setup',
      harnessTitle: 'Desktop-Grade Agent Harness on Microsoft.Extensions.AI',
      harnessDesc:
        'Instead of wrapping an opaque black-box framework, Everywhere runs a custom harness built for multi-model fluidity, cache stability, \nand predictable desktop boundaries.',
      harnessItems: [
        {
          title: 'Native Multi-Protocol Adapters & Mid-Chat Switching',
          desc: 'Stateless adapters for OpenAI Responses, Anthropic, Gemini (including Interactions), Mistral, and Ollama persist encrypted thinking signatures and tool records per turn — switch providers mid-conversation cleanly.',
        },
        {
          title: 'Prefix Locking & Long-Horizon Orchestration',
          desc: 'Locks system prompt and tool declaration prefixes per epoch for steady KV cache hits while appending dynamic state at the tail, paired with automatic compaction, todo lists, subagents, and background jobs.',
        },
        {
          title: 'Decoupled Tool Approval & Open Protocols',
          desc: 'Separates schema declarations from host delegates, confirming before writes or shell commands by default (or via an AI reviewer or Full Access); natively discovers SKILL.md skills and Stdio / HTTP / SSE MCP servers.',
        },
      ],
    },
    mods: {
      title: 'Open Multi-Source Mod Ecosystem',
      intro:
        'Much like modding Minecraft (Fabric) or PC games, snap search engines, chat tools, themes, or automations into Everywhere — install, toggle on, and disable without restarting the app.',
      licenseNote:
        'Everywhere.Modding.Sdk is Apache-2.0 licensed, and the Mod Interface Additional Permission (EXCEPTIONS) lets authors publish compliant mods under MIT, Apache-2.0, or closed-source commercial licenses.',
      paths: [
        {
          title: 'Official Community Feed (everywhere-mods)',
          desc: 'Open a source or starter-prompt PR; CI builds, signs, and publishes releases automatically on GitHub and CNB.',
        },
        {
          title: 'Built-in Mod Store Index (everywhere-mod-registry)',
          desc: 'Keep releases on your own repository and submit a lightweight mod.json manifest PR to appear in the store.',
        },
        {
          title: 'Self-Hosted HTTPS Feeds',
          desc: 'Host a signed index.json anywhere for private, team, or experimental mods — subscribe directly with zero review.',
        },
      ],
      creatorSpotlight: {
        headline: 'Build new Everywhere mods — right inside Everywhere.',
        desc: 'Missing a workflow or tool? Turn on the bundled everywhere.creator mod and ask for it in plain language. AI scaffolds the project, compiles it, and hot-loads it into your running client.',
        modBadge: 'everywhere.creator',
        prompt:
          'Build me a mod that searches MDN and GitHub Discussions whenever I highlight a dev term.',
        steps: [
          'Scaffolded mod project & mod.json manifest',
          'Compiled and packaged .ewmod bundle',
          'Hot-loaded into Everywhere — ready to use without restarting',
        ],
      },
      links: [
        {
          label: 'everywhere-mods catalog',
          href: 'https://github.com/Sylinko/everywhere-mods',
        },
        {
          label: 'everywhere-mod-registry',
          href: 'https://github.com/Sylinko/everywhere-mod-registry',
        },
        {
          label: 'Modding SDK Spec',
          href: 'https://github.com/Sylinko/Everywhere/blob/main/docs/Modding.md',
        },
      ],
    },
    evy: {
      title: 'Meet Evy (エブリ)',
      story:
        'Evy is Everywhere’s curious, dependable AI navigator and mascot, recognizable by her glowing gradient Everywhere hairclip. Non-commercial fan art, avatars, wallpapers, and videos crediting Evy (Everywhere) are warmly welcome.',
      trademarkLabel: 'Brand & mascot guidelines',
      bannerAlt: 'Evy — Everywhere Mascot Banner',
      sheetAlt: 'Evy Official Character Design Sheet',
      openSheetLabel: 'View official character sheet',
      sheetTitle: 'Evy — Official Character Design Sheet',
      closeLabel: 'Close character sheet',
    },
    support: {
      supportTitle: 'Support Everywhere',
      supportDesc:
        'If Everywhere helps in your daily work, a GitHub Star helps more people find it. You can also back ongoing engineering and infrastructure through GitHub Sponsors or Afdian.',
      starLabel: 'Star on GitHub',
      githubSponsorsLabel: 'GitHub Sponsors',
      afdianLabel: 'Afdian',
      sponsorsTitle: 'Sponsors & Acknowledgements',
      sponsorsDesc:
        'Grateful to 302.AI and Certum China for supporting AI model access and Windows code-signing infrastructure.',
    },
    closing: {
      title: 'Ready When You Summon It',
      description:
        'Lightweight, context-aware intelligence woven right into the desktop you already use.',
      platformsNote:
        'Windows 10+, macOS Sonoma 14+ (Apple Silicon & Intel), Linux (Hyprland), with 12 built-in interface languages',
      downloadLabel: 'Download Everywhere',
      docsLabel: 'Read Documentation',
    },
  },
  zh: {
    hero: {
      titleLine1: '既懂你眼前的内容',
      titleLine2: '也能自主完成任务',
      subtitle:
        '一个可以随处唤起的桌面 AI Agent。围绕当前屏幕、选中文本与本地文件直接开聊。',
      downloadLabel: '下载 Everywhere',
      quickStartLabel: '快速开始',
      watchDemoLabel: '观看演示',
      platformNote: '支持 Windows、macOS 与 Linux',
      demoUrl: 'https://www.bilibili.com/video/BV1mcxvzfESz',
      imageAlt:
        '阳光照在青翠山坡草地上，Evy 站在草丛间回眸微笑，头上是一整片晴朗的蓝天白云',
    },
    bridge: {
      caption:
        '平时安静待在系统托盘，在任何软件里需要时一键唤出，把眼前的事情直接交给它',
      imageAlt:
        '在「光的形状」展览网页旁唤出 Everywhere，附上当前页面，询问闭馆时间和预约要求',
      badges: [
        {
          href: 'https://trendshift.io/repositories/15106',
          src: '/api/badges/trendshift',
          darkSrc: '/api/badges/trendshift',
          alt: 'Sylinko/Everywhere | Trendshift',
        },
        {
          href: 'https://www.producthunt.com/products/everywhere?embed=true&utm_source=badge-featured&utm_medium=badge&utm_source=badge-everywhere',
          src: '/api/badges/producthuntLight',
          darkSrc: '/api/badges/producthuntDark',
          alt: 'Product Hunt',
        },
        {
          href: 'https://hellogithub.com/repository/Sylinko/Everywhere',
          src: '/api/badges/hellogithubLight',
          darkSrc: '/api/badges/hellogithubDark',
          alt: 'Featured | HelloGitHub',
        },
      ],
    },
    philosophy: {
      statement: '它不把你锁进单独的工作台，\n而是在你正在用的软件里随时出现。',
      pillars: [
        {
          icon: 'tray',
          title: '托盘安静常驻',
          note: '后台占用克制，\n不抢焦点也不打断操作。',
        },
        {
          icon: 'shortcut',
          title: '按键就地呼出',
          note: '看网页、刷视频或写代码时原地弹出气泡。',
        },
        {
          icon: 'selection',
          title: '划词直接续聊',
          note: '选中原文自动进入上下文，\n方便继续追问。',
        },
        {
          icon: 'page',
          title: '屏幕之外也能读',
          note: '对于网页等长页面，\n超出视口的内容同样可见。',
        },
      ],
    },
    capabilities: {
      title: '随手唤出，自带眼前上下文',
      intro:
        '省去截屏、复制和反复交代背景的步骤。\n按下快捷键或划选文字就能在当前窗口里直接开聊，\n让 AI 围绕你眼前正在发生的事给出回应。',
      selectionAlt:
        '在摄影文章中选中「蓝调时刻」，点击「解释/定义」，再追问如何用手机拍出不过曝的夜景',
      highlights: [
        {
          title: '屏幕与控件感知',
          desc: '结合结构化界面树与局部截图直接读懂当前窗口、选中文本或拖入的文件，稳稳接住你当前的心流状态。',
        },
        {
          title: '划词工具栏与策略引擎',
          desc: '选中文字点一下就能翻译、解释或改写。对话里保留了原文，\n方便继续追问细节，或让 Agent 进一步查资料并整理结果。',
        },
      ],
      executionHeading: '轻巧入口背后，是完整的执行力',
      executionSubheading:
        '克制的弹窗后面，接入了本地文件、终端、Office 文档和长程任务能力。',
      executionItems: [
        {
          icon: 'globe',
          title: '网页与本地文件',
          desc: '联网搜索并提取网页正文；按文件名快速定位本地文件，直接读取或修改内容，哪怕直接写一整个项目也不在话下。',
        },
        {
          icon: 'terminal',
          title: '终端与系统能力',
          desc: '运行命令行与脚本，读取桌面窗口和界面控件并执行点击、输入与快捷键操作；macOS 下原生支持读写系统提醒事项与日历。',
        },
        {
          icon: 'file',
          title: 'Office 文档原生读写',
          desc: '内置 OfficeCLI，不装 Microsoft Office 也能直接创建、读取和修改格式完整的 Word、Excel 与 PowerPoint 文件。',
        },
        {
          icon: 'layers',
          title: '长任务与子代理',
          desc: '支持拆解待办清单、委派子代理和后台任务；遇到信息不足会主动向你确认，对话过长时自动压缩上下文。',
        },
      ],
    },
    scenarios: {
      title: '把桌面眼前的事情直接交给它',
      subtitle:
        '正在看的参考网页、陌生词条或报错终端，不必切换软件，原地推进到成品交付。',
      items: [
        {
          title: '把正在看的网页做成演示稿和备忘录',
          quote:
            '对比一下雨水花园和透水铺装，做成汇报用的 PPT。再把适用场地和维护要点写进 Word 备忘录。',
          desc: '在浏览器里唤出 Everywhere 并附上当前网页。它把两种方案交给不同子代理分头调研，再调用内置 OfficeCLI 写出排版清晰的 .pptx 演示稿与 .docx 备忘录并保存到桌面。',
          baseName: 'office',
          imageAlt:
            'Everywhere 分头调研雨水花园和透水铺装，右侧展示生成的「海绵街区」演示稿和调研备忘录',
        },
        {
          title: '将一个生词转为一份周末攻略',
          quote:
            '周末想去南岬玩两天，帮我查几篇游记，\n把行程整理成清单存到桌面。',
          desc: '读游记时选中「跳岛游」，点一下「解释/定义」。心动了想出发？就在同一段对话里告诉 Everywhere 你有几天假，它会对照游记整理好路线与返程安排，存成 Markdown 清单。',
          baseName: 'research',
          imageAlt:
            '在游记中选中「跳岛游」，接着请 Everywhere 规划周末路线，并将「南岬跳岛清单.md」保存到桌面',
        },
        {
          title: '就地排查报错，执行前先确认',
          quote:
            '项目怎么跑不起来了？\n别关掉其他服务，动手前先让我看看要执行的命令。',
          desc: '把报错的终端窗口交给 Everywhere。它看出端口 5173 已被占用，建议改用 5174 启动预览并保留原有服务；在「请求批准」模式下，你先核对好完整 PowerShell 命令再点击允许。',
          baseName: 'approval',
          imageAlt:
            '终端提示端口 5173 已被占用，Everywhere 在改用 5174 启动预览前展示 PowerShell 命令并请求批准',
        },
      ],
    },
    providersHarness: {
      providersTitle: '主流模型即插即用',
      providersDesc:
        '开箱即用 Everywhere Cloud，或自由接入 OpenAI、Anthropic (Claude)、Google (Gemini)、Mistral、DeepSeek、Moonshot AI (Kimi)、MiniMax、Z.ai / 智谱 (GLM)、OpenRouter、SiliconFlow（硅基流动）、任意 OpenAI 兼容接口或本地 Ollama。',
      configureLabel: '配置模型提供商',
      cloudTagline: '开箱即用',
      harnessTitle: '基于 Microsoft.Extensions.AI 打造的桌面级 Agent Harness',
      harnessDesc:
        '没有把代理循环黑盒外包给重型框架，\n而是专为多模型热切、缓存命中与清晰安全边界打造了透明可控的自研架构。',
      harnessItems: [
        {
          title: '多协议原生直连与中途换模',
          desc: '针对 OpenAI Responses、Anthropic、Gemini（含 Interactions）、Mistral 与 Ollama 编写原生无状态适配器，持久化加密思考签名与工具调用记录；长对话中途切换不同厂商模型，历史上下文自动降级兼容。',
        },
        {
          title: '前缀锁定与长程任务编排',
          desc: '在单轮对话周期内锁定系统提示词与工具声明前缀以稳定命中 KV Cache，动态信息仅在尾部增量注入；配合自动上下文压缩、待办清单、子代理与后台长任务，长链路执行更稳也更省 Token。',
        },
        {
          title: '工具审批边界与开放协议',
          desc: '在发送阶段解耦工具声明与本地执行委托，默认在写文件或运行终端前弹窗确认（也支持交由「帮我批准」AI 助手把关或完全访问）；原生发现多目录 SKILL.md 与 Stdio / HTTP / SSE MCP 服务。',
        },
      ],
    },
    mods: {
      title: '多源开放模组生态',
      intro:
        '就像在 Minecraft Fabric 或各类游戏里打 Mod 一样，按需为 Everywhere 加装搜索引擎、聊天工具、主题或自动化能力——即装即用、随时开关，无需重启客户端。',
      licenseNote:
        '配套 Everywhere.Modding.Sdk 采用 Apache-2.0 许可，并通过《模组接口附加许可》（EXCEPTIONS）豁免开源传染限制，允许社区作者自由选用 MIT、Apache-2.0 甚至闭源商业协议发布作品。',
      paths: [
        {
          title: '官方社区源（everywhere-mods）',
          desc: '贡献模组源码或 AI 启动提示词，由 CI 自动完成构建、签名并发布到 GitHub 与 CNB。',
        },
        {
          title: '内置模组商店索引（everywhere-mod-registry）',
          desc: '在个人仓库保留完整发版节奏，提交轻量的 mod.json 清单即可进入商店目录。',
        },
        {
          title: '自托管私有订阅源',
          desc: '在任意 HTTPS 地址托管签名的 index.json，团队内部或实验性模组输入地址即可直接订阅，无需审核。',
        },
      ],
      creatorSpotlight: {
        headline: '在 Everywhere 里，直接为它制作新模组',
        desc: '想要顺手的小工具，不必切出去搭环境——开启内置的 everywhere.creator 模组，在对话框里说出想法，AI 会当场生成源码、编译打包并热加载到当前客户端。',
        modBadge: 'everywhere.creator',
        prompt:
          '帮我做一个模组：划选技术名词时，顺手查一下 MDN 和 GitHub 讨论。',
        steps: [
          '生成模组工程与 mod.json 清单',
          '完成编译并打包为 .ewmod 安装包',
          '已热加载到当前客户端，无需重启立即可用',
        ],
      },
      links: [
        {
          label: 'everywhere-mods 社区目录',
          href: 'https://github.com/Sylinko/everywhere-mods/blob/main/README.zh-Hans.md',
        },
        {
          label: 'everywhere-mod-registry',
          href: 'https://github.com/Sylinko/everywhere-mod-registry',
        },
        {
          label: 'Modding SDK 开发规范',
          href: 'https://github.com/Sylinko/Everywhere/blob/main/docs/Modding.md',
        },
      ],
    },
    evy: {
      title: '认识 Evy（エブリ）',
      story:
        'Evy（エブリ）是 Everywhere 的 AI 领航员与看板娘伙伴！她好奇心旺盛、温柔可靠，头上别着一枚会发光的渐变 Everywhere 发卡。只要按商标与看板娘指南注明出处，非常欢迎大家围绕 Evy 创作同人图、头像、壁纸或视频在社区分享。',
      trademarkLabel: '商标与看板娘使用指南',
      bannerAlt: 'Evy — Everywhere 看板娘横幅',
      sheetAlt: 'Evy 官方角色设定图',
      openSheetLabel: '查看 Evy 官方人设图',
      sheetTitle: 'Evy 官方角色设定图',
      closeLabel: '关闭人设图弹窗',
    },
    support: {
      supportTitle: '支持 Everywhere',
      supportDesc:
        '如果 Everywhere 在日常使用里帮到了你，欢迎在 GitHub 上点亮一颗 Star，让更多人发现它；也可以通过 GitHub Sponsors 或爱发电支持项目的持续打磨与基础服务维护。',
      starLabel: 'GitHub 点亮 Star',
      githubSponsorsLabel: 'GitHub Sponsors',
      afdianLabel: '爱发电赞助',
      sponsorsTitle: '赞助与鸣谢',
      sponsorsDesc:
        '特别感谢 302.AI 与 Certum 中国对大模型接口与 Windows 代码签名基础设施的慷慨支持。',
    },
    closing: {
      title: '让智能轻轻融进日常桌面',
      description:
        '不需要复杂的仪式感，也不打断你正在专注的事情，需要时随叫随到。',
      platformsNote:
        '支持 Windows 10+、macOS Sonoma 14+（Apple Silicon & Intel）、Linux（Hyprland），内置 12 种界面语言',
      downloadLabel: '下载 Everywhere',
      docsLabel: '查阅官方文档',
    },
  },
};

const modelProviders: ProviderItem[] = [
  { icon: OpenAIIcon, link: 'https://openai.com/', title: 'OpenAI' },
  {
    icon: AnthropicClaudeIcon,
    link: 'https://claude.ai/',
    title: 'Anthropic (Claude)',
  },
  {
    icon: GoogleGeminiIcon,
    link: 'https://gemini.google.com/',
    title: 'Google (Gemini)',
  },
  { icon: MistralIcon, link: 'https://mistral.ai/', title: 'Mistral' },
  { icon: DeepSeekIcon, link: 'https://www.deepseek.com/', title: 'DeepSeek' },
  {
    icon: MoonshotKimiIcon,
    link: 'https://www.kimi.com/',
    title: 'Moonshot AI (Kimi)',
  },
  { icon: MiniMaxIcon, link: 'https://www.minimaxi.com/', title: 'MiniMax' },
  { icon: ZaiGlmIcon, link: 'https://z.ai/', title: 'Z.ai (GLM)' },
  {
    icon: OpenRouterIcon,
    link: 'https://openrouter.ai/',
    title: 'OpenRouter',
  },
  {
    icon: SiliconCloudIcon,
    link: 'https://www.siliconflow.cn/',
    title: 'SiliconFlow',
  },
  { icon: OllamaIcon, link: 'https://ollama.com/', title: 'Ollama' },
];

const orgSponsors = [
  {
    title: '302.AI',
    iconPath: '/sponsors/302-ai',
    link: 'https://share.302.ai/5rzmPr',
    themeDifferentiated: true,
  },
  {
    title: 'Certum',
    iconPath: '/sponsors/certum-cn',
    link: 'https://www.certumcodesign.cn/',
  },
];

export function Home({ lang }: { lang: string }) {
  const content = lang === 'zh' ? contentMap.zh : contentMap.en;
  const pageUrl = absoluteUrl(getLocalePath(lang));

  return (
    <div className="relative -mt-14 overflow-x-clip bg-white text-[#111318] dark:bg-[#09090B] dark:text-[#F3F5F8]">
      <JsonLdScript data={softwareApplicationSchema(lang)} />
      <JsonLdScript
        data={webPageSchema({
          url: pageUrl,
          lang,
        })}
      />
      <JsonLdScript
        data={breadcrumbSchema([
          { name: lang === 'zh' ? '首页' : 'Home', url: pageUrl },
        ])}
      />

      {/* Surface 1: Open Sky Hero + Overlapping Showcase */}
      <div className="relative z-10 rounded-b-[32px] bg-white pb-24 sm:rounded-b-[48px] sm:pb-32 dark:bg-[#09090B]">
        <MeadowHero lang={lang} content={content.hero} />
        <BridgeShowcaseSection
          lang={lang}
          caption={content.bridge.caption}
          imageAlt={content.bridge.imageAlt}
          badges={content.bridge.badges}
        />
      </div>

      {/* Band 1: Soft Sunlit-Sky to Meadow Mist Philosophy Band */}
      <PhilosophyBand
        statement={content.philosophy.statement}
        pillars={content.philosophy.pillars}
      />

      {/* Surface 2: Capabilities + Hairline Execution Matrix + Option A Scenarios */}
      <div className="relative z-10 rounded-t-[32px] rounded-b-[32px] bg-white pb-28 sm:rounded-t-[48px] sm:rounded-b-[48px] sm:pb-36 dark:bg-[#09090B]">
        <CapabilitiesSection
          lang={lang}
          title={content.capabilities.title}
          intro={content.capabilities.intro}
          selectionAlt={content.capabilities.selectionAlt}
          highlights={content.capabilities.highlights}
          executionHeading={content.capabilities.executionHeading}
          executionSubheading={content.capabilities.executionSubheading}
          executionItems={content.capabilities.executionItems}
        />

        <ScenariosSection
          lang={lang}
          title={content.scenarios.title}
          subtitle={content.scenarios.subtitle}
          items={content.scenarios.items}
        />
      </div>

      {/* Band 2: Banner-Inspired Clear-Sky Models & Agent Harness Band */}
      <SkyArchitectureBand
        lang={lang}
        providersTitle={content.providersHarness.providersTitle}
        providersDesc={content.providersHarness.providersDesc}
        configureLabel={content.providersHarness.configureLabel}
        cloudTagline={content.providersHarness.cloudTagline}
        providers={modelProviders}
        harnessTitle={content.providersHarness.harnessTitle}
        harnessDesc={content.providersHarness.harnessDesc}
        harnessItems={content.providersHarness.harnessItems}
      />

      {/* Surface 3: Open Mod Ecosystem + Floating Evy + Support & Closing */}
      <div className="relative z-10 rounded-t-[32px] bg-white sm:rounded-t-[48px] dark:bg-[#09090B]">
        <ModEcosystemSection
          title={content.mods.title}
          intro={content.mods.intro}
          licenseNote={content.mods.licenseNote}
          paths={content.mods.paths}
          creatorSpotlight={content.mods.creatorSpotlight}
          links={content.mods.links}
        />

        <EvySection
          lang={lang}
          title={content.evy.title}
          story={content.evy.story}
          trademarkLabel={content.evy.trademarkLabel}
          bannerAlt={content.evy.bannerAlt}
          sheetAlt={content.evy.sheetAlt}
          openSheetLabel={content.evy.openSheetLabel}
          sheetTitle={content.evy.sheetTitle}
          closeLabel={content.evy.closeLabel}
        />

        <SupportAndClosingSection
          lang={lang}
          supportTitle={content.support.supportTitle}
          supportDesc={content.support.supportDesc}
          starLabel={content.support.starLabel}
          githubSponsorsLabel={content.support.githubSponsorsLabel}
          afdianLabel={content.support.afdianLabel}
          sponsorsTitle={content.support.sponsorsTitle}
          sponsorsDesc={content.support.sponsorsDesc}
          sponsors={orgSponsors}
          closingTitle={content.closing.title}
          closingDescription={content.closing.description}
          platformsNote={content.closing.platformsNote}
          downloadLabel={content.closing.downloadLabel}
          docsLabel={content.closing.docsLabel}
        />
      </div>
    </div>
  );
}
