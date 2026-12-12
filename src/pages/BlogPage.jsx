/** Blog index and /blog/:postId. The standalone prototype supplies its own posts. */
import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useParams, useSearchParams } from 'react-router-dom';

import { blogs, blogElsewhere, blogEmpty, blogIntro } from '../data/blogs.js';
import BlogMeta from '../components/blog/BlogMeta.jsx';
import ViewHeader from '../components/ui/ViewHeader.jsx';
import '../components/background/SegmentedNav.css';
import './BlogPage.css';
import Article from '../components/blog/Article.jsx';

function PostCard({ post, featured, seriesSize }) {
  const { search } = useLocation();
  return (
    <Link className={featured ? 'feature' : 'entry'} to={`/blog/${post.id}`} state={{ search }}>
      {post.illustration ||
        (post.cover && <img className="cover" src={post.cover.src} alt={post.cover.alt} />)}
      <div className={featured ? 'lead' : 'summary'}>
        <span className="tag">
          {featured && '◆ Featured · '}
          {post.topic}
          {seriesSize > 1 && ` · ${seriesSize}-part series`}
        </span>
        <h2>{post.title}</h2>
        <p>{post.intro}</p>
        <BlogMeta post={post} />
        {featured && <span className="btn btn--hot">Read article</span>}
      </div>
      {!featured && (
        <span className="arrow" aria-hidden="true">
          ↗
        </span>
      )}
    </Link>
  );
}

function BlogIndex({ posts }) {
  const [params] = useSearchParams();
  // Keep the first card for each series, even when newer parts are featured.
  const seen = new Set();
  const listed = posts.filter(({ series }) => {
    if (!series) return true;
    if (seen.has(series)) return false;
    seen.add(series);
    return true;
  });
  const topics = [...new Set(listed.map((post) => post.topic))];
  // Hydrate the prerendered index before applying a bookmarked filter.
  const [topic, setTopic] = useState(null);
  useEffect(() => setTopic(params.get('topic')), [params]);
  const filter = topics.includes(topic) ? topic : null;
  const visible = filter ? listed.filter((post) => post.topic === filter) : listed.slice(1);
  const first = posts[0];
  const seriesSize = first?.series && posts.filter((p) => p.series === first.series).length;

  return (
    <>
      <ViewHeader title="Blog">
        <p>{blogIntro}</p>
        <a
          className="blog-page__elsewhere"
          href={blogElsewhere.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {blogElsewhere.label} <span aria-hidden="true">↗</span>
        </a>
      </ViewHeader>
      {!first && (
        <section className="blog-page__empty">
          <span aria-hidden="true">◆</span>
          <h2>{blogEmpty.title}</h2>
          <p>{blogEmpty.message}</p>
        </section>
      )}
      {first && !filter && <PostCard post={first} featured seriesSize={seriesSize} />}
      {topics.length > 1 && (
        <nav className="segmented-nav" aria-label="Filter by topic">
          {[null, ...topics].map((topic) => (
            <Link
              key={topic || 'All posts'}
              to={topic ? `/blog?topic=${encodeURIComponent(topic)}` : '/blog'}
              aria-current={topic === filter ? 'true' : undefined}
              className={`segmented-nav__link${topic === filter ? ' active' : ''}`}
            >
              {topic || 'All posts'}
            </Link>
          ))}
        </nav>
      )}
      {visible.length > 0 && (
        <div className="entries">
          {visible.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </>
  );
}

export default function BlogPage({ posts = blogs, avatar }) {
  const { postId } = useParams();
  const post = posts.find((item) => item.id === postId);
  if (postId && !post) return <Navigate to="/blog" replace />;

  return (
    <div className="wrap blog-page">
      {post ? (
        <Article key={post.id} post={post} posts={posts} avatar={avatar} />
      ) : (
        <BlogIndex posts={posts} />
      )}
    </div>
  );
}
