/**
 * seo.js — the title and description of every page, for search engines.
 *
 * This one list drives three things:
 *   1. The browser tab title while someone browses the site
 *      (src/hooks/useDocumentMeta.js).
 *   2. A real HTML file per page at build time, so Google sees each
 *      page with its own title, description and preview card
 *      (scripts/prerender.js).
 *   3. sitemap.xml, robots.txt and llms.txt (also scripts/prerender.js).
 *
 * Project pages (/work/<id>) and blog posts (/blog/<id>) are added
 * automatically from projects.js and blogs.js.
 * When you add a new page to src/App.jsx, add it to `staticPages` too.
 */
import { projects } from './projects.js';
import { blogs, blogIntro } from './blogs.js';

export const SITE_URL = 'https://ajakif.dev';
export const SITE_NAME = 'Ahmed Jahin Akif Portfolio';

/** Used when a page has no description of its own. */
export const DEFAULT_DESCRIPTION =
  'Ahmed Jahin Akif is an AI and full-stack engineer in Dhaka who builds AI features, web apps, and the cloud services that keep them running.';

/**
 *   path        : the URL path
 *   title       : browser tab and search result title
 *   description : the snippet under the title in search results
 *   canonical   : (optional) the main URL, when this page is an alias of another
 *   sitemap     : false = keep out of sitemap.xml (e.g. redirects)
 *   image       : (optional) { src, alt } preview card replacing the site-wide one
 *   modified    : (optional) ISO date (YYYY-MM-DD), the sitemap's <lastmod>
 *
 * Blog posts also carry, for the article tags and BlogPosting data:
 *   type        : 'article'
 *   headline    : the post title on its own
 *   published   : ISO date of publication
 *   section     : the post's topic
 */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * A blog date as written in blogs.js ('Dec 13, 2026') turned into an ISO
 * date ('2026-12-13'). Parsed by hand, so no time zone can shift the day.
 * Any other format throws, so a typo fails the build instead of shipping.
 */
function isoDate(text) {
  const match = /^([A-Z][a-z]{2}) (\d{1,2}), (\d{4})$/.exec(text || '');
  const month = match && MONTHS.indexOf(match[1]) + 1;
  const day = match && Number(match[2]);
  if (!month || day < 1 || day > 31) {
    throw new Error(`seo.js: blog date "${text}" must look like "Dec 13, 2026"`);
  }
  return `${match[3]}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

const postPages = blogs.map((post) => ({
  path: `/blog/${post.id}`,
  title: `${post.title} — Ahmed Jahin Akif`,
  description: post.intro,
  // The post's own preview card, when it has one (1200×630 PNG or JPG).
  image: post.social && { src: post.social, alt: post.cover?.alt || post.title },
  type: 'article',
  headline: post.title,
  published: isoDate(post.date),
  modified: isoDate(post.updated || post.date),
  section: post.topic,
}));

/** The newest post date, for the blog index's <lastmod>. */
const blogModified = postPages.map((page) => page.modified).sort().at(-1);

const staticPages = [
  {
    path: '/',
    title: 'Ahmed Jahin Akif — AI & Full-Stack Engineer',
    description: DEFAULT_DESCRIPTION,
  },
  {
    path: '/work',
    title: 'Work — Ahmed Jahin Akif',
    description:
      'AI and full-stack projects by Ahmed Jahin Akif: Hire-a-Mind, ELX Chatbot, GuildForge and Pencil, with what each does and what he built, plus freelance client websites.',
  },
  {
    path: '/background',
    title: 'Experience — Ahmed Jahin Akif',
    description: 'Work history, skills and education of Ahmed Jahin Akif, AI and full-stack engineer.',
    canonical: '/background/experience',
    sitemap: false,
  },
  {
    path: '/background/experience',
    title: 'Work History — Ahmed Jahin Akif',
    description:
      'Ahmed Jahin Akif’s work history: AI Engineer at Inument, Software Engineer at Echologyx, plus talks, leadership and volunteering.',
  },
  {
    path: '/background/skills',
    title: 'Skills — Ahmed Jahin Akif',
    description:
      'Skills of Ahmed Jahin Akif: AI workflows with LangGraph and MCP, React and FastAPI web apps, search and retrieval, AWS and Terraform, and AI evaluation.',
  },
  {
    path: '/background/education',
    title: 'Education — Ahmed Jahin Akif',
    description:
      'Ahmed Jahin Akif studied Computer Science and Engineering with a Data Science major at AIUB, and is researching Bangla language models.',
  },
  {
    path: '/blog',
    title: 'Blog — Ahmed Jahin Akif',
    description: blogIntro,
    modified: blogModified,
  },
  {
    path: '/about',
    title: 'About — Ahmed Jahin Akif',
    description:
      'About Ahmed Jahin Akif: from business web apps and a Mars rover team to AI engineering, plus street photography and pencil sketching.',
  },
  {
    path: '/contact',
    title: 'Contact — Ahmed Jahin Akif',
    description:
      'Get in touch with Ahmed Jahin Akif about an AI or full-stack role, research, a talk, or a photo walk. Based in Dhaka, Bangladesh.',
  },
];

const projectPages = projects.map((project) => ({
  path: `/work/${project.id}`,
  title: `${project.name} — ${project.kind} | Ahmed Jahin Akif`,
  description: project.summary,
}));

/** Every page on the site. */
export const pages = [
  ...staticPages,
  ...projectPages,
  ...postPages,
];

/** The metadata for a path, falling back to the home page's. */
export function pageMeta(pathname) {
  const path = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  const page = pages.find((p) => p.path === path) || pages[0];
  return {
    ...page,
    url: SITE_URL + (page.canonical || page.path),
  };
}
