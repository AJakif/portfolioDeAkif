/**
 * projects.js — every project shown on the Work page.
 *
 * TO ADD A PROJECT: copy one object below, give it a new unique `id`,
 * and fill in the fields. It appears in the list automatically.
 * The order here is the order on the page.
 *
 * Fields:
 *   id       (required) unique, lowercase, no spaces. Used in the URL: /work/<id>
 *   name     (required) project name
 *   kind     (required) one-line description shown above the name
 *   short    (required) small label on the project card
 *   preview  (required) short description for the Home and Work cards
 *   homeLabel (optional) label for the Home card when it differs from short
 *   summary  (required) what it does, your contribution, and the outcome or status
 *   meta     (required) three quick facts: [{ label, value }]
 *   problem  (required) a short paragraph: what problem does it solve?
 *   built    (required) bullet list of what was built
 *   stack    (required) technologies, shown as tags
 *   flow     (optional) numbered steps: { title, steps: [{ name, note }] }
 *   idea     (optional) one highlighted sentence, the key idea
 *   links    (optional) buttons to outside pages: [{ label, url }]
 *   image    (optional) real project screenshot: { file, alt, width, height, caption }
 *   contextTitle, builtTitle, stackTitle (optional) headings tailored to the project
 */
export const projects = [
  {
    id: 'hire-a-mind',
    name: 'Hire-a-Mind',
    kind: 'AI tools for hiring teams',
    short: 'Inument',
    homeLabel: 'Inument, now',
    preview: 'I built the voice interviewer and worked on the AI and cloud services behind the hiring platform.',
    summary:
      'Hire-a-Mind helps recruiters screen CVs, run interviews, and compare candidates. I built the voice interviewer from scratch, worked on how interviews are scored, and helped set up the AWS infrastructure.',
    meta: [
      { label: 'Where', value: 'Inument Solution Limited' },
      { label: 'My role', value: 'AI Engineer' },
      { label: 'Status', value: 'Live, launched 2026' },
    ],
    problem:
      'It’s hard to compare candidates when every interviewer takes different notes. Hire-a-Mind gives the team a shared set of criteria and keeps the interview answers behind each score so a recruiter can review them.',
    flow: {
      title: 'How a hiring round works',
      steps: [
        { name: 'Beacon', note: 'Drafts the job description and weighted criteria' },
        { name: 'Sift', note: 'Scores and ranks every CV, with the lines behind each score' },
        { name: 'Scout', note: 'Text or voice AI interviews, on the candidate’s schedule' },
        { name: 'Panel', note: 'Uses the same criteria to score interviews on Google Meet' },
        { name: 'Laura', note: 'Puts finalists side by side for the hiring team' },
      ],
    },
    built: [
      'Built the voice interviewer to ask follow-up questions based on each answer and save the full transcript',
      'Used four LangGraph agents to score separate criteria, including capability and communication',
      'Used a 1–5 scoring guide with weights that vary by role',
      'A dual-vector RAG pipeline on PGVector and ChromaDB, with hybrid caching of user data and system prompts to cut token cost',
      'Multilingual speech recognition with speaker diarization, so every answer is tied to who said it',
      'An MCP server so teams can ask about evaluation data in plain language from a connected AI tool',
      'Model routing per plan tier and organisation, backed by cost-per-token research across providers',
      'AWS infrastructure (EC2, S3, CloudFront) in Terraform, AI observability in Signoz, and TDD with pytest',
    ],
    idea: 'I worked on sending borderline scores and potential disqualifiers to a human reviewer.',
    stack: [
      'LangGraph',
      'LangChain',
      'FastAPI',
      'PostgreSQL',
      'PGVector',
      'ChromaDB',
      'Speech recognition',
      'Speaker diarization',
      'MCP',
      'AWS',
      'Terraform',
      'Signoz',
      'pytest',
    ],
    links: [
      { label: 'Visit Hire-a-Mind', url: 'https://www.hireamind.ai/' },
      { label: 'Hire-a-Mind on Product Hunt', url: 'https://www.producthunt.com/products/hire-a-mind' },
    ],
  },

  {
    id: 'elx',
    name: 'ELX Chatbot',
    kind: 'AI sales assistant for online stores',
    short: 'Echologyx',
    homeLabel: 'Echologyx, 2023 – 2025',
    preview: 'I led the AI work from demo to launch. We made the chatbot’s replies 10× faster.',
    summary:
      'I led the AI work on ELX Chatbot from demo to a live app for Shopify, WooCommerce, and BigCommerce. We made replies 10× faster by reusing answers to common questions and speeding up how the app looks up products.',
    meta: [
      { label: 'Where', value: 'Echologyx Ltd' },
      { label: 'My role', value: 'Software Engineer, led core AI service development' },
      { label: 'Status', value: 'Live on Shopify, WooCommerce and BigCommerce' },
    ],
    problem:
      'Shoppers ask things a search box can’t answer. What fits my budget? Where’s my order? ELX answers using the store’s catalogue and support information, and hands the full chat to a person when the shopper needs more help.',
    flow: {
      title: 'What happens when a shopper asks',
      steps: [
        { name: 'Check intent', note: 'Product, FAQ, order or human?' },
        { name: 'Cache', note: 'Answer repeat questions instantly' },
        { name: 'Retrieve', note: 'Vector search over the live catalogue' },
        { name: 'Answer', note: 'Recommend, explain or track the order' },
        { name: 'Hand off', note: 'A person joins with the full chat' },
      ],
    },
    built: [
      'Built the AI service and the catalogue search that supplies product information before the assistant replies',
      'Added a search box for a client’s store so shoppers could describe what they wanted in their own words',
      'Set up automatic switching between OpenAI and Gemini so the assistant could keep working during an outage',
      'Compared model costs and switched between models to lower running costs',
      'Automated how we collected, cleaned, and checked client data',
    ],
    idea: 'Answer from the store’s real catalogue, and know when to hand over to a human.',
    stack: ['LangChain', 'FastAPI', 'GPT', 'Gemini', 'Ollama', 'Redis', 'MongoDB', 'Sentence transformers', 'Playwright'],
    links: [
      { label: 'Visit ELX Chatbot', url: 'https://www.elxchatbot.ai/' },
      { label: 'Shopify App Store listing', url: 'https://apps.shopify.com/elx-chatbot' },
    ],
  },

  // Sireio: commented out for now, will open it up in the future.
  // {
  //   id: 'sireio',
  //   name: 'Sireio',
  //   kind: 'Wellbeing app for expectant and new fathers',
  //   short: 'Co-founder and CTO',
  //   meta: [
  //     { label: 'Where', value: 'Sireio, UK market' },
  //     { label: 'My role', value: 'Co-founder and CTO' },
  //     { label: 'Status', value: 'Building the MVP' },
  //   ],
  //   problem:
  //     'Fathers get very little support of their own around pregnancy and birth. Sireio is preventative support for the father, built on research before code.',
  //   built: [
  //     "A theoretical framework that combines just-in-time adaptive interventions, Bandura's self-efficacy theory and attachment theory",
  //     'Five dimensions mapped to validated clinical instruments: Emotional Awareness, Partner Attunement, Practical Readiness, Identity Transition and Support Network Clarity',
  //     'A safety gate that screens what users write and fails closed if anything goes wrong',
  //     'An append-only audit trail, and deletion designed for GDPR from day one',
  //     'One shared safety prompt under every model call, versioned in code',
  //     'A human in the loop for decisions that affect a user',
  //   ],
  //   idea: 'If the safety check breaks, nothing gets through.',
  //   stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'React', 'Vite', 'Claude API'],
  // },

  {
    id: 'guildforge',
    name: 'GuildForge',
    kind: 'Open-source agentic game studio',
    short: 'Open source',
    preview: 'A game studio made of AI agents, with departments, leads and your final say on the big decisions.',
    summary:
      'I built GuildForge so you can run a small game studio of AI agents. Agents belong to departments, report to a lead and own their deliverables. Major creative, scope and release decisions wait for your approval.',
    contextTitle: 'Why I built it',
    meta: [
      { label: 'Where', value: 'Personal project, MIT license' },
      { label: 'My role', value: 'Creator' },
      { label: 'Status', value: 'Early development' },
    ],
    problem:
      'Most AI tools help with a single piece of game code. I wanted to try a whole studio that plans, designs, builds and tests, where a person still decides what matters and every approval is on record.',
    image: {
      file: 'blog/guildforge/approval-flow.svg',
      alt: 'A diagram of how GuildForge routes work: a submitted deliverable goes to its lead, to the owner, or to both, and ends as approved or rejected',
      width: 600,
      height: 580,
      caption: 'How a deliverable gets approved: the lead, you, or both, depending on the work.',
    },
    flow: {
      title: 'How work moves through the studio',
      steps: [
        { name: 'You', note: 'Say what you want, in Claude Code or the terminal' },
        { name: 'Lead', note: 'Hands the work to the right agent' },
        { name: 'Agent', note: 'Writes its deliverable' },
        { name: 'Review', note: 'A lead, never the author, checks it' },
        { name: 'Approval', note: 'Big decisions wait for you' },
      ],
    },
    built: [
      'One Markdown file per agent, kept in your repo and open to edit',
      'Departments with leads, from Leadership and Game Design to Engineering, Art, Audio, QA and Security',
      'Approvals by lead, owner or both, with every decision saved to a log',
      'Limited permissions for each agent, so it only gets what its job needs',
      'Agents that ask you questions with a recommended option instead of guessing',
      'Runs on your existing Claude Code login, with no API key',
    ],
    stack: ['Python', 'Claude Agent SDK', 'Claude Code', 'Click', 'YAML', 'pytest'],
    links: [
      { label: 'View on GitHub', url: 'https://github.com/AJakif/GuildForge' },
      { label: 'Read the blog post', url: 'https://ajakif.dev/blog/building-guildforge' },
    ],
  },

  {
    id: 'pencil',
    name: 'Pencil',
    kind: 'Research on writing style in Bangla',
    short: 'Research in progress',
    homeLabel: 'Research',
    preview: 'Can a small model on a phone write Bangla in one author’s voice?',
    summary:
      'Can a small model running offline on a phone write Bangla in one author’s style? I’m gathering writing samples with the authors’ consent and deciding how to test the results.',
    contextTitle: 'Why I’m testing this',
    builtTitle: 'What I’m testing',
    stackTitle: 'Tools I’m considering',
    meta: [
      { label: 'Where', value: 'Independent research' },
      { label: 'My role', value: 'Researcher and engineer' },
      { label: 'Status', value: 'Gathering writing samples' },
    ],
    problem:
      'I want to find out whether a phone can run a model small enough to work offline and still pick up the details that make a writer’s style recognizable. The writing comes from a private literary group, so keeping it on the device is part of the experiment.',
    flow: {
      title: 'Five questions I want to answer',
      steps: [
        { name: 'Can we tell the authors apart?' },
        { name: 'Does extra training help more than prompts alone?' },
        { name: 'How many samples does it take?' },
        { name: 'Does it still work after shrinking the model?' },
        { name: 'Can readers tell who wrote it?' },
      ],
    },
    built: [
      'Compare prompting with LoRA fine-tuning, a way to train a model without changing all of it',
      'See how the model handles short prompts and whether quality holds once it’s small enough to run on a phone',
      'Ask authors to judge samples without seeing who or what wrote them, then compare their scores with automated checks',
    ],
    idea: 'I’m setting the pass and fail criteria before running the experiment.',
    stack: ['LoRA', 'Gemma 3 4B', 'TigerLLM', 'llama.cpp', 'MediaPipe', 'SQLite'],
  },
];

/**
 * freelanceProjects — client work, shown in its own section on the Work page.
 * Same small cards as Upcoming: a name, a short description, and a link out.
 *
 * TO ADD ONE: copy an object below and fill in `name` and `description`.
 * `url` is optional (links out to the live site).
 * `category` is optional: a short label above the name, e.g. 'Website, end to end'.
 * `services` is optional: what you provided, shown as tags, e.g. ['Website build', 'Hosting'].
 * `glance` is optional: a small screenshot pinned to the card's top-right
 * corner. Put a 640x400 image in /public and give its file name and alt text.
 */
export const freelanceProjects = [
  {
    name: 'AMG Overseas Services',
    category: 'Website, end to end',
    services: ['Website build', 'Domain', 'Hosting'],
    description:
      'Website for a study-abroad consultancy in Dhaka, running since 2003. Students can find free counselling, university admission and visa help, and IELTS preparation for Australia, Canada, the UK, the USA and more.',
    url: 'https://amgosbd.com/',
    glance: {
      file: 'amgosbd-glance.webp',
      alt: 'The AMG Overseas Services home page, with the headline "Next stop: Canada"',
    },
  },
  {
    name: 'Global Accumulators Limited',
    category: 'Website, end to end',
    services: ['Website build', 'Domain', 'Hosting', 'SEO'],
    description:
      'Website for a lead-acid battery recycler in Bagerhat, Bangladesh. It explains how used batteries are broken, smelted and refined into high-purity lead, and takes enquiries from buyers.',
    url: 'https://galgroup.org/',
    glance: {
      file: 'galgroup-glance.webp',
      alt: 'The Global Accumulators Limited home page, with the headline "Spent batteries in. Pure lead out."',
    },
  },
];

/**
 * upcomingProjects — a lightweight list of what's next, shown below the
 * main project cards. Just a name and a short description, no detail page.
 *
 * TO ADD ONE: copy an object below and fill in `name` and `description`.
 * `url` is optional (links out, e.g. to a GitHub repo).
 */
export const upcomingProjects = [
  {
    name: 'OmniConnect',
    description:
      'An open-source connector platform that plugs Google Drive, Gmail, Teams, Outlook, OneDrive, Slack, and Discord into one API, with an AI-agent (MCP) layer built in.',
    url: 'https://github.com/AJakif/omniconnect',
  },
];

/**
 * Find one project by its id.
 * Returns `undefined` when no project has that id, so always check the result.
 *
 * Example: getProjectById('guildforge').name  ->  'GuildForge'
 */
export function getProjectById(id) {
  return projects.find((project) => project.id === id);
}
