# Akif Portfolio Design System

The design language of Ahmed Jahin Akif's portfolio site. Read this before adding or changing anything on the site.

## Voice and content

- Write in the first person, in plain words: "I built the voice interviewer." Say what was built and what it did.
- Use sentence case everywhere: headings, buttons, tags. Never all caps.
- Buttons say what happens: "See my work", "Get in touch", "Email me", "Copy email". No arrows and no icons in button labels.
- Use real numbers with a source ("10×", "~70"). Never invent a figure, a quote or a testimonial.
- No emoji. Decorative glyphs are the diamond, the star `✦` between words on the Tape, the arrows on link rows and project cards, and the `~/akif $` prompt of the resume link.
- Japanese lettering is katakana. The name is `アキフ` (Akif) and `ア`; wherever it appears as content (the header, the profile card), wrap it in a Tooltip that gives the word, how to say it ("a-ki-fu") and what it means. The small katakana labels on the "More about me" cards, and the lettering in the hero and page wipe, are decoration and hidden from screen readers.

## Colour

One dark theme. Use the tokens; do not add new hard-coded colours.

- Pages sit on `bg`. Cards and panels are `panel` with a 1px `line` border. Boxes inside a panel are `panel-2`.
- Text is `text`. Secondary text is `muted`.
- `apricot` is the main accent: ONE primary button per group, the active menu item, the current tab underline, diamonds, numbers, the tag above a card title and the bar on a current Timeline row. Text on apricot is `on-apricot`, never white.
- `peri` is the second accent: links, small section labels, the hero's role line, hover borders and the selected topic (filled, with `on-apricot` text).
- The periwinkle-to-apricot gradient (140 degrees) is rare. It frames the ProfileCard and its photo. The first "More about me" card has a quiet `panel-2` to `panel` fade. Otherwise never use a gradient as a background fill.
- `line` is decoration only. Any edge a person must see to use a control (form fields, carousel buttons) uses `line-strong`.
- Keyboard focus is a solid 3px `apricot` outline, 3px away from the element. Never remove it from a control.
- Status is always a word. Colour never carries the meaning by itself.
- Literal values still in the code, not to be copied into new work: the resume link's `#080c18`, the primary button hover `#ffc59b` (same as `apricot-hover`), the Dock's glass (same as `panel-glass`), and the see-through tints in the hero, photo and screenshot shadows.

## Type

- Headings use the display family (Unbounded) at weight 700 or 800 with -0.02em letter spacing. Body text uses the body family (Hanken Grotesk). Katakana uses the kana family (Dela Gothic One). The resume link alone uses a monospace stack.
- One `h1` per page: `display-page`, or `display-hero` on Home. Sections use `heading-section` (`h2`). Card titles use `heading-card` or `heading-card-lg`.
- Body text is `body`; text inside cards is `body-sm` in `muted`. Keep lines under about 66 characters.
- Big titles shrink fluidly on phones. The sizes in the type scale are the desktop sizes.
- Numbers that change or line up (clocks, dates, table columns) use tabular numerals.

## Spacing, corners and borders

- Experience and education are a Timeline, newest first. Never invent a date; leave it out until the owner supplies it.
- New work uses the spacing scale: `space-2` between small things, `space-3` inside a card, `space-4` between cards, `space-5` for card padding, `space-6` and `space-7` between sections. Existing components keep the exact values in their own CSS files.
- Corners: `radius` for cards, `radius-lg` for large panels, `radius-sm` for boxes inside cards and for form fields, `radius-pill` for buttons, tags and menus.
- Depth comes from borders and fills. Shadows are only for things that sit on top of others: a Tooltip, the profile photo and the client screenshots pinned to a card.
- Content sits inside a 1160px column (`page-width`) with fluid side padding.
- Lists of facts are ruled rows (Timeline, LeadershipList, ChannelList); things to open are cards.

## Shapes and motion

- The diamond is the site's motif: a square turned 45 degrees. It marks list items, the corner of link cards and the Tooltip's pointer. Do not add other ornaments.
- Hover changes a card's border to `peri`. Only the personal "More about me" cards lift (2px), and only the pinned screenshots grow. New cards should do neither.
- Motion is short (about 0.2s) and answers an action.
- Looping effects already on the page: the network background, the Tape, the text glitch (`glitch` on the name, `glitch-kana` on the katakana) and the resume cursor. Do not add more. The glitch belongs to the name only.
- Changing section plays one wipe: a dark `panel` slab with 6px apricot edges, slanted 14 degrees, sweeps left to right with `アキフ` in apricot, over 1.4s, with a short sound the visitor can switch off (SoundToggle). It is the only full-screen transition.
- Everything that moves must stop for people who ask for reduced motion.

## Images

- The site has a profile photo (the tilted sticker on the ProfileCard) and real screenshots: client sites pinned to UpcomingList cards (640×400, 16:10) and a product screenshot inside a project story, shown whole with a caption.
- Always write real `alt` text. Ship only real screenshots and photos.
- The dots-and-lines artwork in the MediaCard and Carousel previews is a placeholder.
- The only mark is the katakana `ア` on an apricot rounded square (`assets/Logos/favicon.svg`). Do not draw a new logo.

## Components

Existing components are listed under Actions, Navigation, Text, Cards, Lists, Inputs, Overlays and Status. Their class names are the same as in the code, and `components/bundle.css` is copied from the code's stylesheets.

Six components are designed but not built and still await a choice: DataTable, Carousel, Card, MediaCard, Accordion and Field. Each shows two or three variants, and its guidelines say which to use until the owner chooses. Badge is also designed and not built.

Before using a component, read its guidelines. They say what you must provide and what to avoid.

## Intentional additions

These are not in the React project's code. They give future pages a defined look:

- Components: DataTable, Carousel, Card, MediaCard, Accordion, Field and Badge.
- Tokens: `line-strong`, `panel-glass`, `shadow-pop`, the `space-*` scale, `radius-sm` and `radius-pill`.

## Not in this system

- `--gutter` (the fluid side padding, `clamp(16px, 4vw, 44px)`) cannot be stored as a token. It is declared in the design-only part of `components/bundle.css`.
- These parts of the site have no card here because they are page-level or used once: Layout, Header, Footer, ViewWipe, CopyEmailButton, Hero, NetworkCanvas, BrandIcon, ProjectDetail, Story, RulesGrid, MoreList and the glitch effect. Their styles are still in `components/bundle.css`.

---

# Tokens

## Colour

| Token | Value | Usage |
|---|---|---|
| `bg` | `#0c1120` | Page background. Every view sits on it. |
| `panel` | `#141b30` | Cards and panels placed on `bg`. |
| `panel-2` | `#1b2442` | Boxes inside a panel: fact boxes, badge squares, tooltip cards. |
| `panel-glass` | `rgba(20, 27, 48, 0.86)` | See-through panel for things that float over content: the Dock, the SoundToggle, the caption strip of an overlay MediaCard. Pair with a 12px backdrop blur. |
| `line` | `#2a3560` | Decorative borders and dividers on bg and panel. Only about 1.6:1 on bg, so never the only sign of a control's edge; use line-strong there. |
| `line-strong` | `#6471a8` | Edges that must be seen: form fields, carousel buttons, the rule under a table header. At least 3:1 on `bg`, `panel` and `panel-2`. |
| `text` | `#eef0fb` | Main text on `bg`, `panel`, `panel-2` and `panel-glass`. |
| `muted` | `#9ca5c9` | Secondary text on `bg`, `panel`, `panel-2` and `panel-glass`. |
| `text-soft` | `#d6daf0` | Long-form reading text in blog articles. Headings and bold stay `text`. |
| `peri` | `#8e98ff` | Periwinkle. Links, small section labels, the hero role line and hover borders, as text or lines on bg and panel; fill of the selected topic, with on-apricot text. |
| `apricot` | `#ffb27a` | Apricot, the main accent. Fill of the one primary button and the active menu item, with on-apricot text; as text or marks (diamonds, numbers, tags, the current tab underline) on bg, panel and panel-2. |
| `apricot-hover` | `#ffc59b` | Hover fill of the primary button, with `on-apricot` text. |
| `on-apricot` | `#141a30` | Text and marks on `apricot`, `apricot-hover` and `peri` fills. |

## Type families

- `display`: "Unbounded", "Arial Black", system-ui, sans-serif
- `body`: "Hanken Grotesk", system-ui, -apple-system, "Segoe UI", sans-serif
- `kana`: "Dela Gothic One", "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif

## Type scale

| Style | Size | Line height | Weight | Letter spacing | Usage |
|---|---|---|---|---|---|
| `display-hero` (display) | 4.4rem | 1.06 | 800 | -0.02em | The name in the Home hero. Shrinks fluidly to 2.1rem on phones. |
| `display-page` (display) | 3.75rem | 1.05 | 800 | -0.02em | Page titles (ViewHeader). Shrinks to 2rem on phones. |
| `heading-panel` (display) | 2.7rem | 1.08 | 800 | -0.02em | The title of a large panel, such as a project name. |
| `heading-section` (display) | 2.25rem | 1.15 | 800 | -0.02em | Section titles inside a page (SectionBlock). |
| `heading-card-lg` (display) | 1.35rem | 1.2 | 800 | -0.02em | Titles of large cards. |
| `heading-card` (display) | 1.08rem | 1.3 | 700 | -0.02em | Titles of small cards and tiles. |
| `role-line` (display) | 1.75rem | 1.35 | 700 | 0 | The role line under the name in the Home hero, in peri. |
| `lede` (body) | 1.3rem | 1.5 | 400 |  | The intro paragraph under a big title. |
| `body-lg` (body) | 1.08rem | 1.6 | 400 |  | Lead paragraph inside a panel. |
| `body` (body) | 1.0625rem | 1.6 | 400 |  | Default paragraph text. |
| `body-sm` (body) | 0.98rem | 1.5 | 400 |  | Text inside cards, usually in `muted`. |
| `label` (body) | 0.92rem | 1.4 | 700 |  | Tags, small buttons, the apricot tag above a card title. |
| `caption` (body) | 0.86rem | 1.4 | 400 |  | The smallest text: table headers, field hints, labels above a value. |
| `kana-mark` (kana) | 2rem | 1 | 400 |  | Katakana lettering: the avatar character, the word inside a glossary Tooltip. The hero uses the same face as outline-only letters up to 10.5rem. |

## Spacing

| Token | Value | Usage |
|---|---|---|
| `space-1` | `4px` | Hairline gaps: between menu items, label and value. |
| `space-2` | `8px` | Gaps between tags, buttons in a row, stacked small text. |
| `space-3` | `12px` | Gaps inside a card between tag, title and text. |
| `space-4` | `16px` | Gaps between cards in a grid; table cell padding. |
| `space-5` | `24px` | Card padding; space under a section title. |
| `space-6` | `32px` | Space between a page title and its content. |
| `space-7` | `48px` | Smallest space above a new section. |
| `page-width` | `1160px` | Maximum width of page content (the `.wrap` class). |

## Radius

| Token | Value | Usage |
|---|---|---|
| `radius-sm` | `14px` | Boxes inside cards, list items, form fields, table rows. |
| `radius` | `18px` | Default card corner. |
| `radius-lg` | `24px` | Large panels: project detail, experience cards, the profile card. |
| `radius-pill` | `999px` | Buttons, tags, badges, menu pills. |

## Shadow

| Token | Value | Usage |
|---|---|---|
| `shadow-pop` | `0 12px 32px rgba(4, 7, 16, 0.55)` | Only for things that float above the page, such as a Tooltip. Cards never cast a shadow. |

---

# Adding to the site

Follow these steps when you add a page, a section or a component to the portfolio.

## 1. Look for an existing component first

Most new content fits something that already exists. A list of facts is a TickList. A short titled note is a Tile. Dated history is a Timeline. Client work or something upcoming is an UpcomingList. Only design a new component when nothing fits.

## 2. Where things go in the React project

- Content (every word and number) goes in a file under `src/data`. Components never contain content.
- A reusable component goes in `src/components/ui`. A component used by one page goes in that page's folder (`home`, `work`, `background`, `about`, `contact`, `resume`).
- One component per file. `Card.jsx` exports `Card` and imports `Card.css`, which sits beside it.

## 3. Adding a page

1. Create the page in `src/pages`.
2. Add a `<Route>` in `src/App.jsx`.
3. Add it to `src/data/navigation.js` if it belongs in the menu.
4. Add it to `src/data/seo.js`. Without this it gets no HTML file, no sitemap entry and no search description.

## 4. Pages are prerendered

The build writes each page's HTML ahead of time, so a component must render without the browser: read `window`, `localStorage` and media queries in an effect or a hook with a server value, never while rendering. URLs are clean paths (no `#`).

## 5. How to write the CSS

- Class names start with the component name: `.media-card`, `.media-card__title`, `.media-card--side`. Two underscores for a part, two hyphens for a variant.
- Use tokens for every colour, corner and gap. If a value you need is missing, add a token in the code and here first.
- Give every control a hover state and keep the apricot focus outline.
- Check the component at 400px wide. Rows wrap or stack; nothing scrolls sideways except a DataTable and a Carousel track.
- Turn every transition and animation off under `prefers-reduced-motion: reduce`.

## 6. How to write the component

- Start the file with a comment that says what the component is, what props it takes and which data file feeds it.
- Use real HTML: a `<table>` for tables, `<details>` for a disclosure, `<button>` for anything clickable that is not a link, `<ol>` when order matters.
- Decorative elements get `aria-hidden="true"`. Icon-only buttons get an `aria-label`.

## 7. Keep this system in step

When you add or change a component in the code, update its card here: its rules in `components/bundle.css`, its `preview.html` and its `README.md`. When the owner picks a variant, record the choice in that component's guidelines and build only that variant.

---

# Components

## Accordion

Questions and answers that open and close.

New to the site: it is defined here first and is not in the React project yet.

### Variants

- **A. Lined** (`accordion--lined`): Rows separated by lines.
- **B. Cards** (`accordion--cards`): Each question in its own card.

The owner has not chosen a default yet. Until they do, build with **A** and say so.

### Markup

`div.accordion` > `details.accordion__item` > `summary` + `.accordion__body`. It is built on the native `<details>` element, so it needs no JavaScript and works with the keyboard.

### Rules

Add `open` to the item that should start open. Keep answers under four lines; longer answers deserve a page.

### Adding it to the React project

Create `src/components/ui/Accordion.jsx` and `Accordion.css`, copy this component's rules from `components/bundle.css` into the CSS file, and keep its sample content in `src/data`.

## AchievementList

Achievement cards with a small square badge.

Prop: `items`, an array of `{ badge, title, text }`. The badge is one to three characters. Two per row.

Source: `src/components/**/AchievementList.jsx` and `AchievementList.css` in the React project.

## Badge

One or two words of status: "Now", "Live", "Before".

Classes: `badge` (outlined, for past or neutral), `badge--current` (filled apricot, for what is live or current), `badge--peri` (periwinkle outline, for a category). This is the badge inside ExperienceCard, pulled out so tables and cards can use it. It is new to the React project: add it as `src/components/ui/Badge.jsx`.

- A badge always carries a word. Colour alone never carries the meaning.

## Button

One component for every button-looking thing: a link to a page, a link to another site, or a real button.

Props: `to` (page of this site), `href` (another site or `mailto:`), or `onClick`; `variant` is `default`, `hot` or `ghost`; `size` is `md` or `sm`.

- Use `hot` for the ONE main action in a group. Everything else is `default`.
- Use `ghost` for low-key shortcuts, such as "Copy email" in the header.
- Labels say what happens: "See my work", "Copy email". No arrows, no icons.

Source: `src/components/**/Button.jsx` and `Button.css` in the React project.

## Card

A text-only card for a talk, an article or a link.

New to the site: it is defined here first and is not in the React project yet.

### Variants

- **A. Outline** (`card--outline`): Matches the cards already on the site.
- **B. Solid** (`card--solid`): Filled, no border, with a square mark.
- **C. Gradient frame** (`card--frame`): The profile card's frame. Loud, so best for one card at a time.

The owner has not chosen a default yet. Until they do, build with **A** and say so.

### Markup

Children, in order: optional `.card__mark` (variant B), `.card__tag`, `.card__title` (an `h3`), `.card__text`, optional `.card__link`. Lay cards out with `.card-grid`.

### Rules

At most one `card--frame` per view. Do not mix variants in one grid.

### Adding it to the React project

Create `src/components/ui/Card.jsx` and `Card.css`, copy this component's rules from `components/bundle.css` into the CSS file, and keep its sample content in `src/data`.

## Carousel

A sideways-scrolling set of slides, such as featured projects or photos.

New to the site: it is defined here first and is not in the React project yet.

### Variants

- **A. Strip** (`carousel--strip`): Several cards in view. Arrows and a counter.
- **B. Spotlight** (`carousel--spotlight`): One wide slide at a time, image beside text.
- **C. Peek** (`carousel--peek`): The current slide in the middle, neighbours dimmed at the edges.

The owner has not chosen a default yet. Until they do, build with **A** and say so.

### Markup

Markup: `section.carousel[data-carousel]` > `.carousel__head` (title, counter, two `.carousel__btn` with `data-prev` / `data-next`) > `.carousel__track` > `.carousel__slide` each. Variants B and C add `.carousel__dots`. The script at the bottom of this preview is the whole behaviour; in React, port it to a `useCarousel` hook. Slides are usually MediaCards.

### Rules

Never auto-play. Keep the arrow buttons: sideways scrolling alone is not discoverable. Give every button an `aria-label`. Three to eight slides; more belongs in a grid.

### Adding it to the React project

Create `src/components/ui/Carousel.jsx` and `Carousel.css`, copy this component's rules from `components/bundle.css` into the CSS file, and keep its sample content in `src/data`.

### Behaviour script

```js
/* Carousel behaviour. Works for every element marked data-carousel.
   - data-prev / data-next buttons move one slide.
   - .carousel__dot buttons jump to a slide.
   - The current slide gets .is-active; its dot gets aria-current="true". */
document.querySelectorAll('[data-carousel]').forEach(function (root) {
  var track = root.querySelector('.carousel__track');
  var slides = Array.prototype.slice.call(track.children);
  var prev = root.querySelector('[data-prev]');
  var next = root.querySelector('[data-next]');
  var dots = Array.prototype.slice.call(root.querySelectorAll('.carousel__dot'));
  var count = root.querySelector('.carousel__count');
  var centered = root.classList.contains('carousel--peek');

  function target(slide) {
    return centered ? slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2 : slide.offsetLeft;
  }
  function current() {
    var best = 0, bestDistance = Infinity;
    slides.forEach(function (slide, i) {
      var distance = Math.abs(target(slide) - track.scrollLeft);
      if (distance < bestDistance) { bestDistance = distance; best = i; }
    });
    return best;
  }
  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    track.scrollTo({ left: target(slides[i]), behavior: 'smooth' });
  }
  function sync() {
    var i = current();
    var atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    slides.forEach(function (slide, k) { slide.classList.toggle('is-active', k === i); });
    dots.forEach(function (dot, k) { dot.setAttribute('aria-current', String(k === i)); });
    if (count) count.textContent = (i + 1) + ' / ' + slides.length;
    if (prev) prev.disabled = i === 0;
    if (next) next.disabled = i === slides.length - 1 || (!centered && atEnd);
  }
  if (prev) prev.addEventListener('click', function () { go(current() - 1); });
  if (next) next.addEventListener('click', function () { go(current() + 1); });
  dots.forEach(function (dot, k) { dot.addEventListener('click', function () { go(k); }); });
  track.addEventListener('scroll', function () { window.requestAnimationFrame(sync); });
  window.addEventListener('resize', sync);
  sync();
});
```

## ChannelList

Contact rows: email with its actions, the resume download, then one row per social link with its logo.

Props: `subject` (email subject to pre-fill) and `children` (controls under the email actions, such as the topic picker). Addresses come from `src/data/profile.js`, the resume from `src/data/resume.js`.

- Email actions: "Email me" (`hot`), "Copy address" and "Open in Gmail".
- Link rows slide right on hover and turn apricot.
- Logos come from `BrandIcon`; add new ones there.

Source: `src/components/contact/ChannelList.jsx` and its `.css` file in the React project.

## DataTable

Rows of comparable facts, such as a list of projects or publications.

New to the site: it is defined here first and is not in the React project yet.

### Variants

- **A. Lined** (`data-table--lined`): One panel, thin lines between rows. The calmest option.
- **B. Striped** (`data-table--striped`): No frame, every other row filled. Lightest on the page.
- **C. Row cards** (`data-table--cards`): Each row is its own card. Good when rows are links.

The owner has not chosen a default yet. Until they do, build with **A** and say so.

### Markup

Wrap a real `<table>` in `<div class="data-table data-table--…">`. Give every header cell `scope="col"`. Add `class="num"` to number cells so they right-align. The wrapper scrolls sideways on phones, so never shrink the text to fit.

### Rules

Use for rows people compare. For fewer than three rows, or one fact per item, use cards instead. Put a Badge in a status column; never colour a whole row.

### Adding it to the React project

Create `src/components/ui/DataTable.jsx` and `DataTable.css`, copy this component's rules from `components/bundle.css` into the CSS file, and keep its sample content in `src/data`.

## Dock

The main menu: a floating pill of links. On screens under 800px it moves to the bottom.

Items come from `mainNav` in `src/data/navigation.js`: `{ label, to, end?, section? }`. The current page gets `active` (apricot fill, `on-apricot` text).

- `section` keeps an item lit on every page under that path: Experience opens `/background/experience` and stays lit on all three tabs.
- Six items including Blog. Use the compact link padding on narrow screens and verify the full menu at 320px.
- One-word labels.

Source: `src/components/layout/Dock.jsx` and its `.css` file in the React project.

## Blog

The Editorial index features the first published post. When empty, show the centered diamond and “Coming soon” panel. The reader is 1360px wide (header and footer follow), with a full-width banner holding the title and cover, then a slim sticky left outline that collapses below 901px beside a wide text column. For easy reading the moving background is hidden, body text is `text-soft` with lines of up to 720px, and the outline marks each section with a bullet (or its number). Use numbered sections by default and omit numbers for essays at the author's discretion. See [the approved blog plan](BLOG-PLAN.md) and [interactive prototype](../prototype/blog.html).

## FactGrid

A row of headline numbers.

Prop: `facts`, an array of `{ value, label }`. Four facts. Only real numbers with a source; the value is short enough to read at a glance ("10×", "18th").

Source: `src/components/**/FactGrid.jsx` and `FactGrid.css` in the React project.

## Field

Form inputs, for a future contact form.

New to the site: it is defined here first and is not in the React project yet.

### Variants

- **A. Boxed** (`field--boxed`): Filled boxes with a visible border.
- **B. Underline** (`field--line`): Only a line under each input. Lighter.

The owner has not chosen a default yet. Until they do, build with **A** and say so.

### Markup

`div.field` > `label.field__label[for]` + `.field__input` (an `input`, `textarea` or `select`) + optional `.field__hint`. Every input needs a matching `id` and `for`.

### Rules

Borders use `line-strong`, never `line`, so the edge of the control is visible. Keep the focus style. Pair with one `btn--hot` submit button.

### Adding it to the React project

Create `src/components/ui/Field.jsx` and `Field.css`, copy this component's rules from `components/bundle.css` into the CSS file, and keep its sample content in `src/data`.

## LeadershipList

Leadership and volunteering in three columns (role, organisation, duration), with memberships underneath.

Props: `items`, an array of `{ role, org, note?, duration? }`, and `memberships`, an array of `{ org, duration? }`. The data is in `src/data/experience.js`.

- For rows that need more than three facts, use a DataTable.

Source: `src/components/background/LeadershipList.jsx` and its `.css` file in the React project.

## LocalClock

A small live clock showing the owner's local time.

Props: `timeZone` (an IANA name such as `Asia/Dhaka`) and `label`. The time is in the display face with tabular numerals so the box never changes width.

Source: `src/components/**/LocalClock.jsx` and `LocalClock.css` in the React project.

## MediaCard

A card with an image and text, such as a project with a screenshot.

New to the site: it is defined here first and is not in the React project yet.

### Variants

- **A. Stack** (`media-card`): Image on top. Works in any grid.
- **B. Side by side** (`media-card--side`): Image beside the text. Needs a wide column.
- **C. Overlay** (`media-card--overlay`): Text on a glass strip over the image. Most visual.

The owner has not chosen a default yet. Until they do, build with **A** and say so.

### Markup

`article.media-card` (or `a.media-card` when the whole card is a link) > `img.media-card__media` + `.media-card__body` (tag, title, text, optional meta). Images are 16:10 and are cropped to fit with `object-fit: cover`.

### Rules

Always write real `alt` text. The artwork in this preview is a placeholder; ship screenshots or photos. `media-card--side` needs at least 420px of width and stacks below 560px.

### Adding it to the React project

Create `src/components/ui/MediaCard.jsx` and `MediaCard.css`, copy this component's rules from `components/bundle.css` into the CSS file, and keep its sample content in `src/data`.

## NowGrid

Link cards with a corner diamond that grows on hover.

Prop: `items`, the project objects from `src/data/projects.js`. Each card shows `homeLabel` (or `short`), `name` and `preview`, and the whole card links to `/work/<id>`. Two per row, one on phones.

Source: `src/components/home/NowGrid.jsx` and its `.css` file in the React project.

## ProfileCard

The gradient-framed "character sheet": a photo sticker, name, title, and rows of label and value.

Prop: `rows`, an array of `{ label, value }`. The name, title, photo and katakana avatar come from `src/data/profile.js`.

- The photo is tilted 5 degrees and hangs over the top edge, so leave room above the card.
- The `ア` tile on the photo's corner opens a Tooltip aligned to its end.
- The name uses the text glitch.
- This is the only card-sized use of the periwinkle-to-apricot frame. Once per page.

Source: `src/components/about/ProfileCard.jsx` and its `.css` file in the React project.

## ProjectFlow

A row of numbered steps. The numbers are added by CSS.

Prop: `steps`, an array of `{ name, note? }`. Use it only when the order is real, such as a pipeline or a chain of hypotheses.

Source: `src/components/**/ProjectFlow.jsx` and `ProjectFlow.css` in the React project.

## ProjectList

The Work overview: one linked card per project, two per row.

Prop: `projects` (from `src/data/projects.js`). Each card shows `short`, `name` and `preview`, and links to `/work/<id>`.

- Use it only for projects that have a story page. For work without one, use UpcomingList.

Source: `src/components/work/ProjectList.jsx` and its `.css` file in the React project.

## Quote

A recommendation in someone else's words, shown as a card with a large quotation mark.

Prop: `quote`, one object from `src/data/recommendations.js`: `{ id, text, name, role, initials }`.

- Chosen by the owner: the card. The pull-quote variant was dropped.
- Only publish words a real person wrote and agreed to share. The text in this preview is a placeholder and must never ship; the site hides the whole section while the list is empty.
- Lay several out in a grid of columns at least 320px wide.

Source: `src/components/**/Quote.jsx` and `Quote.css` in the React project.

## ResumeTerminalLink

The resume download, written as a shell command: `~/akif $ get resume.pdf` with a blinking apricot cursor.

Prop: `className` (optional). The file path, download name, page count and date come from `src/data/resume.js`. Hovering or focusing turns it apricot and the cursor "runs".

- Use it in the Home hero, after the buttons. On the Contact page the same command is a full row inside ChannelList (`resume-term-row`).
- Once per page. It is a download, not a second primary button.
- It is the only monospace text on the site. Its `#080c18` ground is a one-off and is not a token.

Source: `src/components/resume/ResumeTerminalLink.jsx` and its `.css` file in the React project.

## SectionBlock

A titled section inside a page.

Props: `title`, optional `intro`, and children. It renders an `h2` and adds the space above the section, so never add your own top margin.

Source: `src/components/**/SectionBlock.jsx` and `SectionBlock.css` in the React project.

## SegmentedNav

Underlined tabs for the sub-pages of one view: Work history, Skills and Education.

Items come from `backgroundNav` in `src/data/navigation.js`. The current tab is `text` with a 2px apricot underline; the others are `muted`.

- Two to four tabs. Each tab is its own URL. Switching tabs plays no page wipe.

Source: `src/components/background/SegmentedNav.jsx` and its `.css` file in the React project.

## SkillCard

One skill area: a title, tags, and links to the projects where it was used.

Prop: `group`, one object from `skillGroups` in `src/data/skills.js`: `{ title, items, projectIds }`.

Source: `src/components/background/SkillCard.jsx` and its `.css` file in the React project.

## SoundToggle

A small round speaker button that turns the page-change sound on or off.

No props. The choice is saved in the browser and is on for first-time visitors. Layout renders it once; never add another.

- It floats bottom-right, and moves to the top-right under 800px so it does not sit on the Dock.
- On is apricot, off is `muted`; the icon changes too, so colour is not the only sign. `aria-pressed` carries the state.
- It is not shown to visitors who ask for reduced motion, because the wipe it belongs to does not play.

Source: `src/components/ui/SoundToggle.jsx` and its `.css` file in the React project.

## TagList

A row of small rounded labels, used for technologies and skills.

Prop: `items`, an array of strings. Tags are not links and never carry status; use a Badge for status.

Source: `src/components/**/TagList.jsx` and `TagList.css` in the React project.

## Tape

A tilted apricot band with words scrolling across it. Decoration only.

Prop: `items`, an array of short phrases (`homeTape`, `contactTape`). At most one tape per page. It is hidden from screen readers and stops for people who prefer reduced motion, so never put information in it that appears nowhere else.

Source: `src/components/ui/Tape.jsx` and its `.css` file in the React project.

## TickList

A bullet list with apricot diamond markers.

Props: `items`, an array of strings, and `limit` (optional). With a `limit`, the rest hide behind a "Read more" text button.

- Start each line with a verb or a noun, and keep to one or two lines.

Source: `src/components/ui/TickList.jsx` and its `.css` file in the React project.

## Tile

A simple card with a title and a short paragraph.

Props: `title` and children. Three per row on desktop, one per row on phones.

Source: `src/components/**/Tile.jsx` and `Tile.css` in the React project.

## Timeline

Dated entries in ruled rows, used for work history and education.

Props: `label` and `items`, newest first. Each item has `id` and `title`, and may have `when`, `subtitle`, `text`, `current`, `featured` and `content`. `TimelineDetails` (`id`, `items`, `label`, `hideLabel`) is the "More details" disclosure that goes inside `content`.

- A `current` or `featured` row is filled with `panel` and has an apricot bar on its left edge.
- Title and dates sit in the left column, the text in the right; they stack under 750px.
- Write dates the same way in every row, for example "Jan 2024 – Present". Never invent one.
- Put long lists in `TimelineDetails` so the page stays scannable.
- It renders an `ol` because the order carries meaning.

Source: `src/components/ui/Timeline.jsx` and its `.css` file in the React project.

## Tooltip

A glossary card that explains a word on hover, keyboard focus or tap: the word, how to say it, and what it means.

Props: `word`, `say`, `soundsLike`, `meaning`, `label` (what a screen reader calls the trigger), `placement` (`above` or `below`), `align` (`center`, `start` or `end`), `plain` (no dotted underline, for a trigger that is a shape) and children (the trigger).

- Use it wherever the site shows Japanese lettering as content. The text lives in `kanaGloss` and `kanaInitialGloss` in `src/data/profile.js`.
- Near the top of the page use `placement="below"`; near the left edge `align="start"`; near the right edge `align="end"`. Otherwise the card is cut off.
- Keep it to three lines. Never put a link or a button inside, and never hide information people need to finish a task in one.
- The trigger is a real `button`, so it works with Tab and on touch. Escape closes it.
- `tooltip--open` forces the card open; it exists for this preview.

Source: `src/components/ui/Tooltip.jsx` and its `.css` file in the React project.

## TopicPicker

A row of toggle buttons where one can be selected.

Props: `topics`, `selected` and `onSelect`. It is controlled: the parent owns the selection. The selected button is filled with `peri` and has `aria-pressed="true"`. On the Contact page it sits inside an "Add a subject (optional)" disclosure.

Source: `src/components/contact/TopicPicker.jsx` and its `.css` file in the React project.

## UpcomingList

Small cards for work without a story page: client sites and what is coming next.

Props: `projects`, an array of `{ name, description, url?, category?, services?, glance? }`, and `solid`. The data is `freelanceProjects` and `upcomingProjects` in `src/data/projects.js`.

- `solid` gives a solid border and is for finished work; the default dashed border means "not finished yet".
- `glance` is a 640×400 screenshot `{ file, alt }` pinned over the top-right corner. It tilts, then straightens and grows on hover. Use real screenshots only.
- `services` become one row with line icons. To give a new service an icon, add it to `SERVICE_ICONS` in the component.
- Two per row, one per row on phones.

Source: `src/components/work/UpcomingList.jsx` and its `.css` file in the React project.

## ViewHeader

The big title at the top of a page, with an optional intro line or tab switch under it.

Props: `title`, and optional children. One per page; it renders the page's `h1`.

Source: `src/components/**/ViewHeader.jsx` and `ViewHeader.css` in the React project.

---

# Component CSS

Full stylesheet (`components/bundle.css`):

```css
/* ===== Base (from src/styles/global.css) ===== */
/*
 * global.css — base styles shared by every page.
 *
 * Keep this file small. Styles for a specific component belong in that
 * component's own .css file, right next to its .jsx file.
 */

*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 1.0625rem;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden; /* the tilted tape must never cause sideways scrolling */
}

h1,
h2,
h3,
h4 {
  font-family: var(--font-display);
  margin: 0;
  letter-spacing: -0.02em;
  text-wrap: balance; /* nicer line breaks in headings */
}

p {
  margin: 0;
}

ul,
ol {
  margin: 0;
  padding: 0;
  list-style: none;
}

dl,
dd {
  margin: 0;
}

a {
  color: var(--peri);
  text-underline-offset: 0.2em;
}

button {
  font: inherit;
  color: inherit;
}

/* A clear outline for people who navigate with the keyboard. */
a:focus-visible,
button:focus-visible,
summary:focus-visible {
  outline: 3px solid var(--apricot);
  outline-offset: 3px;
}

/* Page headings receive focus after navigation. They aren't controls. */
main h1[tabindex="-1"]:focus {
  outline: none;
}

/*
 * .wrap centers content and adds the side padding.
 * Use it as the outer element of any full-width section.
 */
.wrap {
  max-width: var(--page-width);
  margin: 0 auto;
  padding: 0 var(--gutter);
}

/* On phones the menu floats at the bottom, so leave room under the page. */
@media (max-width: 800px) {
  html {
    scroll-padding-block: 68px calc(76px + env(safe-area-inset-bottom));
  }

  body {
    padding-bottom: calc(76px + env(safe-area-inset-bottom));
  }
}

/* ===== src/styles/glitch.css ===== */
/**
 * glitch.css — a reusable glitch effect for text.
 *
 * Usage: add class="glitch" and data-text="<same text>" to an element.
 *   <h1 className="glitch" data-text="Akif">Akif</h1>
 *
 * Two copies of the text (from data-text) sit exactly on top of the real
 * one, tinted periwinkle and apricot. Most of the time they're hidden;
 * every ~4.5s they burst for a split second, each showing only thin
 * horizontal slices (clip-path) shifted sideways. Hovering triggers a
 * faster glitch.
 *
 * Knobs (set on the element):
 *   --glitch-amp   : how far slices jump. 1px = full size (big headings);
 *                    use smaller values for small text. Default 1px.
 *   animation-delay: offset one glitch from another so they don't fire
 *                    at the same moment. Apply it to the element AND its
 *                    ::before/::after.
 */

.glitch {
  --glitch-amp: 1px;
  position: relative; /* anchors the two copies */
  display: inline-block; /* so the copies match the text box, not a full row */
  animation: glitch-shake 4.5s infinite steps(1);
}

.glitch::before,
.glitch::after {
  content: attr(data-text);
  content: attr(data-text) / ''; /* empty alt text: screen readers read the text once */
  position: absolute;
  inset: 0;
  opacity: 0;
  pointer-events: none;
  animation: inherit;
}

.glitch::before {
  color: var(--peri);
  text-shadow: calc(-2 * var(--glitch-amp)) 0 var(--peri);
  animation-name: glitch-a;
}

.glitch::after {
  color: var(--apricot);
  text-shadow: calc(2 * var(--glitch-amp)) 0 var(--apricot);
  animation-name: glitch-b;
}

.glitch:hover,
.glitch:hover::before,
.glitch:hover::after {
  animation-duration: 1.2s;
}

/* The burst lives in the last ~12% of each cycle; the rest is calm. */
@keyframes glitch-a {
  0%, 87% { opacity: 0; transform: none; clip-path: inset(0 0 100% 0); }
  88%  { opacity: 1; transform: translateX(calc(-4 * var(--glitch-amp))); clip-path: inset(8% 0 72% 0); }
  90%  { opacity: 1; transform: translateX(calc(5 * var(--glitch-amp)));  clip-path: inset(55% 0 20% 0); }
  92%  { opacity: 1; transform: translateX(calc(-6 * var(--glitch-amp))); clip-path: inset(30% 0 52% 0); }
  94%  { opacity: 1; transform: translateX(calc(3 * var(--glitch-amp)));  clip-path: inset(78% 0 4% 0); }
  96%  { opacity: 1; transform: translateX(calc(-2 * var(--glitch-amp))); clip-path: inset(15% 0 66% 0); }
  98%, 100% { opacity: 0; transform: none; clip-path: inset(0 0 100% 0); }
}

@keyframes glitch-b {
  0%, 87% { opacity: 0; transform: none; clip-path: inset(0 0 100% 0); }
  88%  { opacity: 1; transform: translateX(calc(5 * var(--glitch-amp)));  clip-path: inset(62% 0 14% 0); }
  90%  { opacity: 1; transform: translateX(calc(-4 * var(--glitch-amp))); clip-path: inset(12% 0 70% 0); }
  92%  { opacity: 1; transform: translateX(calc(6 * var(--glitch-amp)));  clip-path: inset(44% 0 36% 0); }
  94%  { opacity: 1; transform: translateX(calc(-3 * var(--glitch-amp))); clip-path: inset(2% 0 84% 0); }
  96%  { opacity: 1; transform: translateX(calc(2 * var(--glitch-amp)));  clip-path: inset(70% 0 10% 0); }
  98%, 100% { opacity: 0; transform: none; clip-path: inset(0 0 100% 0); }
}

/* A tiny jolt of the real text during the burst. */
@keyframes glitch-shake {
  0%, 87%, 98%, 100% { transform: none; }
  89% { transform: translate(calc(-1 * var(--glitch-amp)), var(--glitch-amp)) skewX(-4deg); }
  93% { transform: translate(calc(2 * var(--glitch-amp)), calc(-1 * var(--glitch-amp))) skewX(3deg); }
  95% { transform: translateX(calc(-1 * var(--glitch-amp))); }
}

/**
 * .glitch-kana — a different glitch, for the katakana name.
 *
 * Usage is the same: class="glitch-kana" + data-text="<same text>".
 *
 * Where .glitch tears the text into HORIZONTAL stripes that slide sideways,
 * this one feels like a weak signal:
 *   - the real text flickers on and off (signal dropout)
 *   - ::before cuts the text into VERTICAL columns that jump up and down
 *   - ::after leaves a blurred, diagonal "ghost" echo behind
 * The burst sits at the START of each cycle (first ~14%), so a one-shot
 * run (see ViewWipe.css) glitches in right away, then settles.
 *
 * Knobs (set on the element):
 *   --kana-amp : jump size. 1px for small text, bigger for huge text.
 *   --kana-a   : color of the column-tear copy. Default periwinkle.
 *   --kana-b   : color of the ghost echo. Default main text color.
 *   animation-duration / -delay / -iteration-count: apply to the element
 *   AND its ::before/::after.
 */

.glitch-kana {
  --kana-amp: 1px;
  --kana-a: var(--peri);
  --kana-b: var(--text);
  position: relative;
  display: inline-block;
  animation: kana-flicker 5.5s infinite steps(1);
}

.glitch-kana::before,
.glitch-kana::after {
  content: attr(data-text);
  content: attr(data-text) / '';
  position: absolute;
  inset: 0;
  opacity: 0;
  pointer-events: none;
  animation: inherit;
}

.glitch-kana::before {
  color: var(--kana-a);
  animation-name: kana-tear;
}

.glitch-kana::after {
  color: var(--kana-b);
  animation-name: kana-ghost;
}

.glitch-kana:hover,
.glitch-kana:hover::before,
.glitch-kana:hover::after {
  animation-duration: 1.4s;
}

/* Signal dropout: the real text blinks out a few times. */
@keyframes kana-flicker {
  0%   { opacity: 1; }
  2%   { opacity: 0.15; }
  4%   { opacity: 1; }
  7%   { opacity: 0.45; }
  9%   { opacity: 1; }
  11%  { opacity: 0; }
  12%, 100% { opacity: 1; }
}

/* Vertical columns of the text jump up and down. */
@keyframes kana-tear {
  0%   { opacity: 1; clip-path: inset(0 62% 0 0);  transform: translateY(calc(-5 * var(--kana-amp))); }
  2%   { opacity: 1; clip-path: inset(0 20% 0 45%); transform: translateY(calc(6 * var(--kana-amp))); }
  4%   { opacity: 1; clip-path: inset(0 0 0 70%);   transform: translate(calc(2 * var(--kana-amp)), calc(-7 * var(--kana-amp))); }
  7%   { opacity: 1; clip-path: inset(0 48% 0 18%); transform: translateY(calc(4 * var(--kana-amp))) scaleY(1.15); }
  10%  { opacity: 1; clip-path: inset(0 8% 0 80%);  transform: translateY(calc(-3 * var(--kana-amp))); }
  13%, 100% { opacity: 0; clip-path: inset(0 100% 0 0); transform: none; }
}

/* A soft, blurred echo that lags diagonally behind. */
@keyframes kana-ghost {
  0%   { opacity: 0; }
  1%   { opacity: 0.55; filter: blur(1px); transform: translate(calc(-6 * var(--kana-amp)), calc(4 * var(--kana-amp))); }
  5%   { opacity: 0.35; filter: blur(2px); transform: translate(calc(7 * var(--kana-amp)), calc(-3 * var(--kana-amp))); }
  8%   { opacity: 0.6;  filter: blur(0.5px); transform: translate(calc(-3 * var(--kana-amp)), calc(-5 * var(--kana-amp))); }
  12%  { opacity: 0.25; filter: blur(2px); transform: translate(calc(4 * var(--kana-amp)), calc(2 * var(--kana-amp))); }
  14%, 100% { opacity: 0; filter: none; transform: none; }
}

/* People who've asked their OS for less motion get plain text. */
@media (prefers-reduced-motion: reduce) {
  .glitch,
  .glitch::before,
  .glitch::after,
  .glitch-kana,
  .glitch-kana::before,
  .glitch-kana::after {
    animation: none;
  }
}

/* ===== src/components/about/AchievementList.css ===== */
/* AchievementList — "unlocked" cards. */

.achievement-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.achievement-list__item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--panel);
}

/* The small square with the badge text. */
.achievement-list__badge {
  flex: none;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--peri);
  border-radius: 12px;
  background: var(--panel-2);
  color: var(--apricot);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 0.85rem;
}

.achievement-list__title {
  display: block;
  font-weight: 700;
  line-height: 1.35;
}

.achievement-list__text {
  color: var(--muted);
  font-size: 0.96rem;
}

/* Tablets and phones: one per row. */
@media (max-width: 900px) {
  .achievement-list {
    grid-template-columns: 1fr;
  }
}

/* ===== src/components/about/MoreList.css ===== */
/* MoreList — bento grid of small personal cards. */

.more-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.more-list__item {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 24px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--panel);
  transition: border-color 0.2s ease, transform 0.2s ease;
}

/* The first card is wide, so the five cards fill two rows of three. */
.more-list__item:first-child {
  grid-column: span 2;
  background: linear-gradient(135deg, var(--panel-2), var(--panel) 70%);
}

.more-list__item:hover {
  border-color: var(--peri);
  transform: translateY(-2px);
}

.more-list__kana {
  color: var(--peri);
  font-family: var(--font-kana);
  font-size: 0.8rem;
}

.more-list__title {
  font-weight: 700;
  font-size: 1.08rem;
  line-height: 1.3;
}

.more-list__text {
  color: var(--muted);
  font-size: 0.98rem;
}

@media (prefers-reduced-motion: reduce) {
  .more-list__item {
    transition: none;
  }
  .more-list__item:hover {
    transform: none;
  }
}

/* Tablets: two per row, first card still wide. */
@media (max-width: 900px) {
  .more-list {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Phones: one per row. */
@media (max-width: 600px) {
  .more-list {
    grid-template-columns: 1fr;
  }
  .more-list__item:first-child {
    grid-column: auto;
  }
}

/* ===== src/components/about/ProfileCard.css ===== */
/* ProfileCard — the "character sheet". */

/* Gradient border trick: a gradient background with 3px padding,
   and a solid inner card on top. The 3px that shows is the "border". */
.profile-card {
  --tooltip-max-width: calc(100vw - 84px);
  --sticker-size: 128px;
  --sticker-lift: 56px; /* how far the photo rises above the card's top edge */
  position: relative; /* the photo sticker is positioned against this */
  padding: 3px;
  border-radius: var(--radius-lg);
  background: linear-gradient(140deg, var(--peri), var(--apricot));
}

.profile-card__inner {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 26px;
  border-radius: 21px; /* outer radius (24px) minus the 3px border */
  background: var(--panel);
}

/* ---- Photo sticker, hanging over the top-right edge ---- */

/* Not rotated itself, so the katakana tooltip inside opens straight. */
.profile-card__sticker {
  position: absolute;
  z-index: 2;
  top: calc(var(--sticker-lift) * -1);
  right: 22px;
  width: var(--sticker-size);
  height: var(--sticker-size);
}

/* The frame: same gradient as the card border, tilted like a sticker.
   The outer dark ring cuts it out where it crosses the card's border. */
.profile-card__photo {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  padding: 3px;
  border-radius: 26px;
  background: linear-gradient(140deg, var(--peri), var(--apricot));
  box-shadow: 0 0 0 5px var(--bg), var(--shadow-pop);
  transform: rotate(5deg);
}

.profile-card__photo img {
  display: block;
  width: 100%;
  height: 100%;
  border: 3px solid var(--panel);
  border-radius: 23px;
  object-fit: cover;
  background: var(--panel-2); /* shows while the image loads */
  /* Pull the daylight photo toward the midnight palette. */
  filter: saturate(0.85) contrast(1.05);
}

/* Night grade: a periwinkle wash from the top-left, a little shade bottom-right. */
.profile-card__photo::after {
  content: '';
  position: absolute;
  inset: 6px; /* inside the gradient ring and the dark edge */
  border-radius: 20px;
  pointer-events: none;
  background: linear-gradient(160deg, rgba(142, 152, 255, 0.22), transparent 55%, rgba(12, 17, 32, 0.35));
}

/* The katakana tag stuck on the sticker's bottom-right corner. */
.profile-card__badge {
  position: absolute;
  right: -10px;
  bottom: -10px;
  line-height: 0;
}

.profile-card__avatar {
  display: grid;
  place-items: center; /* centers the character */
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: var(--apricot);
  color: var(--on-apricot);
  font-family: var(--font-kana);
  font-size: 1rem;
  line-height: 1;
  transform: rotate(-9deg); /* tilts against the sticker */
  box-shadow: 0 0 0 3px var(--panel);
}

/* ---- Name and role, kept clear of the sticker ---- */

.profile-card__top {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: 76px; /* lines the name up with the bottom of the sticker */
  padding-right: calc(var(--sticker-size) + 4px);
}

.profile-card__name {
  --glitch-amp: 0.6px; /* smaller jumps than the hero, to suit the smaller text */
  align-self: flex-start; /* keep the glitch box the width of the text */
  font-weight: 800;
  font-size: 1.12rem;
  line-height: 1.2;
}

/* Offset from the header logo's glitch so they don't fire together. */
.profile-card__name,
.profile-card__name::before,
.profile-card__name::after {
  animation-delay: -2s;
}

.profile-card__role {
  color: var(--muted);
  font-size: 0.95rem;
}

/* Each row: label on the left, value on the right. */
.profile-card__row {
  display: grid;
  grid-template-columns: 110px minmax(0, 1fr);
  gap: 12px;
  padding: 10px 0;
  border-top: 1px solid var(--line);
}

.profile-card__row dt {
  color: var(--muted);
  font-size: 0.92rem;
}

.profile-card__row dd {
  font-weight: 500;
}

/* Tablets and phones: the card sits under the story, so leave room
   above it for the part of the sticker that pokes out. */
@media (max-width: 900px) {
  .profile-card {
    margin-top: calc(var(--sticker-lift) + 8px);
  }
}

@media (max-width: 640px) {
  .profile-card {
    --sticker-size: 112px;
    --sticker-lift: 48px;
  }

  .profile-card__row {
    grid-template-columns: 92px minmax(0, 1fr);
  }
}

/* ===== src/components/about/RulesGrid.css ===== */
/* RulesGrid — three cards per row. */

.rules-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

/* Tablets and phones: one per row. */
@media (max-width: 900px) {
  .rules-grid {
    grid-template-columns: 1fr;
  }
}

/* ===== src/components/about/Story.css ===== */
/* Story — "about me" paragraphs. */

.story {
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-width: 62ch;
  font-size: 1.1rem;
}

/* The opening line is larger. */
.story p:first-child {
  font-size: 1.3rem;
  line-height: 1.5;
}

/* ===== src/components/background/LeadershipList.css ===== */
.leadership {
  margin-top: clamp(28px, 4vw, 38px);
}

.leadership__title {
  margin-bottom: var(--space-3);
  font-size: clamp(1rem, 1.8vw, 1.15rem);
}

.leadership-list {
  border-block: 1px solid var(--line);
}

.leadership-list__row {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr) 8rem;
  align-items: baseline;
  gap: 4px clamp(16px, 3vw, 36px);
  padding-block: 11px;
  overflow-wrap: anywhere;
}

.leadership-list__row + .leadership-list__row {
  border-top: 1px solid var(--line);
}

.leadership-list__role {
  font-weight: 800;
}

.leadership-list__org,
.leadership-list__duration,
.leadership__memberships span {
  color: var(--muted);
}

.leadership-list__note {
  display: block;
  margin-top: 2px;
  font-size: 0.88rem;
}

.leadership-list__duration {
  font-size: 0.88rem;
  font-variant-numeric: tabular-nums;
  text-align: end;
  white-space: nowrap;
}

.leadership__memberships {
  margin-top: 19px;
  font-size: 0.94rem;
}

.leadership__memberships h4 {
  margin-bottom: 4px;
  font: 800 1rem/1.5 var(--font-body);
}

.leadership__memberships ul,
.leadership__memberships li {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 24px;
}

.leadership__memberships li {
  gap: 0 8px;
}

.leadership__memberships span {
  font-size: 0.88rem;
  white-space: nowrap;
}

@media (max-width: 590px) {
  .leadership-list__row {
    grid-template-columns: minmax(0, 1fr);
    gap: 1px;
  }

  .leadership-list__duration {
    margin-top: 2px;
    text-align: start;
  }
}

/* ===== src/components/background/SegmentedNav.css ===== */
/* SegmentedNav — tab switch on the Background page. */

.segmented-nav {
  display: flex;
  gap: clamp(4px, 1.2vw, 14px);
  margin-top: 10px;
  border-bottom: 1px solid var(--line);
}

.segmented-nav__link {
  display: grid;
  min-height: 46px;
  place-items: center;
  padding: 8px clamp(8px, 1.2vw, 14px);
  border-bottom: 2px solid transparent;
  color: var(--muted);
  font-size: 0.95rem;
  text-decoration: none;
  font-weight: 700;
}

.segmented-nav__link:hover {
  color: var(--text);
}

/* ".active" is added by NavLink for the current tab. */
.segmented-nav__link.active {
  border-color: var(--apricot);
  color: var(--text);
}

/* Phones: slightly smaller so all three tabs fit on one line. */
@media (max-width: 640px) {
  .segmented-nav__link {
    flex: 1;
    padding-inline: 4px;
    font-size: 0.9rem;
    text-align: center;
  }
}

/* ===== src/components/background/SkillCard.css ===== */
/* SkillCard — one skill area. */

.skill-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 26px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--panel);
}

.skill-card__title {
  font-weight: 700;
  font-size: 1.12rem;
  line-height: 1.3;
}

.skill-card__used {
  display: grid;
  gap: var(--space-1);
  margin-top: auto; /* pushes this line to the bottom so cards line up */
  color: var(--muted);
  font-size: 0.95rem;
}

.skill-card__used ul {
  display: flex;
  flex-wrap: wrap;
  gap: 2px var(--space-4);
}

.skill-card__used b {
  color: var(--text);
  font-weight: 500;
}

/* ===== src/components/contact/ChannelList.css ===== */
/* ChannelList — contact rows. */

.channel-list {
  border-bottom: 1px solid var(--line);
}

.channel-list__item {
  border-top: 1px solid var(--line);
}

.channel-list__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 20px;
  padding: 22px 0;
  color: var(--text);
  text-decoration: none;
  transition: padding 0.18s;
}

/* Clickable rows slide right a little on hover. */
.channel-list__row--link:hover {
  padding-left: 14px;
  color: var(--apricot);
}

.channel-list__label {
  display: block;
  color: var(--muted);
  font-size: 0.9rem;
  font-weight: 500;
}

.channel-list__value {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(0.98rem, 2.3vw, 1.4rem);
  overflow-wrap: anywhere; /* a long address wraps instead of overflowing */
}

.channel-list__brand {
  display: inline-flex;
  align-items: center;
  gap: 14px;
}

.channel-list__arrow {
  color: var(--muted);
  font-size: 1.3rem;
}

.channel-list__row--link:hover .channel-list__arrow {
  color: var(--apricot);
}

.channel-list__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

@media (prefers-reduced-motion: reduce) {
  .channel-list__row {
    transition: none;
  }
}

/* ===== src/components/contact/LocalClock.css ===== */
/* LocalClock — live local-time box. */

.local-clock {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 10px 18px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--panel);
}

.local-clock__time {
  color: var(--apricot);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.5rem;
  font-variant-numeric: tabular-nums; /* stops the box resizing as digits change */
}

.local-clock__label {
  color: var(--muted);
  font-size: 0.95rem;
  line-height: 1.3;
}

/* ===== src/components/contact/TopicPicker.css ===== */
/* TopicPicker — topic buttons on the Contact page. */

.topic-picker {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.topic-picker__button {
  padding: 9px 18px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: transparent;
  font-weight: 700;
  cursor: pointer;
}

.topic-picker__button:hover {
  border-color: var(--peri);
}

/* The selected topic. */
.topic-picker__button[aria-pressed='true'] {
  background: var(--peri);
  border-color: var(--peri);
  color: var(--on-apricot);
}

/* ===== src/components/home/FactGrid.css ===== */
/* FactGrid — headline numbers. */

.fact-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin-top: 8px;
}

.fact-grid__card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 22px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--panel);
}

.fact-grid__value {
  color: var(--apricot);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.8rem, 3.4vw, 2.6rem);
  line-height: 1;
}

.fact-grid__label {
  color: var(--muted);
  font-size: 0.96rem;
  line-height: 1.45;
}

/* Tablets and phones: two per row. */
@media (max-width: 900px) {
  .fact-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* ===== src/components/home/Hero.css ===== */
/* Hero — opening section of the Home page. */

.hero {
  position: relative;
  overflow: clip;
  /* Creates a private stacking area so the negative z-index layers
     (canvas, katakana) stay inside the hero and behind its text. */
  isolation: isolate;
}

/* The vertical katakana on the right. */
.hero__kana {
  position: absolute;
  right: var(--gutter);
  top: 50%;
  transform: translateY(-50%);
  z-index: -1;
  writing-mode: vertical-rl; /* stack the characters top to bottom */
  white-space: nowrap;
  font-family: var(--font-kana);
  font-size: clamp(5.5rem, 13vw, 10.5rem);
  line-height: 1;
  /* Outline-only letters: transparent fill plus a thin stroke. */
  color: transparent;
  -webkit-text-stroke: 1.5px rgba(142, 152, 255, 0.42);
  user-select: none;
  pointer-events: none;
}

.hero__content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(14px, 2vw, 22px);
  max-width: 800px;
  padding: clamp(32px, 6vw, 84px) 0 clamp(12px, 3vw, 32px);
}

/* The small "Dhaka, Bangladesh" pill. */
.hero__chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: rgba(20, 27, 48, 0.8);
  font-size: 0.92rem;
  font-weight: 500;
}

.hero__chip-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--apricot);
  box-shadow: 0 0 0 4px rgba(255, 178, 122, 0.2); /* soft glow ring */
}

.hero__greeting {
  margin-bottom: -8px;
  color: var(--muted);
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(1.05rem, 2.2vw, 1.5rem);
}

.hero__name {
  font-weight: 800;
  font-size: clamp(2.1rem, 5.8vw, 4.4rem);
  line-height: 1.06;
}

.hero__role {
  color: var(--peri);
  font-family: var(--font-display);
  font-size: clamp(1.05rem, 2.4vw, 1.75rem);
  font-weight: 700;
  line-height: 1.35;
}

.hero__intro {
  max-width: 56ch;
  color: var(--muted);
  font-size: clamp(1.08rem, 1.7vw, 1.3rem);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* Phones: move the katakana to the top corner and make it fainter. */
@media (max-width: 640px) {
  .hero__kana {
    top: 12px;
    transform: none;
    font-size: 6.5rem;
    -webkit-text-stroke-color: rgba(142, 152, 255, 0.26);
  }
}

/* ===== src/components/home/NetworkCanvas.css ===== */
/* NetworkCanvas — the animated dots-and-lines background. */

/* Hero: fills the hero, behind everything else in it. */
.network-canvas--hero {
  position: absolute;
  inset: 0; /* stretch to all four edges of the hero */
  width: 100%;
  height: 100%;
  z-index: -2;
}

/* Ambient: pinned to the screen behind every other page.
   z-index -1 puts it above the body's background but below all content,
   so cards (which have solid backgrounds) cover it and it only shows
   in the gaps between them. */
.network-canvas--ambient {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none; /* never block clicks */
  /* Strongest around the page title, fading toward the bottom
     where the reading happens. */
  -webkit-mask-image: linear-gradient(to bottom, #000 0%, rgba(0, 0, 0, 0.8) 45%, rgba(0, 0, 0, 0.5) 100%);
  mask-image: linear-gradient(to bottom, #000 0%, rgba(0, 0, 0, 0.8) 45%, rgba(0, 0, 0, 0.5) 100%);
}

/* ===== src/components/home/NowGrid.css ===== */
/* NowGrid — "right now" cards. */

.now-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.now-grid__card {
  position: relative;
  overflow: hidden; /* clips the corner decoration */
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 26px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--panel);
  color: var(--text);
  text-decoration: none;
}

/* The diamond in the top-right corner that grows on hover. */
.now-grid__card::after {
  content: '';
  position: absolute;
  right: -40px;
  top: -40px;
  width: 120px;
  height: 120px;
  background: var(--peri);
  opacity: 0.12;
  transform: rotate(45deg);
  transition: opacity 0.2s, transform 0.2s;
}

.now-grid__card:hover {
  border-color: var(--peri);
}

.now-grid__card:hover::after {
  opacity: 0.3;
  transform: rotate(45deg) scale(1.25);
}

.now-grid__tag {
  color: var(--apricot);
  font-weight: 700;
  font-size: 0.9rem;
}

.now-grid__title {
  font-weight: 700;
  font-size: 1.3rem;
}

.now-grid__text {
  color: var(--muted);
  font-size: 0.98rem;
}

/* Phones: one card per row. */
@media (max-width: 640px) {
  .now-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .now-grid__card::after {
    transition: none;
  }
}

/* ===== src/components/layout/Dock.css ===== */
/* Dock — the main menu pill. */

.dock {
  display: flex;
  gap: 4px;
  padding: 5px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: rgba(20, 27, 48, 0.86);
  /* Blurs whatever scrolls behind the menu. */
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.dock__link {
  padding: 8px 18px;
  border-radius: 999px;
  color: var(--muted);
  text-decoration: none;
  font-weight: 700;
  font-size: 0.95rem;
  white-space: nowrap;
}

.dock__link:hover {
  color: var(--text);
}

/* ".active" is added by NavLink for the current page. */
.dock__link.active {
  background: var(--apricot);
  color: var(--on-apricot);
}

/* Phones: the menu floats at the bottom of the screen, like an app tab bar. */
@media (max-width: 800px) {
  .dock {
    position: fixed;
    left: 50%;
    bottom: max(12px, env(safe-area-inset-bottom));
    transform: translateX(-50%);
    z-index: 40;
    width: max-content;
    max-width: calc(100% - 16px);
    gap: 2px;
  }

  .dock__link {
    padding: 11px clamp(6px, 2vw, 14px);
    font-size: 0.86rem;
  }
}

@media (max-width: 320px) {
  .dock {
    gap: 0;
  }

  .dock__link {
    padding-inline: 6px;
    font-size: 0.82rem;
  }
}

/* ===== src/components/layout/Footer.css ===== */
/* Footer — small line at the bottom of every page. */

.footer {
  padding: 56px 0 40px;
  color: var(--muted);
  font-size: 0.92rem;
}

.footer__inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 24px;
}

/* ===== src/components/layout/Header.css ===== */
/* Header — sticky top bar. */

.header {
  position: sticky;
  top: 0;
  z-index: 30; /* above page content, below the page-change wipe (50) */
  padding: 14px 0;
  /* Fades out at the bottom so content scrolls under it smoothly. */
  background: linear-gradient(var(--bg) 55%, transparent);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.header__brand {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.header__brand-name {
  color: var(--text);
  text-decoration: none;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.05rem;
  --glitch-amp: 0.5px;
}

/* Offset the header effects so the two marks flicker at different times. */
.header__brand-name,
.header__brand-name::before,
.header__brand-name::after {
  animation-duration: 3.5s;
  animation-delay: -1.5s;
}

.header__copy {
  white-space: nowrap;
}

.header__brand-kana {
  font-family: var(--font-kana);
  font-weight: 400;
  font-size: 0.95rem;
  color: var(--apricot);
  white-space: nowrap;
}

.header__brand-kana,
.header__brand-kana::before,
.header__brand-kana::after {
  animation-delay: -3s;
}

/* Phones: hide the copy button; the menu moves to the bottom (see Dock.css). */
@media (max-width: 800px) {
  .header__brand {
    --tooltip-max-width: calc(100vw - 108px);
  }

  .header__copy {
    display: none;
  }
}

/* ===== src/components/layout/ViewWipe.css ===== */
/* ViewWipe — the dark diagonal panel between pages, carrying the katakana name.
 *
 * Timeline (1.4s total). The 25% and 71% marks MUST match WIPE_COVER_MS
 * and WIPE_LEAVE_MS in src/hooks/usePageWipe.js.
 *   0%  – 25%  (0 – 0.35s)   panel slides in from the left, eases to a stop
 *   25%        (0.35s)       screen covered: the new page swaps in underneath
 *   25% – 71%  (0.35 – 1.0s) panel holds; name fades in, glitches once, settles
 *   71% – 100% (1.0 – 1.4s)  name fades out, panel slides away to the right
 */

.view-wipe {
  position: fixed;
  inset: 0;
  z-index: 50; /* above everything */
  overflow: clip;
  pointer-events: none;
}

.view-wipe__panel {
  position: absolute;
  inset: -10% -30%; /* larger than the screen so the slanted edges stay hidden */
  display: grid;
  place-items: center; /* centers the name; the panel's center is the screen's center */
  /* A dark panel (the card color) instead of a bright one, so changing
     pages never flashes the screen. The apricot edges only show while the
     panel moves, as a streak of color on the way in and out. */
  background: var(--panel);
  border-inline: 6px solid var(--apricot);
  will-change: transform;
  animation: view-wipe 1.4s linear forwards;
}

@keyframes view-wipe {
  0% {
    transform: translateX(-115%) skewX(-14deg);
    animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1); /* fast in, soft landing */
  }
  25%,
  71% {
    transform: translateX(0) skewX(-14deg);
    animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1); /* gentle start, gentle end */
  }
  100% {
    transform: translateX(115%) skewX(-14deg);
  }
}

.view-wipe__name {
  color: var(--apricot);
  font-family: var(--font-kana);
  font-size: clamp(4rem, 16vw, 11rem);
  line-height: 1;
  white-space: nowrap;
  /* The panel is slanted -14deg. Slanting the text +14deg cancels that out,
     so the letters stand upright. */
  transform: skewX(14deg);
  opacity: 0;
  animation: view-wipe-name 1.4s linear forwards;
}

/* Hidden while the panel moves; fully visible only while it's still. */
@keyframes view-wipe-name {
  0%,
  25% {
    opacity: 0;
  }
  32%,
  68% {
    opacity: 1;
  }
  74%,
  100% {
    opacity: 0;
  }
}

/* The katakana glitch (src/styles/glitch.css) plays ONCE here, starting
   as the name appears. Its burst is the first ~14% of 1.6s (about 0.22s),
   so it settles by ~0.6s and the name holds still until the panel leaves. */
.view-wipe .glitch-kana {
  --kana-amp: 3px; /* bigger jumps for huge text */
  --kana-a: var(--peri); /* column-tear copy */
  --kana-b: var(--text); /* blurred ghost echo */
}

.view-wipe .glitch-kana,
.view-wipe .glitch-kana::before,
.view-wipe .glitch-kana::after {
  animation-duration: 1.6s;
  animation-delay: 0.38s;
  animation-iteration-count: 1;
}

/* ===== src/components/resume/ResumeTerminalLink.css ===== */
/* ResumeTerminalLink — the "~/akif $ get resume.pdf" download link. */

.resume-term {
  --term-font: ui-monospace, 'Cascadia Code', 'SF Mono', Consolas, monospace;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  background: #080c18; /* a shade darker than --bg, like a terminal window */
  color: var(--text);
  font-family: var(--term-font);
  font-size: 0.9rem;
  text-decoration: none;
  white-space: nowrap;
  transition: border-color 0.2s, color 0.2s;
}

.resume-term__path {
  color: var(--peri);
}

.resume-term__caret {
  width: 8px;
  height: 1.1em;
  background: var(--apricot);
  animation: resume-term-blink 1s steps(1) infinite;
}

.resume-term:hover,
.resume-term:focus-visible {
  border-color: var(--apricot);
  color: var(--apricot);
}

/* On hover the cursor stretches in steps, as if the command is running. */
.resume-term:hover .resume-term__caret,
.resume-term:focus-visible .resume-term__caret {
  animation: resume-term-run 0.5s steps(4) infinite;
}

@keyframes resume-term-blink {
  50% { opacity: 0; }
}

@keyframes resume-term-run {
  from { width: 8px; }
  to { width: 24px; }
}

@media (prefers-reduced-motion: reduce) {
  .resume-term,
  .resume-term__caret,
  .resume-term:hover .resume-term__caret,
  .resume-term:focus-visible .resume-term__caret {
    transition: none;
    animation: none;
  }
}

/*
 * The Contact page version: a full row in ChannelList.
 * It reuses .resume-term__path and .resume-term__caret from above.
 */
.resume-term-row__cmd {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.resume-term-row .resume-term__path,
.resume-term-row .channel-list__value {
  font-family: ui-monospace, 'Cascadia Code', 'SF Mono', Consolas, monospace;
}

.resume-term-row .resume-term__caret {
  width: 10px;
  height: 1.3em;
}

.resume-term-row:hover .resume-term__caret,
.resume-term-row:focus-visible .resume-term__caret {
  animation: resume-term-run 0.5s steps(4) infinite;
}

.resume-term-row__meta {
  color: var(--muted);
  font-size: 0.85rem;
}

@media (prefers-reduced-motion: reduce) {
  .resume-term-row .resume-term__caret,
  .resume-term-row:hover .resume-term__caret,
  .resume-term-row:focus-visible .resume-term__caret {
    animation: none;
  }
}

/* ===== src/components/ui/Button.css ===== */
/* Button — shared button styles. See Button.jsx for the variants. */

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 13px 24px;
  border: 1.5px solid var(--line);
  border-radius: 999px;
  background: var(--panel);
  color: var(--text);
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
}

.btn:hover {
  border-color: var(--peri);
}

/* Filled apricot: use for the ONE main action in a group. */
.btn--hot {
  background: var(--apricot);
  border-color: var(--apricot);
  color: var(--on-apricot);
}

.btn--hot:hover {
  background: #ffc59b; /* a lighter apricot */
  border-color: #ffc59b;
}

/* See-through: for low-key actions such as the header shortcut. */
.btn--ghost {
  background: transparent;
  border-width: 1px;
}

.btn--ghost:hover {
  color: var(--peri);
}

/* Smaller size. */
.btn--sm {
  padding: 8px 16px;
  font-size: 0.92rem;
}

/* ===== src/components/ui/Quote.css ===== */
/* Quote — recommendation card. */

.quote {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin: 0;
  padding: var(--space-5);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--panel);
}

/* The large opening quotation mark at the top of the card. */
.quote::before {
  content: '\201C';
  height: 28px;
  color: var(--apricot);
  font-family: var(--font-display);
  font-size: 3.4rem;
  font-weight: 800;
  line-height: 1;
}

.quote__text {
  margin: 0;
  font-size: 1.15rem;
  line-height: 1.55;
}

.quote__who {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-top: auto; /* keeps the name at the bottom when cards differ in height */
}

.quote__avatar {
  flex: none;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--peri);
  border-radius: var(--radius-sm);
  background: var(--panel-2);
  color: var(--apricot);
  font-family: var(--font-display);
  font-size: 0.85rem;
  font-weight: 800;
}

.quote__name {
  display: block;
  font-weight: 700;
  line-height: 1.3;
}

.quote__role {
  color: var(--muted);
  font-size: 0.92rem;
}

/* ===== src/components/ui/SectionBlock.css ===== */
/* SectionBlock — a titled section inside a page. */

.section-block {
  padding-top: clamp(48px, 7vw, 88px); /* space above each section */
}

.section-block__title {
  font-weight: 800;
  font-size: clamp(1.5rem, 3.2vw, 2.25rem);
  line-height: 1.15;
}

.section-block__intro {
  max-width: 60ch;
  margin-top: 10px;
  color: var(--muted);
}

.section-block__body {
  margin-top: 24px;
}

/* ===== src/components/ui/SoundToggle.css ===== */
/* SoundToggle — small round speaker button floating in the bottom-right corner. */

.sound-toggle {
  position: fixed;
  right: max(16px, env(safe-area-inset-right));
  bottom: max(16px, env(safe-area-inset-bottom));
  z-index: 40; /* same layer as the phone menu, below the page-change wipe (50) */
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: var(--radius-pill);
  /* See-through, so it stays readable over any page content. */
  background: var(--panel-glass);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: var(--muted);
  cursor: pointer;
}

/* A larger invisible tap area around the small button. */
.sound-toggle::before {
  content: '';
  position: absolute;
  inset: -7px;
}

.sound-toggle:hover {
  color: var(--peri);
}

/* Sound on: the accent color, so the state is visible at a glance. */
.sound-toggle[aria-pressed='true'] {
  color: var(--apricot);
}

.sound-toggle svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.sound-toggle__speaker {
  fill: currentColor;
}

/* Phones: the menu takes the bottom of the screen (see Dock.css), and the
   header's right side is empty (Copy email is hidden there). So the button
   moves to the top-right corner, lined up with the header row and its
   right edge on the page gutter. */
@media (max-width: 800px) {
  .sound-toggle {
    top: calc(env(safe-area-inset-top, 0px) + 12px);
    bottom: auto;
    right: max(var(--gutter), env(safe-area-inset-right));
  }
}

/* ===== src/components/ui/TagList.css ===== */
/* TagList — small rounded labels. */

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag-list__tag {
  padding: 5px 13px;
  border: 1px solid var(--line);
  border-radius: 999px;
  font-size: 0.92rem;
  font-weight: 500;
}

/* ===== src/components/ui/Tape.css ===== */
/* Tape — tilted scrolling band. */

/* The outer box hides the parts of the tilted band that stick out. */
.tape {
  overflow: hidden;
  padding: 26px 0;
  /*
   * Break out of .wrap's max-width so the band reaches the true screen
   * edges, not just the edge of the centered content column.
   */
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
}

.tape__band {
  padding: 12px 0;
  background: var(--apricot);
  color: var(--on-apricot);
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.95rem;
  white-space: nowrap;
  transform: rotate(-1.6deg) scale(1.04); /* the tilt */
}

.tape__track {
  display: inline-flex;
  /* Slower = bigger number. */
  animation: tape-slide 40s linear infinite;
}

.tape__word {
  padding-right: 28px;
}

/* The little star between words. */
.tape__word::after {
  content: '✦';
  margin-left: 28px;
}

/* Slide by one copy of the list: 100% / 4 copies = 25% (see COPIES in Tape.jsx). */
@keyframes tape-slide {
  to {
    transform: translateX(-25%);
  }
}

/* Visitors who prefer less motion get a still band. */
@media (prefers-reduced-motion: reduce) {
  .tape__track {
    animation: none;
  }
}

/* ===== src/components/ui/TickList.css ===== */
/* TickList — bullets with diamond markers. */

.tick-list {
  display: grid;
  gap: 10px;
  max-width: 70ch; /* keeps lines comfortable to read */
}

.tick-list__item {
  position: relative;
  padding-left: 26px;
}

/* The diamond: a small square rotated 45 degrees. */
.tick-list__item::before {
  content: '';
  position: absolute;
  left: 2px;
  top: 0.5em;
  width: 10px;
  height: 10px;
  background: var(--apricot);
  transform: rotate(45deg);
}

/* The "Read more" / "Show less" link, shown only when `limit` is set.
   Styled as inline text, lined up with the bullet text above it. */
.tick-list__toggle {
  padding: 0 0 0 26px;
  border: 0;
  background: none;
  color: var(--peri);
  font: inherit;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.tick-list__toggle:hover {
  color: var(--apricot);
}

.tick-list__toggle:focus-visible {
  outline: 2px solid var(--peri);
  outline-offset: 2px;
}

/* ===== src/components/ui/Tile.css ===== */
/* Tile — simple titled card. */

.tile {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--panel);
}

.tile__title {
  font-weight: 700;
  font-size: 1.08rem;
  line-height: 1.3;
}

/* Paragraphs placed inside a tile are shown in the quieter text color. */
.tile p {
  color: var(--muted);
  font-size: 0.98rem;
}

/* ===== src/components/ui/Timeline.css ===== */
.timeline {
  margin-top: var(--space-5);
  border-bottom: 1px solid var(--line);
}

.timeline__item {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  gap: 10px clamp(24px, 4vw, 54px);
  align-items: start;
  padding: 19px clamp(13px, 2.4vw, 25px);
  overflow-wrap: anywhere;
}

.timeline__item + .timeline__item {
  border-top: 1px solid var(--line);
}

.timeline__item--featured {
  border-radius: 0 var(--radius-sm) 0 0;
  background: var(--panel);
  box-shadow: inset 3px 0 var(--apricot);
}

.timeline__title {
  font-size: clamp(1rem, 2vw, 1.3rem);
  line-height: 1.25;
  text-wrap: wrap;
}

.timeline__subtitle {
  margin-top: 3px;
  color: var(--muted);
  font-weight: 700;
}

.timeline__when {
  margin-top: 5px;
  color: var(--muted);
  font-size: 0.86rem;
  font-variant-numeric: tabular-nums;
}

.timeline__text,
.timeline__details {
  max-width: 65ch;
}

.timeline__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: start;
  gap: 0 clamp(12px, 2vw, 24px);
  margin-top: 2px;
}

.timeline__link,
.timeline__details summary {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--peri);
  font-size: 0.94rem;
  font-weight: 700;
}

.timeline__link:hover,
.timeline__details summary:hover {
  color: var(--apricot);
}

.timeline__details {
  min-width: 0;
  color: var(--muted);
}

.timeline__details[open] {
  flex-basis: 100%;
}

.timeline__details summary {
  gap: 10px;
  cursor: pointer;
  list-style: none;
}

.timeline__details summary:focus-visible {
  outline: 3px solid var(--apricot);
  outline-offset: 3px;
}

.timeline__details summary::-webkit-details-marker {
  display: none;
}

.timeline__details summary::before {
  content: '';
  width: 7px;
  height: 7px;
  margin: -4px 2px 0;
  border-right: 1px solid currentColor;
  border-bottom: 1px solid currentColor;
  transform: rotate(45deg);
}

.timeline__details[open] summary::before {
  margin-top: 3px;
  transform: rotate(225deg);
}

.timeline__details:not([open]) .timeline__details-hide,
.timeline__details[open] .timeline__details-show {
  display: none;
}

.timeline__details ul {
  padding-inline-start: 21px;
  list-style: disc;
}

.timeline__details li + li {
  margin-top: 5px;
}

.timeline__details li::marker {
  color: var(--apricot);
}

@media (max-width: 750px) {
  .timeline__item {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
    padding-block: 15px;
  }
}

/* ===== src/components/ui/Tooltip.css ===== */
/* Tooltip — glossary card that opens on hover, keyboard focus or tap. */

.tooltip {
  position: relative; /* the card is positioned against this box */
  display: inline-block;
}

/* The word people hover. A dotted apricot underline hints that it explains itself. */
.tooltip__trigger {
  padding: 0;
  border: 0;
  border-bottom: 2px dotted var(--apricot);
  background: none;
  color: inherit;
  font: inherit;
  cursor: help;
}

/* For triggers that are a shape (the avatar), not text. */
.tooltip__trigger--plain {
  border-bottom: 0;
}

/* The card. Hidden until the trigger is hovered or focused. */
.tooltip__bubble {
  position: absolute;
  left: 50%;
  bottom: calc(100% + 14px); /* sits above the trigger, with room for the pointer */
  z-index: 60;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 6px;
  width: max-content;
  max-width: min(280px, var(--tooltip-max-width, calc(100vw - 32px)));
  padding: var(--space-4);
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-sm);
  background: var(--panel-2);
  box-shadow: var(--shadow-pop);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: 0;
  overflow-wrap: anywhere;
  text-align: left;

  opacity: 0;
  visibility: hidden;
  transform: translate(-50%, 6px); /* starts slightly lower, then rises into place */
  transition: opacity 0.16s, transform 0.16s, visibility 0.16s;
}

/* Open on hover, on keyboard focus, or when .tooltip--open is added by hand. */
.tooltip:hover .tooltip__bubble,
.tooltip:focus-within .tooltip__bubble,
.tooltip--open .tooltip__bubble {
  opacity: 1;
  visibility: visible;
  transform: translate(-50%, 0);
}

/* The little diamond that points at the word. */
.tooltip__bubble::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 100%;
  width: 12px;
  height: 12px;
  margin: -6px 0 0 -6px;
  border-right: 1px solid var(--line-strong);
  border-bottom: 1px solid var(--line-strong);
  background: var(--panel-2);
  transform: rotate(45deg);
}

.tooltip__word {
  color: var(--apricot);
  font-family: var(--font-kana);
  font-size: 1.7rem;
  line-height: 1.15;
}

.tooltip__say {
  font-weight: 700;
}

/* The "sounds like ..." part is quieter. */
.tooltip__say span {
  color: var(--muted);
  font-weight: 500;
}

.tooltip__meaning {
  color: var(--muted);
  font-size: 0.92rem;
  line-height: 1.45;
}

/* ---- placement="below": the card opens under the trigger ---- */
.tooltip--below .tooltip__bubble {
  top: calc(100% + 14px);
  bottom: auto;
  transform: translate(-50%, -6px);
}

.tooltip--below .tooltip__bubble::after {
  top: 0;
  border: 0;
  border-left: 1px solid var(--line-strong);
  border-top: 1px solid var(--line-strong);
}

/* ---- align="start": the card lines up with the trigger's left edge ---- */
.tooltip--start .tooltip__bubble {
  left: 0;
  transform: translate(0, 6px);
}

.tooltip--start.tooltip--below .tooltip__bubble {
  transform: translate(0, -6px);
}

.tooltip--start:hover .tooltip__bubble,
.tooltip--start:focus-within .tooltip__bubble,
.tooltip--start.tooltip--open .tooltip__bubble {
  transform: translate(0, 0);
}

.tooltip--start .tooltip__bubble::after {
  left: 24px;
}

/* 'end': the card lines up with the trigger's right edge. */
.tooltip--end .tooltip__bubble {
  left: auto;
  right: 0;
  transform: translate(0, 6px);
}

.tooltip--end.tooltip--below .tooltip__bubble {
  transform: translate(0, -6px);
}

.tooltip--end:hover .tooltip__bubble,
.tooltip--end:focus-within .tooltip__bubble,
.tooltip--end.tooltip--open .tooltip__bubble {
  transform: translate(0, 0);
}

.tooltip--end .tooltip__bubble::after {
  left: auto;
  right: 11px; /* under the middle of a ~34px trigger (the margin shifts it 6px) */
}

@media (prefers-reduced-motion: reduce) {
  .tooltip__bubble {
    transition: none;
  }
}

/* ===== src/components/ui/ViewHeader.css ===== */
/* ViewHeader — big page title. */

.view-header {
  padding-top: clamp(32px, 6vw, 72px);
}

.view-header__title {
  font-weight: 800;
  font-size: clamp(2rem, 5.4vw, 3.75rem);
  line-height: 1.05;
}

/* An intro paragraph placed directly under the title. */
.view-header > p {
  max-width: 60ch;
  margin-top: 10px;
  color: var(--muted);
}

/* ===== src/components/work/ProjectDetail.css ===== */
/* ProjectDetail — the panel for one project. */

.project-detail {
  display: flex;
  flex-direction: column;
  gap: 26px; /* space between the sections */
  min-width: 0; /* lets long words wrap instead of stretching the grid */
  padding: clamp(22px, 4vw, 44px);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--panel);
}

.project-detail__kind {
  color: var(--apricot);
  font-weight: 700;
}

.project-detail__name {
  margin-top: var(--space-1);
  font-weight: 800;
  font-size: clamp(1.7rem, 4vw, 2.7rem);
  line-height: 1.08;
}

/* Quick facts: as many boxes per row as fit. */
.project-detail__meta {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(170px, 100%), 1fr));
  gap: 12px;
}

.project-detail__meta-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 14px 16px;
  border-radius: 14px;
  background: var(--panel-2);
}

.project-detail__meta-item dt {
  color: var(--muted);
  font-size: 0.86rem;
}

.project-detail__meta-item dd {
  font-weight: 700;
  line-height: 1.35;
}

/* Small periwinkle heading above each section. */
.project-detail__heading {
  margin-bottom: 10px;
  color: var(--peri);
  font-weight: 700;
  font-size: 1.02rem;
  letter-spacing: 0;
}

.project-detail__prose {
  max-width: 66ch;
  font-size: 1.08rem;
}

.project-detail__summary {
  font-size: clamp(1.08rem, 2.4vw, 1.25rem);
}

.project-detail__figure {
  max-width: 680px;
  margin: 0;
}

.project-detail__figure img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: var(--radius-sm);
}

.project-detail__figure figcaption {
  margin-top: var(--space-2);
  color: var(--muted);
  font-size: 0.96rem;
}

/* The highlighted key idea. */
.project-detail__idea {
  max-width: 34ch;
  padding: 6px 0 6px 18px;
  border-left: 4px solid var(--apricot);
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(1.05rem, 2vw, 1.35rem);
  line-height: 1.35;
}

.project-detail__links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

/* ===== src/components/work/ProjectFlow.css ===== */
/* ProjectFlow — numbered steps. */

.project-flow {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  counter-reset: step; /* start counting at 0 */
}

.project-flow__step {
  counter-increment: step; /* +1 for every step */
  flex: 1 1 150px; /* share the row evenly; wrap when narrower than 150px */
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 16px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--bg);
}

/* The automatic step number. */
.project-flow__step::before {
  content: counter(step);
  color: var(--apricot);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 0.95rem;
}

.project-flow__name {
  font-weight: 700;
  line-height: 1.3;
}

.project-flow__note {
  color: var(--muted);
  font-size: 0.9rem;
  line-height: 1.4;
}

/* ===== src/components/work/ProjectList.css ===== */
/* ProjectList — linked cards on the Work overview. */

.project-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.project-list__card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 100%;
  padding: clamp(18px, 3vw, 26px);
  padding-inline-end: 54px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--panel);
  color: var(--text);
  text-decoration: none;
}

.project-list__card:hover {
  border-color: var(--peri);
}

.project-list__label {
  color: var(--apricot);
  font-size: 0.92rem;
  font-weight: 700;
}

.project-list__name {
  font-family: var(--font-display);
  font-size: clamp(1.05rem, 2.4vw, 1.3rem);
  line-height: 1.3;
}

.project-list__preview {
  color: var(--muted);
  font-size: 0.98rem;
}

.project-list__arrow {
  position: absolute;
  top: 18px;
  right: 20px;
  color: var(--peri);
  font-size: 1.2rem;
}

@media (max-width: 640px) {
  .project-list {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* ===== src/components/work/UpcomingList.css ===== */
/* UpcomingList — small cards for projects without a story page yet. */

.upcoming-list {
  --card-pad: clamp(18px, 3vw, 26px);
  --glance-w: clamp(170px, 24vw, 236px);

  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.upcoming-list__card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 100%;
  padding: var(--card-pad);
  border: 1px dashed var(--line);
  border-radius: var(--radius);
  background: transparent;
  color: var(--text);
  text-decoration: none;
}

.upcoming-list--solid .upcoming-list__card {
  border-style: solid;
}

a.upcoming-list__card:hover {
  border-color: var(--peri);
}

.upcoming-list__head {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.upcoming-list__category {
  color: var(--apricot);
  font-size: 0.92rem;
  font-weight: 700;
}

.upcoming-list__name {
  font-family: var(--font-display);
  font-size: clamp(1.05rem, 2.4vw, 1.3rem);
  line-height: 1.3;
}

.upcoming-list__description {
  color: var(--muted);
  font-size: 0.98rem;
}

/* ---- Services: a divider, then one row with an icon per service ---- */

.upcoming-list__services {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 26px;
  margin: auto 0 0;
  padding: 14px 0 0;
  border-top: 1px solid var(--line);
  list-style: none;
}

.upcoming-list__services li {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.93rem;
  font-weight: 600;
}

.upcoming-list__icon {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: var(--peri);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* ---- Glance: a small screenshot pinned over the card's top-right corner ---- */

.upcoming-list__item--glance {
  padding-top: 34px;
}

.upcoming-list__item--glance .upcoming-list__card {
  position: relative;
}

/*
 * Only the head sits beside the glance. It is tall enough to clear the
 * screenshot, so the description and services below can use the full width.
 */
.upcoming-list__item--glance .upcoming-list__head {
  min-height: calc(var(--glance-w) * 0.625 - 34px - var(--card-pad) + 6px);
  padding-right: calc(var(--glance-w) - 14px);
}

.upcoming-list__glance {
  position: absolute;
  top: -34px;
  right: -14px;
  width: var(--glance-w);
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border: 3px solid var(--panel-2);
  border-radius: 10px;
  box-shadow: 0 12px 28px rgb(0 0 0 / 0.45);
  transform: rotate(4deg);
  transition: transform 0.25s ease;
  pointer-events: none;
}

a.upcoming-list__card:hover .upcoming-list__glance {
  transform: rotate(0deg) scale(1.06);
}

@media (prefers-reduced-motion: reduce) {
  .upcoming-list__glance {
    transition: none;
  }
}

/* Narrower cards keep the same layout with a smaller screenshot. */
@media (max-width: 1000px) {
  .upcoming-list {
    --glance-w: 160px;
  }
}

@media (max-width: 640px) {
  .upcoming-list {
    grid-template-columns: minmax(0, 1fr);
  }

  .upcoming-list__services {
    gap: 10px 18px;
  }
}

/* ===== src/pages/AboutPage.css ===== */
/* AboutPage — story beside the profile card. */

.about-page__intro {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 28px;
  align-items: start;
  margin-top: 32px;
}

/* Recommendation cards: as many columns as fit, each at least 320px wide. */
.about-page__quotes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr));
  gap: 16px;
}

/* Tablets and phones: the card drops below the story. */
@media (max-width: 900px) {
  .about-page__intro {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* ===== src/pages/BackgroundPage.css ===== */
.background-page .view-header {
  padding-top: clamp(24px, 4vw, 44px);
}

.background-page .view-header__title {
  font-size: clamp(2rem, 5.5vw, 3.2rem);
  line-height: 1.1;
}

.background-page .section-block {
  padding-top: clamp(30px, 5vw, 52px);
}

.background-page .section-block__title {
  font-size: clamp(1.15rem, 2.4vw, 1.58rem);
}

.background-page .section-block__body {
  margin-top: var(--space-4);
}

/* ===== src/pages/ContactPage.css ===== */
/* ContactPage — two columns: heading on the left, channels on the right. */

.contact-page {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  grid-template-rows: auto 1fr;
  gap: var(--space-5) clamp(28px, 5vw, 56px);
  align-items: start;
  padding-top: clamp(32px, 6vw, 80px);
}

.contact-page__intro-block {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.contact-page__heading {
  font-weight: 800;
  font-size: clamp(2.6rem, 8.4vw, 6.2rem);
  line-height: 0.98;
}

.contact-page__intro {
  max-width: 40ch;
  color: var(--muted);
  font-size: 1.15rem;
}

.contact-page__channels {
  grid-column: 2;
  grid-row: 1 / span 2;
}

.contact-page__topics {
  padding-bottom: var(--space-4);
}

.contact-page__topics summary {
  padding-block: var(--space-2);
  color: var(--peri);
  font-weight: 700;
  cursor: pointer;
}

.contact-page__topics summary span,
.contact-page__subject {
  color: var(--muted);
  font-size: 0.95rem;
  font-weight: 400;
}

.contact-page__subject:not(:empty) {
  margin-top: var(--space-3);
}

.contact-page__subject b {
  color: var(--text);
  font-weight: 700;
}

.contact-page__tape {
  margin-top: clamp(32px, 6vw, 64px);
}

/* Tablets and phones: stack the columns. */
@media (max-width: 900px) {
  .contact-page {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto;
  }

  .contact-page__channels {
    grid-area: auto;
  }
}

/* ===== src/pages/HomePage.css ===== */
/* HomePage — spacing between the full-width strip and the highlights. */

.home-page__content > .section-block:first-of-type {
  padding-top: var(--space-5);
}

/* ===== src/pages/WorkPage.css ===== */
/* WorkPage — the project overview and the shared project story layout. */

.work-page__projects {
  margin-top: var(--space-6);
}

.work-page__upcoming {
  margin-top: var(--space-7);
}

.work-page__upcoming-title {
  margin-bottom: var(--space-3);
  font-family: var(--font-display);
  font-size: clamp(1.1rem, 2.6vw, 1.4rem);
}

.work-page__story {
  max-width: 1024px;
  padding-top: clamp(22px, 5vw, 56px);
}

.work-page__back {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 44px;
  margin-bottom: var(--space-3);
  font-weight: 700;
}

/* ===== src/pages/background/EducationPanel.css ===== */
.education-panel__facts {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 16px;
  font-weight: 800;
}

.education-panel__grade {
  color: var(--muted);
  font-size: 0.9rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.education-panel__note {
  max-width: 65ch;
  margin-top: 5px;
  color: var(--muted);
}

.education-panel__research {
  margin-top: 0;
  border-top: 1px solid var(--line);
}

.education-panel__research h3 {
  font-size: clamp(1rem, 1.8vw, 1.15rem);
  line-height: 1.3;
}

/* ===== src/pages/background/ExperiencePanel.css ===== */
.experience-panel__talks {
  display: grid;
  gap: var(--space-4);
}

.experience-panel__talk {
  display: grid;
  grid-template-columns: minmax(0, 1.8fr) minmax(0, 1fr);
  align-items: center;
  gap: 12px clamp(16px, 3vw, 28px);
  padding: clamp(16px, 3vw, 27px);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--panel);
}

.experience-panel__talk-label {
  color: var(--apricot);
  font-size: 0.85rem;
  font-weight: 800;
}

.experience-panel__talk h3 {
  margin-top: 4px;
  font-size: clamp(1rem, 1.8vw, 1.15rem);
  line-height: 1.3;
}

.experience-panel__talk-event {
  margin-top: 4px;
  color: var(--peri);
  font-size: 0.94rem;
  font-weight: 700;
}

.experience-panel__talk-facts {
  padding-inline-start: clamp(16px, 3vw, 28px);
  border-inline-start: 1px solid var(--line);
  color: var(--muted);
  font-size: 0.94rem;
}

.experience-panel__talk-facts p + p {
  margin-top: 3px;
}

@media (max-width: 590px) {
  .experience-panel__talk {
    grid-template-columns: minmax(0, 1fr);
  }

  .experience-panel__talk-facts {
    padding: 10px 0 0;
    border-inline-start: 0;
    border-top: 1px solid var(--line);
  }
}

/* ===== src/pages/background/SkillsPanel.css ===== */
/* SkillsPanel — responsive grid of skill cards. */

.skills-panel {
  display: grid;
  /* As many columns as fit, each at least 310px wide.
     min(310px, 100%) stops cards overflowing on very narrow phones. */
  grid-template-columns: repeat(auto-fit, minmax(min(310px, 100%), 1fr));
  gap: 16px;
  margin-top: 28px;
}

/* ==========================================================================
   NEW COMPONENTS (not in the React project yet)
   Each has two or three variants. The owner picks one as the default.
   All values come from tokens; nothing here is hard-coded.
   ========================================================================== */

/* ===== Badge ===== */
.badge { display: inline-flex; align-items: center; padding: 3px 12px; border: 1px solid var(--line); border-radius: var(--radius-pill); color: var(--muted); font-size: 0.85rem; font-weight: 700; white-space: nowrap; }
.badge--current { background: var(--apricot); border-color: var(--apricot); color: var(--on-apricot); }
.badge--peri { border-color: var(--peri); color: var(--peri); }

/* ===== DataTable ===== */
.data-table { overflow-x: auto; }
.data-table table { width: 100%; min-width: 560px; border-collapse: collapse; text-align: left; }
.data-table th { padding: var(--space-3) var(--space-4); color: var(--muted); font-size: 0.86rem; font-weight: 700; white-space: nowrap; }
.data-table td { padding: var(--space-4); vertical-align: middle; }
.data-table td:first-child { font-weight: 700; }
.data-table .num { text-align: right; font-variant-numeric: tabular-nums; }
/* A: lined */
.data-table--lined { border: 1px solid var(--line); border-radius: var(--radius); background: var(--panel); }
.data-table--lined th { border-bottom: 1px solid var(--line-strong); }
.data-table--lined td { border-top: 1px solid var(--line); }
.data-table--lined tbody tr:first-child td { border-top: 0; }
.data-table--lined tbody tr:hover td { background: var(--panel-2); }
/* B: striped */
.data-table--striped th { color: var(--apricot); font-family: var(--font-display); font-size: 0.78rem; }
.data-table--striped tbody tr:nth-child(odd) td { background: var(--panel); }
.data-table--striped td:first-child { border-radius: var(--radius-sm) 0 0 var(--radius-sm); }
.data-table--striped td:last-child { border-radius: 0 var(--radius-sm) var(--radius-sm) 0; }
/* C: each row is its own card */
.data-table--cards table { border-collapse: separate; border-spacing: 0 var(--space-2); }
.data-table--cards td { background: var(--panel); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.data-table--cards td:first-child { border-left: 1px solid var(--line); border-radius: var(--radius-sm) 0 0 var(--radius-sm); font-family: var(--font-display); }
.data-table--cards td:last-child { border-right: 1px solid var(--line); border-radius: 0 var(--radius-sm) var(--radius-sm) 0; }
.data-table--cards tbody tr:hover td { border-color: var(--peri); }

/* ===== Card (text only) ===== */
.card { display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-3); min-width: 0; padding: var(--space-5); border-radius: var(--radius); }
.card__tag { color: var(--apricot); font-size: 0.9rem; font-weight: 700; }
.card__title { font-weight: 700; font-size: 1.3rem; line-height: 1.25; }
.card__text { color: var(--muted); font-size: 0.98rem; }
.card__link { margin-top: auto; padding-top: var(--space-2); color: var(--peri); font-weight: 700; }
.card__mark { display: grid; place-items: center; width: 40px; height: 40px; border: 1px solid var(--peri); border-radius: 12px; background: var(--bg); color: var(--apricot); font-family: var(--font-display); font-size: 0.85rem; font-weight: 800; }
.card-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: var(--space-4); }
/* A: outline */
.card--outline { border: 1px solid var(--line); background: var(--panel); }
.card--outline:hover { border-color: var(--peri); }
/* B: solid, with a square mark */
.card--solid { background: var(--panel-2); }
/* C: gradient frame, for the one card that should stand out */
.card--frame { border: 3px solid transparent; border-radius: var(--radius-lg); background: linear-gradient(var(--panel), var(--panel)) padding-box, linear-gradient(140deg, var(--peri), var(--apricot)) border-box; }

/* ===== MediaCard (image and text) ===== */
.media-card { display: flex; flex-direction: column; overflow: hidden; min-width: 0; border: 1px solid var(--line); border-radius: var(--radius); background: var(--panel); color: var(--text); text-decoration: none; }
.media-card__media { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; background: var(--panel-2); }
.media-card__body { display: flex; flex-direction: column; gap: var(--space-2); padding: var(--space-5); }
.media-card__tag { color: var(--apricot); font-size: 0.9rem; font-weight: 700; }
.media-card__title { font-weight: 700; font-size: 1.3rem; line-height: 1.25; }
.media-card__text { color: var(--muted); font-size: 0.98rem; }
.media-card__meta { color: var(--muted); font-size: 0.86rem; }
a.media-card:hover { border-color: var(--peri); }
/* A: stack (image on top) is the base style above */
/* B: side by side */
.media-card--side { flex-direction: row; }
.media-card--side .media-card__media { width: 42%; aspect-ratio: auto; min-height: 220px; }
.media-card--side .media-card__body { flex: 1; justify-content: center; }
/* C: text over the image, on a glass strip */
.media-card--overlay { position: relative; justify-content: flex-end; min-height: 320px; }
.media-card--overlay .media-card__media { position: absolute; inset: 0; height: 100%; aspect-ratio: auto; }
.media-card--overlay .media-card__body { position: relative; margin: var(--space-3); padding: var(--space-4); border-radius: var(--radius-sm); background: var(--panel-glass); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
@media (max-width: 560px) {
  .media-card--side { flex-direction: column; }
  .media-card--side .media-card__media { width: 100%; min-height: 0; aspect-ratio: 16 / 10; }
}

/* ===== Carousel ===== */
.carousel { display: flex; flex-direction: column; gap: var(--space-4); min-width: 0; }
.carousel__head { display: flex; align-items: center; justify-content: space-between; gap: var(--space-4); }
.carousel__title { font-weight: 700; font-size: 1.08rem; }
.carousel__controls { display: flex; align-items: center; gap: var(--space-2); }
.carousel__count { margin-right: var(--space-2); color: var(--muted); font-size: 0.92rem; font-variant-numeric: tabular-nums; }
.carousel__btn { display: grid; place-items: center; width: 40px; height: 40px; padding: 0; border: 1.5px solid var(--line-strong); border-radius: 50%; background: var(--panel); font-size: 1.3rem; line-height: 1; cursor: pointer; }
.carousel__btn:hover { border-color: var(--peri); color: var(--peri); }
.carousel__btn[disabled] { opacity: 0.4; cursor: default; }
.carousel__track { position: relative; display: flex; gap: var(--space-4); overflow-x: auto; scroll-snap-type: x mandatory; scroll-behavior: smooth; scrollbar-width: none; }
.carousel__track::-webkit-scrollbar { display: none; }
.carousel__slide { flex: none; min-width: 0; scroll-snap-align: start; }
.carousel__slide > * { height: 100%; }
.carousel__dots { display: flex; justify-content: center; align-items: center; gap: var(--space-3); }
.carousel__dot { width: 10px; height: 10px; padding: 0; border: 0; background: var(--line-strong); transform: rotate(45deg); cursor: pointer; }
.carousel__dot[aria-current='true'] { background: var(--apricot); }
/* A: strip (several cards in view) */
.carousel--strip .carousel__slide { width: min(300px, 80%); }
/* B: spotlight (one wide slide at a time) */
.carousel--spotlight .carousel__slide { width: 100%; }
/* C: peek (the next and previous slides show at the edges) */
.carousel--peek .carousel__track { padding-inline: 20%; }
.carousel--peek .carousel__slide { width: 100%; scroll-snap-align: center; opacity: 0.45; transform: scale(0.94); transition: opacity 0.2s, transform 0.2s; }
.carousel--peek .carousel__slide.is-active { opacity: 1; transform: none; }
.carousel--peek .carousel__dot { width: 22px; height: 6px; border-radius: var(--radius-pill); transform: none; transition: width 0.2s; }
.carousel--peek .carousel__dot[aria-current='true'] { width: 36px; }
@media (prefers-reduced-motion: reduce) {
  .carousel__track { scroll-behavior: auto; }
  .carousel--peek .carousel__slide, .carousel--peek .carousel__dot { transition: none; }
}

/* ===== Accordion (built on <details>, no JavaScript) ===== */
.accordion { display: grid; }
.accordion__item summary { display: flex; align-items: center; justify-content: space-between; gap: var(--space-4); padding: var(--space-4) 0; font-weight: 700; cursor: pointer; list-style: none; }
.accordion__item summary::-webkit-details-marker { display: none; }
.accordion__item summary::after { content: ''; flex: none; width: 10px; height: 10px; margin-right: 4px; border-right: 2px solid var(--apricot); border-bottom: 2px solid var(--apricot); transform: rotate(45deg); transition: transform 0.18s; }
.accordion__item[open] summary::after { transform: rotate(-135deg); }
.accordion__body { max-width: 66ch; padding-bottom: var(--space-4); color: var(--muted); }
/* A: lined */
.accordion--lined { border-bottom: 1px solid var(--line); }
.accordion--lined .accordion__item { border-top: 1px solid var(--line); }
/* B: cards */
.accordion--cards { gap: var(--space-2); }
.accordion--cards .accordion__item { padding: 0 var(--space-5); border: 1px solid var(--line); border-radius: var(--radius-sm); background: var(--panel); }
.accordion--cards .accordion__item[open] { border-color: var(--peri); }
@media (prefers-reduced-motion: reduce) { .accordion__item summary::after { transition: none; } }

/* ===== Field (form inputs) ===== */
.field { display: flex; flex-direction: column; gap: var(--space-2); }
.field__label { font-size: 0.95rem; font-weight: 700; }
.field__hint { color: var(--muted); font-size: 0.86rem; }
.field__input { width: 100%; padding: 12px var(--space-4); color: var(--text); font: inherit; }
.field__input::placeholder { color: var(--muted); opacity: 1; }
textarea.field__input { min-height: 112px; resize: vertical; }
.field-grid { display: grid; gap: var(--space-4); max-width: 520px; }
/* A: boxed */
.field--boxed .field__input { border: 1.5px solid var(--line-strong); border-radius: var(--radius-sm); background: var(--panel); }
.field--boxed .field__input:hover { border-color: var(--peri); }
.field--boxed .field__input:focus-visible { outline: 3px solid var(--apricot); outline-offset: 2px; }
/* B: underline */
.field--line .field__input { padding-inline: 0; border: 0; border-bottom: 2px solid var(--line-strong); border-radius: 0; background: transparent; }
.field--line .field__input:hover { border-bottom-color: var(--peri); }
.field--line .field__input:focus-visible { outline: 0; border-bottom-color: var(--apricot); box-shadow: 0 2px 0 var(--apricot); }

/* ==========================================================================
   Preview helpers (only used by the design system previews and the picker)
   ========================================================================== */
:root { --gutter: clamp(16px, 4vw, 44px); }
.ds-preview { padding: var(--space-5) var(--gutter); }
.ds-row { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3); }
.ds-stack { display: grid; gap: var(--space-6); }
.ds-variant { display: grid; gap: var(--space-3); min-width: 0; }
.ds-variant__label { display: flex; align-items: center; gap: var(--space-2); color: var(--muted); font-size: 0.92rem; font-weight: 700; }
.ds-variant__label b { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 8px; background: var(--apricot); color: var(--on-apricot); font-family: var(--font-display); font-size: 0.8rem; }
```
