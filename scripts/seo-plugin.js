/**
 * seo-plugin.js — a Vite plugin that runs after `npm run build`.
 *
 * It writes these files into dist/:
 *
 *   <page>.html   One HTML file per page (work.html, about.html,
 *                 work/querio.html, ...). GitHub Pages serves /about from
 *                 about.html with a 200 status. Without these files, every
 *                 page except the home page answered with 404.html, and
 *                 search engines skip 404 pages. Each file gets its own
 *                 title, description, canonical URL and preview card tags.
 *
 *   sitemap.xml   The list of pages for search engines. Nothing on the
 *                 site links to it; robots.txt points crawlers at it.
 *
 *   robots.txt    Lets every crawler in and says where the sitemap is.
 *
 *   llms.txt      A plain-text summary of the site for AI assistants
 *                 (https://llmstxt.org).
 *
 * The page list lives in src/data/seo.js; the content comes from src/data/.
 */
import fs from 'node:fs';
import path from 'node:path';

import { SITE_URL, pages } from '../src/data/seo.js';
import { profile, facts } from '../src/data/profile.js';
import { projects, upcomingProjects } from '../src/data/projects.js';
import { jobs, talks } from '../src/data/experience.js';
import { schools, research } from '../src/data/education.js';
import { skillGroups } from '../src/data/skills.js';
import { story, achievements } from '../src/data/about.js';
import { resume } from '../src/data/resume.js';

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Swap the page-specific values into a copy of the built index.html. */
function renderPage(template, page) {
  const url = SITE_URL + (page.canonical || page.path);
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);

  const replacements = [
    [/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`],
    [/(<meta\s+name="description"\s+content=")[\s\S]*?(")/, `$1${description}$2`],
    [/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`],
    [/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`],
    [/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${title}$2`],
    [/(<meta\s+property="og:description"\s+content=")[\s\S]*?(")/, `$1${description}$2`],
    [/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${title}$2`],
    [/(<meta\s+name="twitter:description"\s+content=")[\s\S]*?(")/, `$1${description}$2`],
  ];

  return replacements.reduce((html, [pattern, value]) => {
    if (!pattern.test(html)) throw new Error(`seo-plugin: index.html is missing ${pattern}`);
    return html.replace(pattern, value);
  }, template);
}

function sitemapXml() {
  const urls = pages
    .filter((page) => page.sitemap !== false)
    .map((page) => `  <url>\n    <loc>${SITE_URL}${page.path}</loc>\n  </url>`)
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

export default function seoPlugin() {
  let outDir = 'dist';

  return {
    name: 'seo-files',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      const write = (file, content) => {
        const target = path.join(outDir, file);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, content);
      };

      pages.forEach((page) => {
        const html = renderPage(template, page);
        write(page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`, html);
      });
      write('sitemap.xml', sitemapXml());
      write('robots.txt', robotsTxt());
      write('llms.txt', llmsTxt());
    },
  };
}
