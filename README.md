# Akif Portfolio

Personal portfolio of Ahmed Jahin Akif ([ajakif.dev](https://ajakif.dev)), built with **React 18**, **React Router 6** and **Vite 5**.
Plain JavaScript and plain CSS. No UI library, so there is nothing extra to learn.

## Run it

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install      # once, to download the dependencies
npm run dev      # start the dev server, then open the URL it prints
npm run build    # build the site into /dist, one HTML file per page
npm run preview  # preview the production build locally
```

## The one rule of this project

**Content lives in `src/data`. Looks live in `src/components`.**

If you want to change *what the site says*, you only edit a file in `src/data`.
If you want to change *how something looks or behaves*, you edit that component's
`.jsx` file and the `.css` file sitting next to it.

## Design system

The rules for how this site looks live in the **Akif Portfolio design system**:
https://claude.ai/artifact/PhWtp9ZoNRBgqbCzWGq6G9

Read it before adding a page, a section or a component. It holds the colour, type,
spacing and corner tokens, a card for every reusable component with usage rules,
and the look of components that are designed but not built yet (table, carousel,
cards, image cards, accordion, form fields, badge). Its "Adding to the site"
section is the step-by-step checklist.

## I want to change... (quick lookup)

| I want to change | Edit this file |
| --- | --- |
| Name, email, LinkedIn/GitHub links | `src/data/profile.js` |
| Hero title, intro, and links | `src/data/profile.js` → `profile.title` and `hero` |
| The four headline numbers on Home | `src/data/profile.js` → `facts` |
| Project cards on Home and Work | `src/data/projects.js` → `name`, `short`, `homeLabel`, and `preview` |
| Words on the scrolling strips | `src/data/profile.js` → `homeTape`, `src/data/contact.js` → `contactTape` |
| Add / edit / remove a project | `src/data/projects.js` |
| Freelance and Upcoming cards on Work | `src/data/projects.js` → `freelanceProjects`, `upcomingProjects` |
| The resume PDF, its date and page count | `public/` and `src/data/resume.js` |
| Profile photo | `public/akif.webp`, `public/akif.jpg`, `src/data/profile.js` → `photo` |
| Jobs and their dates, talks, volunteering | `src/data/experience.js` (dates go in `period`) |
| Skills | `src/data/skills.js` |
| Blog posts, intro and empty state | `src/data/blogs.js` · [Blog plan and publishing guide](docs/BLOG-PLAN.md) |
| Schools and their years, research cards | `src/data/education.js` (years go in `period`) |
| Recommendations ("What people say") | `src/data/recommendations.js` |
| Tooltip text for the Japanese lettering | `src/data/profile.js` → `kanaGloss`, `kanaInitialGloss` |
| About story, profile card, rules, achievements | `src/data/about.js` |
| Contact heading, topics, clock time zone | `src/data/contact.js` |
| Menu items | `src/data/navigation.js` (and `src/App.jsx` for a new page) |
| Colors, fonts, corner radius | `src/styles/tokens.css` |
| Which fonts are loaded | `index.html` (then update `tokens.css`) |
| Browser tab titles, search descriptions | `src/data/seo.js` (`index.html` holds the Home page defaults and the social preview tags) |
| Hero background animation | `src/components/home/NetworkCanvas.jsx` (constants at the top) |
| Page-change swipe effect (speed, look) | `src/components/layout/ViewWipe.css` |
| The Japanese name on the swipe | `src/data/profile.js` → `kana` |
| The swipe sound, or whether it starts on | `src/lib/wipeSound.js`, `src/hooks/useSoundEnabled.js` |
| The text glitch effect | `src/styles/glitch.css` |

## Folder map

```
index.html                 Template for every page. Loads fonts and src/main.jsx.
vite.config.js             Build tool settings.
scripts/prerender.js       Last build step: per-page HTML, sitemap, robots.txt, llms.txt.
public/                    Files copied to the site as they are (favicon, photos, resume).
src/
  main.jsx                 Entry point in the browser. Starts React and the router.
  entry-server.jsx         Entry point at build time. Renders each page to HTML.
  App.jsx                  Route table: which URL shows which page.

  styles/
    tokens.css             Design tokens: colors, fonts and shared sizes.
    global.css             Base styles shared by all pages.
    glitch.css             The glitch effect on the name and katakana.

  data/                    ALL site content. Plain JavaScript objects.
    profile.js             Name, email, links, photo, Home page text.
    projects.js            Projects, freelance work and upcoming work.
    experience.js          Jobs (timeline), talks and volunteering.
    skills.js              Skill groups.
    education.js           Schools (timeline) and research cards.
    recommendations.js     Quotes for the About page (empty until real ones are added).
    about.js               About page text.
    contact.js             Contact page text and topics.
    resume.js              Resume file name and details.
    navigation.js          Menu entries.
    seo.js                 Title and description of every page.

  hooks/                   Small reusable pieces of logic.
    useReducedMotion.js    Did the visitor ask for fewer animations?
    usePageWipe.js         Timing for the animation between sections.
    useSoundEnabled.js     Is the page-change sound on?
    useDocumentMeta.js     Tab title and description for the current page.
    useClock.js            Live clock for a time zone.
    useCopyToClipboard.js  Copy text and show "Copied".

  lib/
    wipeSound.js           The page-change sound.

  components/              One component per file, with its CSS beside it.
    layout/                Frame around every page.
      Layout               Header + current page + footer + sound button.
      Header               Top bar (name, menu, copy-email).
      Dock                 The main menu pill.
      Footer               Bottom line.
      ViewWipe             Dark, apricot-edged swipe between pages.
    ui/                    Generic building blocks used everywhere.
      Button               Link or button, three styles.
      CopyEmailButton      Copies the email address.
      SoundToggle          Speaker button for the swipe sound.
      BrandIcon            Social logos.
      Tape                 Tilted scrolling band.
      TagList              Row of small labels.
      TickList             Bullet list with diamond markers.
      Tile                 Simple titled card.
      SectionBlock         A titled section inside a page.
      ViewHeader           Big page title.
      Timeline             Ruled rows with dates (experience, education).
      Tooltip              Glossary card for the Japanese lettering.
      Quote                Recommendation card.
    home/                  Hero, NetworkCanvas, FactGrid, NowGrid
    work/                  ProjectList, ProjectDetail, ProjectFlow, UpcomingList
    background/            SegmentedNav, LeadershipList, SkillCard
    about/                 Story, ProfileCard, RulesGrid, AchievementList, MoreList
    contact/               LocalClock, TopicPicker, ChannelList
    resume/                ResumeTerminalLink

  pages/                   One file per page. Pages only arrange components.
    HomePage.jsx           /
    WorkPage.jsx           /work overview and /work/:projectId stories
    BackgroundPage.jsx     /background (Experience page with the tab switch)
    background/
      ExperiencePanel.jsx  /background/experience
      SkillsPanel.jsx      /background/skills
      EducationPanel.jsx   /background/education
    AboutPage.jsx          /about
    ContactPage.jsx        /contact
```

## How the pieces fit together

1. `index.html` loads `src/main.jsx`.
2. `main.jsx` renders `<App />` inside a router. In the built site it takes over the
   HTML already written for that page instead of drawing it again.
3. `App.jsx` looks at the URL and picks a **page** from `src/pages`.
4. Every page is wrapped by `Layout`, which adds the header and footer.
5. A page imports **data** from `src/data` and passes it to **components** as props.
6. Each component renders its HTML and imports its own CSS file.

So data flows one way: `data file → page → component`.

## Conventions

- **One component per file.** The file name is the component name (`Hero.jsx` exports `Hero`).
- **CSS sits next to its component** (`Hero.jsx` + `Hero.css`).
- **CSS class names start with the component name** and use `__` for parts and
  `--` for variations, for example `.hero__name`, `.btn--hot`. This keeps
  styles from one component from leaking into another.
- **Never hard-code a color.** Use the variables from `tokens.css`, such as `var(--apricot)`.
- **Every file starts with a comment** that says what it is and where its content comes from.
  Please keep that habit when you add files.

## Common tasks

### Add a project
Open `src/data/projects.js`, copy one of the objects, change the `id` to something
unique, and fill in the fields. The list of fields is documented at the top of that file.
The project appears on Home and Work and has its own page at `/work/<your-id>`.
It is added to the sitemap automatically.

### Add freelance or upcoming work
In `src/data/projects.js`, add an object to `freelanceProjects` or `upcomingProjects`.
The optional fields are explained in the comment above each list. A `glance` screenshot
is a 640x400 image in `public/`.

### Replace the resume
Put the new PDF in `public/`, then update `file`, `pages` and `updated` in
`src/data/resume.js`.

### Add a job
Open `src/data/experience.js` and add an object to `jobs`. Put the newest first,
and write its dates in `period` (for example `'Jan 2024 – Present'`).

### Add a school
Open `src/data/education.js` and add an object to `schools`, newest first,
with its years in `period`.

### Add a recommendation
Open `src/data/recommendations.js` and follow the example in the comment.
The "What people say" section appears on the About page as soon as the list
has one entry. Only use real quotes.

### Add a page
1. Create `src/pages/MyPage.jsx` (copy `AboutPage.jsx` as a starting point).
2. Add `<Route path="my-page" element={<MyPage />} />` in `src/App.jsx`.
3. Add `{ label: 'My page', to: '/my-page' }` to `mainNav` in `src/data/navigation.js`.
4. Add its path, title and description to `staticPages` in `src/data/seo.js`. Without
   this it gets no HTML file of its own and is left out of the sitemap.

Pages are rendered at build time, when there is no browser. Read `window` or
`localStorage` only inside an effect or a hook, never while rendering.

### Change the theme colors
Edit the values under `/* ---- Colors ---- */` in `src/styles/tokens.css`.
One extra step: the hero animation is drawn on a canvas and cannot read CSS
variables, so also update `PERI_RGB` and `APRICOT_RGB` at the top of
`src/components/home/NetworkCanvas.jsx`.

### Change the profile photo
Replace `public/akif.webp` and `public/akif.jpg` (square, about 384x384), and update
the `alt` text in `src/data/profile.js` → `photo`.

## Things still to fill in

- `src/data/experience.js`: the date of the talk (`when`).
- `src/data/recommendations.js`: real recommendations.

## Deploying

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). The custom domain is set in `public/CNAME`.

URLs are clean paths (`ajakif.dev/work/guildforge`). The build writes an HTML file for
each page, and `public/404.html` sends any other address back to the app.
