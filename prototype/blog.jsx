// Standalone sample content and navigation. The portfolio never imports this file.
import { useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import '../src/styles/tokens.css';
import '../src/styles/global.css';
import '../src/styles/glitch.css';
import '../src/components/layout/Header.css';
import '../src/components/layout/Dock.css';
import { mainNav } from '../src/data/navigation.js';
import { profile, kanaGloss } from '../src/data/profile.js';
import Tooltip from '../src/components/ui/Tooltip.jsx';
import Footer from '../src/components/layout/Footer.jsx';
import NetworkCanvas from '../src/components/home/NetworkCanvas.jsx';
import { Copy } from '../src/components/blog/Blocks.jsx';
import BlogPage from '../src/pages/BlogPage.jsx';
import Cover from './Cover.jsx';
import { articles, series } from './posts.js';
import avatar from '../public/akif.webp';
import studio from './studio.jpg';
import mic from './mic.jpg';
import headphones from './headphones.jpg';
import audio from './audio.jpg';
import talk from './talk.jpg';

const photos = {
  studio: { src: studio, alt: 'A black microphone suspended from a boom arm' },
  mic: { src: mic, alt: 'A recording microphone in a shock mount with a pop filter' },
  headphones: { src: headphones, alt: 'Black over-ear headphones on a yellow background' },
  audio: { src: audio, alt: 'A music room with guitars, a keyboard and a desk by the window' },
};

function sampleBlock(block) {
  if (block.pictures) return { ...block, pictures: block.pictures.map((key) => photos[key]) };
  if (block.gallery) return { title: 'Test setups', gallery: block.gallery.map((key) => photos[key]) };
  if (block.video) return { ...block, poster: talk, external: location.protocol === 'file:' };
  return block;
}

const posts = articles.map((post) => ({
  ...post,
  series: series.includes(post) ? 'Building an AI voice interviewer' : undefined,
  part: series.indexOf(post) + 1,
  cover: photos[post.photo],
  illustration: <Cover id={series.includes(post) ? 'voice' : post.id} />,
  previewUrl: `${location.href.split('#')[0]}#/blog/${post.id}`,
  sections: post.sections.map((section) => section.map(sampleBlock)),
}));

function Header() {
  const site = 'https://ajakif.dev';
  return (
    <header className="header">
      <div className="wrap header__inner">
        <div className="header__brand">
          <a href={site} className="header__brand-name glitch" data-text={profile.shortName}>
            {profile.shortName}
          </a>
          <Tooltip {...kanaGloss} placement="below" align="start">
            <span className="header__brand-kana glitch-kana" lang="ja" data-text={profile.kana}>
              {profile.kana}
            </span>
          </Tooltip>
        </div>
        <nav className="dock" aria-label="Main">
          {mainNav.map(({ label, to }) =>
            to === '/blog' ? (
              <a key={to} className="dock__link active" aria-current="page" href="#/blog">
                {label}
              </a>
            ) : (
              <a key={to} className="dock__link" href={site + to}>
                {label}
              </a>
            )
          )}
        </nav>
        <div className="header__copy">
          <Copy label="Copy email" text={profile.email} />
        </div>
      </div>
    </header>
  );
}

function App() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const post = posts.find((p) => pathname === `/blog/${p.id}`);
    document.title = `${post?.title || 'Blog'} | Akif`;
    window.scrollTo(0, 0);
    document.querySelector('main h1')?.focus({ preventScroll: true });
  }, [pathname]);
  return (
    <>
      <NetworkCanvas variant="ambient" />
      <Header />
      <main>
        <Routes>
          <Route path="/blog/:postId?" element={<BlogPage posts={posts} avatar={avatar} />} />
          <Route path="*" element={<Navigate to="/blog" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

// Keep previously shared comparison links working.
if (!location.hash.startsWith('#/')) {
  const [, , id, section] = location.hash.split('/');
  location.hash = `/blog${id ? `/${id}` : ''}${section ? `#${section}` : ''}`;
}
createRoot(document.getElementById('root')).render(
  <HashRouter>
    <App />
  </HashRouter>
);
