/** Publication date and estimated reading time for a post in src/data/blogs.js. */
export default function BlogMeta({ post }) {
  const words = post.sections
    .flat()
    .flatMap((block) => (typeof block === 'string' ? block : Object.values(block).flat(2)))
    .filter((value) => typeof value === 'string')
    .join(' ')
    .trim()
    .split(/\s+/).length;
  return (
    <span className="meta">
      {post.date} · {Math.ceil(words / 200)} min read
    </span>
  );
}
