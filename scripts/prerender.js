/**
 * prerender.js — the last step of `npm run build`.
 *
 * By the time this runs, Vite has built the site into dist/ and a
 * server copy of the app into dist-ssr/ (see "build" in package.json).
 * This script writes into dist/:
 *
 *   <page>.html   One HTML file per page (work.html, about.html,
 *                 work/guildforge.html, ...), with the page's content already
 *                 inside, so search engines and AI crawlers can read it
 *                 without running JavaScript. Each file also gets its own
 *                 title, description, canonical URL and preview card tags.
 *                 GitHub Pages serves /about from about.html with a 200
 *                 status; without these files every page except the home
 *                 page answered with 404.html, which search engines skip.
 *                 Blog posts also get og:type "article", article:* date
 *                 tags and BlogPosting structured data.
 *
 *   sitemap.xml   The list of pages for search engines. Nothing on the
 *                 site links to it; robots.txt points crawlers at it.
 *                 Pages with a `modified` date get a <lastmod>.
 *
 *   robots.txt    Lets every crawler in and says where the sitemap is.
 *
 *   llms.txt      A plain-text summary of the site for AI assistants
 *                 (https://llmstxt.org).
 *
 * The page list lives in src/data/seo.js; the content comes from src/data/.
 * dist-ssr/ is deleted at the end; it is only needed during the build.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { SITE_URL, pages } from '../src/data/seo.js';
import { profile, facts } from '../src/data/profile.js';
import { freelanceProjects, projects, upcomingProjects } from '../src/data/projects.js';
import { jobs, talks } from '../src/data/experience.js';
import { schools, research } from '../src/data/education.js';
import { skillGroups } from '../src/data/skills.js';
import { story, achievements } from '../src/data/about.js';
import { resume } from '../src/data/resume.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Structured data for a blog post, so search results can show its date
 * and author. The author matches the Person block in index.html.
 */
function blogPostingJson(page, url) {
  const author = { '@type': 'Person', name: 'Ahmed Jahin Akif', url: `${SITE_URL}/` };
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: page.headline,
    description: page.description,
    datePublished: page.published,
    dateModified: page.modified,
    author,
    publisher: author,
    // Google needs a raster image; covers may be SVG, so use the preview card.
    image: SITE_URL + (page.image?.src || '/og-image.png'),
    mainEntityOfPage: url,
    articleSection: page.section,
    inLanguage: 'en',
  };
  // Escape "<" so no post text can close the script tag early.
  const json = JSON.stringify(data, null, 2).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">\n${json}\n    </script>`;
}

/** Fill a copy of the built index.html with one page's metadata and content. */
function renderPage(template, page, appHtml) {
  const url = SITE_URL + (page.canonical || page.path);
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);

  // Pages that are only an alias of another (e.g. /background) get no
  // content: the browser redirects them as soon as it loads.
  const rootDiv = appHtml
    ? `<div id="root" data-path="${page.path}">${appHtml}</div>`
    : '<div id="root"></div>';

  // Each pattern captures the text before and after the value it replaces.
  const replacements = [
    [/(<title>)[\s\S]*?(<\/title>)/, title],
    [/(<meta\s+name="description"\s+content=")[\s\S]*?(")/, description],
    [/(<link\s+rel="canonical"\s+href=")[^"]*(")/, url],
    [/(<meta\s+property="og:url"\s+content=")[^"]*(")/, url],
    [/(<meta\s+property="og:title"\s+content=")[^"]*(")/, title],
    [/(<meta\s+property="og:description"\s+content=")[\s\S]*?(")/, description],
    [/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, title],
    [/(<meta\s+name="twitter:description"\s+content=")[\s\S]*?(")/, description],
    [/()<div id="root"><\/div>()/, rootDiv],
  ];

  // Pages with their own preview image replace the site-wide one.
  if (page.image) {
    const image = escapeHtml(SITE_URL + page.image.src);
    const alt = escapeHtml(page.image.alt);
    replacements.push(
      [/(<meta\s+property="og:image"\s+content=")[^"]*(")/, image],
      [/(<meta\s+property="og:image:alt"\s+content=")[^"]*(")/, alt],
      [/(<meta\s+name="twitter:image"\s+content=")[^"]*(")/, image],
      [/(<meta\s+name="twitter:image:alt"\s+content=")[^"]*(")/, alt]
    );
  }

  // Blog posts are articles: their own og:type, dates and BlogPosting data.
  if (page.type === 'article') {
    const articleTags = [
      '<meta property="og:type" content="article" />',
      `<meta property="article:published_time" content="${page.published}" />`,
      `<meta property="article:modified_time" content="${page.modified}" />`,
      `<meta property="article:author" content="${SITE_URL}/about" />`,
      `<meta property="article:section" content="${escapeHtml(page.section)}" />`,
    ].join('\n    ');
    replacements.push(
      [/()<meta\s+property="og:type"\s+content="website"\s*\/?>()/, articleTags],
      [/()<\/head>()/, `${blogPostingJson(page, url)}\n  </head>`]
    );
  }

  return replacements.reduce((html, [pattern, value]) => {
    if (!pattern.test(html)) throw new Error(`prerender: index.html is missing ${pattern}`);
    // A replacer function, so a "$" in the page content is kept as is.
    return html.replace(pattern, (match, before, after) => before + value + after);
  }, template);
}

function sitemapXml() {
  const urls = pages
    .filter((page) => page.sitemap !== false)
    .map((page) => {
      const lastmod = page.modified ? `\n    <lastmod>${page.modified}</lastmod>` : '';
      return `  <url>\n    <loc>${SITE_URL}${page.path}</loc>${lastmod}\n  </url>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function robotsTxt() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}

function llmsTxt() {
  const lines = [];
  const add = (...text) => lines.push(...text);

  add(`# ${profile.name}`, '');
  add(
    `> ${profile.name} is an ${profile.title} based in ${profile.location}, ` +
      'building AI features (multi-agent systems, voice AI, search and retrieval, MCP servers), ' +
      'the web apps people use, and the cloud services that run them. ' +
      `The site is written in the first person, in ${profile.shortName}'s own words.`,
    ''
  );
  add(...story.map((paragraph) => paragraph + '\n'));

  add('## Pages', '');
  pages
    .filter((page) => page.sitemap !== false && !page.path.startsWith('/work/'))
    .forEach((page) => add(`- [${page.title}](${SITE_URL}${page.path}): ${page.description}`));
  add(`- [Resume (PDF, updated ${resume.updated})](${SITE_URL}${resume.file})`, '');

  add('## Projects', '');
  projects.forEach((project) => {
    add(`- [${project.name}](${SITE_URL}/work/${project.id}): ${project.kind}. ${project.summary}`);
    add(`  - Stack: ${project.stack.join(', ')}`);
    (project.links || []).forEach((link) => add(`  - ${link.label}: ${link.url}`));
  });
  freelanceProjects.forEach((project) =>
    add(`- ${project.url ? `[${project.name}](${project.url})` : project.name} (freelance${project.services ? `: ${project.services.join(', ')}` : ''}): ${project.description}`)
  );
  upcomingProjects.forEach((project) =>
    add(`- ${project.url ? `[${project.name}](${project.url})` : project.name} (upcoming): ${project.description}`)
  );
  add('');

  add('## Experience', '');
  jobs.forEach((job) => add(`- ${job.title}, ${job.org}${job.period ? ` (${job.period})` : ''}: ${job.summary}`));
  talks.forEach((talk) => add(`- Talk: "${talk.title}" at ${talk.event}, hosted by ${talk.host}. ${talk.text}.`));
  add('');

  add('## Skills', '');
  skillGroups.forEach((group) => add(`- ${group.title}: ${group.items.join(', ')}`));
  add('');

  add('## Education and research', '');
  schools.forEach((school) =>
    add(`- ${school.subject}${school.field ? `, ${school.field}` : ''}, ${school.name}${school.period ? ` (${school.period})` : ''}`)
  );
  research.forEach((item) => add(`- ${item.title}: ${item.text}`));
  add('');

  add('## Highlights', '');
  facts.forEach((fact) => add(`- ${fact.value} ${fact.label}`));
  achievements.forEach((item) => add(`- ${item.title}: ${item.text}`));
  add('');

  add('## Contact', '');
  add(`- Email: ${profile.email}`);
  profile.links.forEach((link) => add(`- ${link.label}: ${link.url}`));
  add('');

  return lines.join('\n');
}

const write = (file, content) => {
  const target = path.join(distDir, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
};

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

for (const page of pages) {
  const appHtml = page.canonical ? '' : render(page.path);
  write(page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`, renderPage(template, page, appHtml));
}
write('sitemap.xml', sitemapXml());
write('robots.txt', robotsTxt());
write('llms.txt', llmsTxt());

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerender: wrote ${pages.length} pages, sitemap.xml, robots.txt and llms.txt`);
