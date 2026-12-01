import { kanaInitialGloss, profile } from '../../data/profile.js';
import Tooltip from '../ui/Tooltip.jsx';
import './ProfileCard.css';

/**
 * ProfileCard — the gradient-bordered "character sheet" on the About page.
 *
 * @param {{ label: string, value: string }[]} rows
 *        From `profileRows` in src/data/about.js.
 *
 * The name, title, photo, avatar character and its tooltip text come from
 * src/data/profile.js.
 *
 * The photo is a tilted "sticker" that hangs over the card's top-right edge,
 * ringed with the same gradient as the card border. The katakana tile is
 * stuck on its bottom-right corner; hovering it explains the character.
 * To change the photo, replace /public/akif.webp and /public/akif.jpg
 * (square, ~384x384).
 */
export default function ProfileCard({ rows }) {
  return (
    <aside className="profile-card" aria-label="Profile card">
      <div className="profile-card__sticker">
        <picture className="profile-card__photo">
          <source srcSet={profile.photo.webp} type="image/webp" />
          <img src={profile.photo.jpg} alt={profile.photo.alt} width="384" height="384" decoding="async" />
        </picture>

        {/* plain: no dotted underline, because the trigger is a shape. */}
        <span className="profile-card__badge">
          <Tooltip {...kanaInitialGloss} align="end" plain>
            <span className="profile-card__avatar" lang="ja">{profile.kanaInitial}</span>
          </Tooltip>
        </span>
      </div>

      {/* The outer element is the gradient border; this inner one is the card. */}
      <div className="profile-card__inner">
        <div className="profile-card__top">
          {/* Same glitch as the Home hero name (src/styles/glitch.css). */}
          <h2 className="profile-card__name glitch" data-text={profile.name}>
            {profile.name}
          </h2>
          <p className="profile-card__role">{profile.title}</p>
        </div>

        <dl className="profile-card__rows">
          {rows.map((row) => (
            <div key={row.label} className="profile-card__row">
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </aside>
  );
}
