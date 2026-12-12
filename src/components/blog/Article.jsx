/** Article reader. Series and related links come from the same posts as the index. */
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profile } from '../../data/profile.js';
import { SITE_URL } from '../../data/seo.js';
import { Block, Copy, Picture } from './Blocks.jsx';
import BlogMeta from './BlogMeta.jsx';
import './Article.css';

function Series({ post, series }) {
  const part = series.indexOf(post);
  return (
    <details className="series">
      <summary>
        Part {part + 1} of {series.length} · {post.series}
      </summary>
      <nav aria-label="Series chapters">
        {series.map((p, i) => (
          <Link key={p.id} to={`/blog/${p.id}`} aria-current={p === post ? 'page' : undefined}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            {p.title}
            {p === post && <small>Current</small>}
          </Link>
        ))}
      </nav>
    </details>
  );
}

function Share({ post }) {
  const url = post.previewUrl || `${SITE_URL}/blog/${post.id}`;
  const [open, setOpen] = useState(false);
  return (
    <div
      className="share"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button className="btn btn--ghost btn--sm" aria-expanded={open} onClick={() => setOpen(!open)}>
        Share
      </button>
      <Copy text={url} />
      {open && (
        <div className="share-menu">
          <a href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(url)}`}>
            Email
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          {post.previewUrl && <small>Preview links open locally.</small>}
        </div>
      )}
    </div>
  );
}

function BackToTop() {
  const { state } = useLocation();
  return (
    <Link
      className="back-top"
      to="."
      state={state}
      onClick={() => {
        window.scrollTo(0, 0);
        document.querySelector('h1').focus({ preventScroll: true });
      }}
    >
      Back to top
    </Link>
  );
}

function FollowUp({ post, posts, series, base }) {
  const multipart = series.length > 1;
  const list = multipart ? series : posts;
  const index = list.indexOf(post);
  const related = posts
    .filter((p) => p !== post && ![list[index - 1], list[index + 1]].includes(p))
    .sort((a, b) => Number(b.topic === post.topic) - Number(a.topic === post.topic))
    .slice(0, 2);
  return (
    <footer className="follow">
      <div className="pager">
        {[-1, 1].map((step) => {
          const p = list[index + step];
          if (!p) return null;
          return (
            <Link className="next" key={p.id} to={`/blog/${p.id}`}>
              <span className="tag">
                {step === 1 ? 'Next' : 'Previous'} {multipart ? 'part' : 'article'}
              </span>
              <strong>{p.title} ↗</strong>
            </Link>
          );
        })}
      </div>
      {related.length > 0 && <h2>Related articles</h2>}
      <div className="pager">
        {related.map((p) => (
          <Link className="next" to={`/blog/${p.id}`} key={p.id}>
            {p.cover ? <img className="cover" src={p.cover.src} alt={p.cover.alt} /> : p.illustration}
            <strong>{p.title} ↗</strong>
          </Link>
        ))}
      </div>
      <div className="actions">
        <Link to={base}>Back to blog</Link>
        <BackToTop />
      </div>
    </footer>
  );
}

export default function Article({ posts, post, avatar = profile.photo.webp }) {
  const bar = useRef(null);
  const body = useRef(null);
  const [active, setActive] = useState(0);
  const numbered = post.numbered !== false;
  const sectionNumber = (i) => String(i + 1).padStart(2, '0');
  const { hash, state } = useLocation();
  const base = `/blog${state?.search || ''}`;
  const series = post.series
    ? posts.filter((p) => p.series === post.series).sort((a, b) => a.part - b.part)
    : [];
  const multipart = series.length > 1;
  useEffect(() => {
    if (!hash) return;
    const heading = document.getElementById(hash.slice(1));
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView();
  }, [hash]);
  useEffect(() => {
    const headings = [...body.current.querySelectorAll('section h2')];
    function track() {
      const end = body.current.getBoundingClientRect().bottom + scrollY - innerHeight;
      bar.current.style.transform = `scaleX(${Math.min(1, scrollY / Math.max(1, end))})`;
      setActive(
        Math.max(
          0,
          headings.findLastIndex((el) => el.getBoundingClientRect().top <= 160)
        )
      );
    }
    const observer = new ResizeObserver(track);
    observer.observe(body.current.closest('article'));
    track();
    addEventListener('scroll', track);
    addEventListener('resize', track);
    return () => {
      observer.disconnect();
      removeEventListener('scroll', track);
      removeEventListener('resize', track);
    };
  }, [post]);
  const contents = (
    <nav className="contents" aria-label="On this page">
      {post.sections.map(([name], i) => (
        <Link
          key={i}
          to={`#section-${i + 1}`}
          state={state}
          aria-current={active === i ? 'location' : undefined}
          onClick={() => {
            if (hash === `#section-${i + 1}`)
              document.getElementById(`section-${i + 1}`).scrollIntoView();
          }}
        >
          {numbered && <small>{sectionNumber(i)}</small>}
          {name}
        </Link>
      ))}
    </nav>
  );
  return (
    <article>
      <div ref={bar} className="progress" />
      <div className="actions">
        <Link to={base}>Back to blog</Link>
        <Share post={post} />
      </div>
      <div className="mast">
        <div className="headline">
          <span className="tag">
            ◆ {post.topic}
            {multipart && ` · Part ${series.indexOf(post) + 1} of ${series.length}`}
          </span>
          <h1 tabIndex={-1}>{post.title}</h1>
          <p>{post.intro}</p>
          <div className="byline">
            <img src={avatar} alt="" />
            <strong>{profile.name}</strong>
            <BlogMeta post={post} />
            {post.updated && <span className="meta">Updated {post.updated}</span>}
          </div>
        </div>
        {(post.cover || post.illustration) && (
          <div className="hero-media">
            {post.cover ? <Picture image={post.cover} /> : post.illustration}
          </div>
        )}
      </div>
      <div className="reading">
        <aside className="rail">
          <strong>On this page</strong>
          {contents}
          <Share post={post} />
          <BackToTop />
        </aside>
        <div className="column">
          {multipart && <Series post={post} series={series} />}
          <details className="outline">
            <summary>On this page</summary>
            {contents}
          </details>
          <div className="prose" ref={body}>
            {post.sections.map(([name, ...blocks], i) => (
              <section key={i}>
                <h2 tabIndex={-1} id={`section-${i + 1}`}>
                  {numbered && <span className="section-number">{sectionNumber(i)}</span>}
                  <Link to={`#section-${i + 1}`} state={state}>
                    {name}
                    <span aria-hidden="true"> #</span>
                  </Link>
                </h2>
                {blocks.map((block, j) => (
                  <Block key={j} block={block} />
                ))}
              </section>
            ))}
          </div>
          <FollowUp post={post} posts={posts} series={series} base={base} />
        </div>
      </div>
    </article>
  );
}
