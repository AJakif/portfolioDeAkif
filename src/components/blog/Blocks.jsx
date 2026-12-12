/** Rich content blocks and media controls for sections in src/data/blogs.js. */
import { useRef, useState } from 'react';
import useCopyToClipboard from '../../hooks/useCopyToClipboard.js';
import Button from '../ui/Button.jsx';

export function Copy({ text, label = 'Copy link' }) {
  const [copied, copy] = useCopyToClipboard();
  async function handleCopy() {
    if (!(await copy(text))) window.prompt('Copy this text', text);
  }
  return (
    <Button variant="ghost" size="sm" onClick={handleCopy} aria-live="polite">
      {copied ? 'Copied' : label}
    </Button>
  );
}

export function Picture({ image: { src, alt } }) {
  const dialog = useRef(null);
  return (
    <>
      <button
        className="picture"
        aria-label={`Enlarge: ${alt}`}
        onClick={() => dialog.current.showModal()}
      >
        <img src={src} alt={alt} />
      </button>
      <dialog ref={dialog} aria-label={alt} onClick={() => dialog.current.close()}>
        <img src={src} alt={alt} />
        <button className="btn btn--sm">Close</button>
      </dialog>
    </>
  );
}

function Gallery({ images, title }) {
  const [start, setStart] = useState(0);
  const move = (step) => setStart((start + step + images.length) % images.length);
  return (
    <figure>
      <div className="tools">
        <strong>{title || 'Gallery'}</strong>
        <span aria-live="polite">
          {start + 1} / {images.length}
        </span>
        <button className="btn btn--sm" aria-label="Previous image" onClick={() => move(-1)}>
          ←
        </button>
        <button className="btn btn--sm" aria-label="Next image" onClick={() => move(1)}>
          →
        </button>
      </div>
      <div className="pictures">
        {[0, 1].map((i) => (
          <Picture key={i} image={images[(start + i) % images.length]} />
        ))}
      </div>
      <figcaption>{images[start].alt}</figcaption>
    </figure>
  );
}

function Video({ block }) {
  const [playing, setPlaying] = useState(false);
  const url = `https://www.youtube.com/watch?v=${block.video}`;
  const poster = block.poster || `https://i.ytimg.com/vi/${block.video}/hqdefault.jpg`;
  return (
    <figure className="film">
      {block.external ? (
        <a className="picture" href={url} target="_blank" rel="noreferrer">
          <img src={poster} alt="" />
          <span className="btn btn--hot">Watch on YouTube</span>
        </a>
      ) : playing ? (
        <iframe
          title={block.title}
          src={`https://www.youtube-nocookie.com/embed/${block.video}?autoplay=1`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button className="picture" onClick={() => setPlaying(true)}>
          <img src={poster} alt="" />
          <span className="btn btn--hot">Play video</span>
        </button>
      )}
      <figcaption>
        <strong>{block.title}</strong>
        {block.author && ` · ${block.author}`} ·{' '}
        <a target="_blank" rel="noreferrer" href={url}>
          Watch on YouTube
        </a>
      </figcaption>
    </figure>
  );
}

function Inline({ text }) {
  return text.split(/(\[[^\]]+\]\(https?:\/\/[^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).map((s, i) => {
    if (i % 2 === 0) return s;
    if (s.startsWith('**')) return <strong key={i}>{s.slice(2, -2)}</strong>;
    if (s.startsWith('*')) return <em key={i}>{s.slice(1, -1)}</em>;
    if (s.startsWith('`')) return <code key={i}>{s.slice(1, -1)}</code>;
    const [label, url] = s.slice(1, -1).split('](');
    return (
      <a key={i} href={url} target="_blank" rel="noreferrer">
        {label}
      </a>
    );
  });
}

export function Block({ block: b }) {
  if (typeof b === 'string')
    return (
      <p>
        <Inline text={b} />
      </p>
    );
  if (b.heading) return <h3>{b.heading}</h3>;
  if (b.divider) return <hr />;
  if (b.pictures)
    return (
      <figure className={b.wide ? 'wide' : ''}>
        <div className="pictures">
          {b.pictures.map((image, i) => (
            <Picture image={image} key={i} />
          ))}
        </div>
        {b.caption && <figcaption>{b.caption}</figcaption>}
      </figure>
    );
  if (b.gallery) return <Gallery images={b.gallery} title={b.title} />;
  if (b.video) return <Video block={b} />;
  if (b.quote)
    return (
      <figure className="pull">
        <blockquote>“{b.quote}”</blockquote>
        <figcaption>{b.credit}</figcaption>
      </figure>
    );
  if (b.callout)
    return (
      <aside className="callout">
        <strong>{b.callout}</strong>
        {b.text}
      </aside>
    );
  if (b.flow)
    return (
      <ol className="flow">
        {b.flow.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
    );
  if (b.code)
    return (
      <div className="snippet">
        <div className="tools">
          <strong>{b.language || 'JavaScript'}</strong>
          <Copy text={b.code} label="Copy code" />
        </div>
        <pre>
          <code>
            {b.language && b.language !== 'JavaScript'
              ? b.code
              : b.code.split(/('[^']*'|\b(?:function|return|if|const)\b)/g).map((s, i) =>
                  i % 2 ? (
                    <span key={i} className={s.startsWith("'") ? 'string' : 'keyword'}>
                      {s}
                    </span>
                  ) : (
                    s
                  )
                )}
          </code>
        </pre>
      </div>
    );
  if (b.list) {
    const List = b.ordered ? 'ol' : 'ul';
    return (
      <List className={b.checklist ? 'checklist' : 'points'}>
        {b.list.map((item, i) => (
          <li key={i}>
            {b.checklist ? (
              <label>
                <input type="checkbox" />
                {item}
              </label>
            ) : (
              <Inline text={item} />
            )}
          </li>
        ))}
      </List>
    );
  }
  if (b.table)
    return (
      <div className="data-table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              {b.table[0].map((cell, i) => (
                <th key={i} scope="col">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.table.slice(1).map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  if (b.link)
    return (
      <a className="bookmark" href={b.link} target="_blank" rel="noreferrer">
        <small>{b.link.startsWith('/') ? 'Portfolio' : new URL(b.link).hostname}</small>
        <strong>{b.title} ↗</strong>
        {b.text}
      </a>
    );
}
