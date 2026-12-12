# Blog plan and publishing guide

## Approved experience

- **Navigation:** Home · Work · Experience · Blog · About · Contact. `/blog` and each `/blog/<id>` use the portfolio layout, page wipe, ambient background and mobile dock.
- **Empty state:** Until the first post is published, show the Blog introduction and “Coming soon” panel. Hide filters, cards and article links.
- **Index — Editorial (A):** Feature the first post, then show the remaining posts as responsive cards. Show filters when the index has multiple topics. Each series gets one card, pointing to its first entry in display order.
- **Reader — Classic editorial + Technical journal (A + C):** A full-width banner holds the headline, author, publication and update dates and reading time beside the uncropped optional cover (stacked at 1000px and below). Articles are 1360px wide, header and footer included. A slim outline on the left carries apricot section highlighting, sharing and back-to-top controls, next to a wide text column. At 900px and below use a collapsible outline above the text, with sharing in the banner.
- **Reading flow:** Support optional numbering, progress, direct section links, expandable series chapters, adjacent articles or parts, and related reading.

## Preview

Open [the saved HTML prototype](../prototype/blog.html) or run `npm run dev` and open `/prototype/blog.html#/blog/voice` for inline YouTube playback. When opened from disk, the video links to YouTube. Use `#/blog/notes` to see an unnumbered essay.

The prototype and portfolio share `src/pages/BlogPage.jsx` and `src/components/blog/`. The sample posts, artwork and media live under `prototype/` outside the production build. Run `node prototype/build.mjs` from the repository root to refresh the standalone HTML after design changes.

## Publish a post

1. Add an object to `blogs` in `src/data/blogs.js`. Use a unique lowercase, hyphenated `id`. The array controls listing order. Keep unpublished drafts out of this array.
2. Put media in `public/blog/` and use paths starting with `/blog/`. Supply meaningful image descriptions. A cover is optional. In the banner, a photo cover (WebP or JPG) fills the frame with rounded corners; an SVG cover is shown whole with its edges faded into the banner.
3. Run `npm run dev` and check `/blog`, the post, section links, images and mobile layout.
4. Run `npm run build`. The index and each published post receive prerendered HTML, page metadata, a sitemap entry and a link in `llms.txt`. Publish through the portfolio's normal deployment process.

Object template (replace placeholders before publishing):

```js
{
  id: 'post-slug',
  title: 'Post title',
  topic: 'Topic',
  date: 'Dec 13, 2026', // always "Mon D, YYYY"
  intro: 'A short description for the index and search results.',
  cover: { src: '/blog/cover.webp', alt: 'Describe the cover' },
  sections: [
    ['Section heading', 'First paragraph.', 'Second paragraph.'],
    ['Another heading', { callout: 'Tip', text: 'A helpful detail.' }],
  ],
}
```

Write `date` and `updated` as a three-letter month, day and year, such as `Dec 13, 2026`. Besides being shown on the page, they become the post's published and modified dates for search engines (article tags, BlogPosting data and the sitemap), and `npm run build` fails on any other format.

Optional fields: `social` (path to a 1200×630 PNG or JPG used as the link preview on LinkedIn and elsewhere; without it the site-wide image is used), `updated` (display date, same format as `date`), `numbered: false` (plain headings), `series` (shared title) and `part` (positive integer starting at 1). Give every part its own unique post ID. Parts are sorted numerically within a series; the chapter navigation appears when two or more parts are published.

## Blocks

Each section is an array starting with its heading. Follow it with strings or any mix of these objects. `image` below means an object with `src` and `alt`, as for the cover.

| Content | Format |
| --- | --- |
| Paragraph | String with optional `**bold**`, `*italic*`, inline backticks or `[text](https://example.org)` |
| Subheading or divider | `{ heading: '…' }` or `{ divider: true }` |
| Zoomable images | `{ pictures: [image], caption: '…', wide: true }`; use two images side by side |
| Gallery | `{ gallery: [image1, image2, image3], title: '…' }` |
| Quote | `{ quote: '…', credit: 'Source' }` |
| YouTube | `{ video: 'YouTube ID', title: '…', author: '…' }`; optional `poster` path |
| Link preview | `{ link: 'https://example.org', title: '…', text: '…' }` |
| Code | `{ code: '…', language: 'JavaScript' }`; basic JavaScript highlighting, plain text for other languages |
| Note, tip, warning or takeaway | `{ callout: 'Note', text: '…' }` |
| List | `{ list: ['…', '…'] }`; add `ordered: true` or `checklist: true` |
| Table | `{ table: [['Column A', 'Column B'], ['Value A', 'Value B']] }` |
| Workflow | `{ flow: ['First step', 'Next step'] }` |
