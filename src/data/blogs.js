/**
 * Published posts, in display order. The first post is featured.
 * See docs/BLOG-PLAN.md for the fields, content blocks and series format.
 * Only add articles here when they're ready to appear on the site.
 */
export const blogs = [
  {
    id: 'building-guildforge',
    title: 'From a Boring Weekend to an Agentic Game Development Studio',
    topic: 'AI Agents',
    date: 'Dec 13, 2026',
    numbered: false,
    intro: 'I got bored one weekend, wanted to make a game, and ended up building a studio of AI agents.',
    cover: {
      src: '/blog/guildforge/cover.webp',
      alt: 'Four wooden game pawns in a row, shading from dark red to pale yellow',
    },
    social: '/blog/guildforge/social.png',
    sections: [
      [
        'A boring weekend',
        'It was just another boring weekend.',
        'I was lying on my bed, trying to figure out something interesting to do with my free time. Then I thought about making a game.',
        'Game development seemed worth exploring. I didn’t have a roadmap or even a clear direction, just a very blurry game idea and some free time.',
        'So I started exploring.',
      ],
      [
        'Too many AI conversations, not enough coordination',
        'I started researching game development online and talking to different AI models. I used ChatGPT, Claude, Gemini, and DeepSeek, each for different kinds of work.',
        'I was learning how to think about game development: how to approach problems, how to plan, and eventually how to execute an idea.',
        'It was exciting, but there was one problem.',
        'I was constantly jumping between AI tools and conversations, connecting different discussions and keeping everything aligned myself.',
        'It started getting tiring. That’s when I began thinking about something else.',
        'Instead of using multiple AI assistants separately, **why couldn’t I have them work together as a team?**',
      ],
      [
        'What if I had my own game development studio?',
        'I started researching how actual game development companies work.',
        'I wanted to understand how they organize themselves. How do they divide responsibilities? How does the hierarchy work? Who manages whom? How do different departments coordinate?',
        'The more I researched, the more interesting the organizational side became.',
        'I found some structures I liked and started adapting the parts that made sense to my own idea.',
        'Then it clicked.',
        { quote: 'What if I built a game development team entirely out of AI agents?' },
        'Not just agents that execute individual prompts, but a team that could help me think, challenge my ideas, agree or disagree, plan, and eventually build the game.',
        'That idea started changing everything.',
      ],
      [
        'I wanted to be the director, not the person doing everything',
        'I imagined myself as the founder or director of this virtual game development studio.',
        'I would define the vision and make the important decisions. But I didn’t want to manage every little thing.',
        'I wanted agents to have their own responsibilities and the ability to make decisions among themselves.',
        'If something fell within their assigned authority, they should be able to handle it. If something required my decision, they should stop and ask.',
        'I also wanted to decide which kinds of decisions could be automatically approved and which ones needed my involvement.',
        'The idea was to give agents enough freedom to work independently without losing control of the overall project.',
        {
          pictures: [
            {
              src: '/blog/guildforge/approval-flow.svg',
              alt: 'Approval flow. With lead approval a reviewing agent decides. With both, the reviewing agent decides first and then you. With owner approval you decide. Each path ends approved or rejected.',
            },
          ],
          caption: 'Who decides on a piece of work. Some documents, such as a backlog, need no approval at all.',
          wide: true,
        },
      ],
      [
        'Giving the agents an actual organizational structure',
        'My approach was to take inspiration from real organizations and refactor the structure for AI agents.',
        'I settled on a hierarchy built around departments, leads, and individual agents.',
        'Departments would own specific areas of game development. Department leads would coordinate their teams, and individual agents would have specialized responsibilities.',
        'But defining positions wasn’t enough. I needed to answer more questions:',
        {
          list: [
            'What exactly is each agent responsible for?',
            'What should it deliver?',
            'Who does it report to?',
            'What is it allowed to access or modify?',
            'When can it make decisions independently?',
            'When should it stop and ask for my approval?',
          ],
        },
        'I started with roles and responsibilities. Then I expanded the structure to include permissions, reporting relationships, and decision-making boundaries.',
        'I wanted the organization to have a clear hierarchy without restricting collaboration. An agent shouldn’t be isolated just because it belongs to a department; departments should be able to communicate and work together when necessary.',
        {
          pictures: [
            {
              src: '/blog/guildforge/org-chart.svg',
              alt: 'Studio org chart. You lead the game director. The executive producer and game producer report to the director. The lead game designer reports to the game producer and leads the gameplay, systems, level, narrative and UI/UX designers. The game writer reports to the narrative designer.',
            },
          ],
          caption: 'The starter studio as it stands today: two departments and ten agents.',
          wide: true,
        },
      ],
      [
        'Something bigger than game development',
        'As I kept thinking about the system, I realized something.',
        'The structure I was designing wasn’t necessarily limited to game development. Departments, leadership, responsibilities, permissions, reporting structures, and decision-making authority could be useful in many other types of projects too.',
        'What started as an attempt to make game development easier for myself was turning into a much broader idea: a structured way to organize AI agents into teams that could work together toward a common goal.',
        'I hadn’t started the weekend intending to build a general-purpose agentic framework. That realization came as the idea evolved.',
        'Eventually, I gave the project a name: **GuildForge**.',
        'The name itself was quite random. I didn’t build the vision around it; the idea and direction of the system were already clear.',
      ],
      [
        'The interesting part is making it work',
        'Of course, having a bunch of agents with different roles doesn’t automatically make them a team.',
        'The real challenge is getting them to work together.',
        'They need to understand their responsibilities, maintain context, communicate, coordinate their work, handle disagreements, and produce outputs that fit together.',
        'I don’t want a collection of AI agents that simply generate plans and have interesting conversations.',
        'I want an organized team that can take an idea and actually help turn it into something real.',
        'And that’s what I want to explore with GuildForge.',
      ],
      [
        'Where it stands today',
        'GuildForge is now in early development (0.1). The starter studio has 10 agents in two departments: Leadership & Production, and Game Design. Each agent is one Markdown file you can edit, and major decisions wait for your approval. It runs on your existing Claude Code login.',
        'Next on the list: more departments, sync for Codex, OpenCode and Antigravity, interactive chat and an MCP server mode.',
        {
          link: 'https://github.com/AJakif/GuildForge',
          title: 'GuildForge on GitHub',
          text: 'Build worlds. Lead agents. Create games.',
        },
      ],
      [
        'It started with a game. Now I’m building the team behind it.',
        'Looking back, it’s funny how the idea started.',
        'I was bored on a weekend and wanted to make a game. I started using different AI tools, got tired of switching between conversations, and began researching how real game development teams work.',
        'One question led to another.',
        'Eventually, I found myself thinking about how an entire organization could be built using AI agents.',
        'I still want to make that game. But now I also want to see how far this idea can go.',
        { callout: 'Chapter one', text: 'That’s the beginning of GuildForge.' },
      ],
    ],
  },
];

export const blogIntro = 'Notes on building AI tools, shipping software, and what I learn along the way.';
/** Where else the posts appear. Shown under the intro on /blog. */
export const blogElsewhere = { label: 'Also on Medium', url: 'https://medium.com/@akifahmedjahin' };
export const blogEmpty = {
  title: 'Coming soon',
  message: 'I’m working on my first post.',
};
