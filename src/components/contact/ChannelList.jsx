import { profile } from '../../data/profile.js';
import { resume } from '../../data/resume.js';
import '../resume/ResumeTerminalLink.css';
import BrandIcon from '../ui/BrandIcon.jsx';
import Button from '../ui/Button.jsx';
import CopyEmailButton from '../ui/CopyEmailButton.jsx';
import './ChannelList.css';

/**
 * ChannelList — the ways to get in touch: email first, then the resume
 * download (file details in src/data/resume.js), then each social link.
 *
 * @param {string} subject Optional email subject line to pre-fill.
 * @param {node} children Optional controls shown below the email actions.
 *
 * The email address and the social links come from src/data/profile.js.
 * To add a channel (for example X or a blog), add it to `profile.links`.
 */
export default function ChannelList({ subject, children }) {
  // A mailto: link opens the visitor's mail app with the fields filled in.
  // encodeURIComponent makes spaces and symbols safe inside a URL.
  const encodedSubject = subject ? encodeURIComponent(subject) : '';
  const mailto = `mailto:${profile.email}` + (encodedSubject ? `?subject=${encodedSubject}` : '');

  // mailto: needs a mail app. Many people only use Gmail in the browser,
  // so we also offer Gmail's compose window with the same fields filled in.
  const gmail =
    'https://mail.google.com/mail/?view=cm&fs=1' +
    `&to=${encodeURIComponent(profile.email)}` + (encodedSubject ? `&su=${encodedSubject}` : '');

  return (
    <ul className="channel-list">
      {/* Email row: address plus three actions. */}
      <li className="channel-list__item">
        <div className="channel-list__row">
          <div>
            <small className="channel-list__label">Email</small>
            <span className="channel-list__value">{profile.email}</span>
          </div>
          <div className="channel-list__actions">
            <Button href={mailto} variant="hot" size="sm">
              Email me
            </Button>
            <CopyEmailButton label="Copy address" variant="default" size="sm" />
            <Button href={gmail} size="sm" variant="ghost">
              Open in Gmail
            </Button>
          </div>
        </div>
        {children}
      </li>

      {/* Resume row, styled as a shell command to match the Home page link. */}
      <li className="channel-list__item">
        <a
          className="channel-list__row channel-list__row--link resume-term-row"
          href={resume.file}
          download={resume.downloadName}
          aria-label={`Download my resume (PDF, ${resume.pages} pages, updated ${resume.updated})`}
        >
          <span className="resume-term-row__cmd" aria-hidden="true">
            <span className="resume-term__path">~/akif $</span>
            <span className="channel-list__value">get resume.pdf</span>
            <span className="resume-term__caret" />
          </span>
          <small className="resume-term-row__meta" aria-hidden="true">
            PDF · {resume.pages} pages · {resume.updated}
          </small>
        </a>
      </li>

      {/* One row per social link: logo and name. The whole row is clickable. */}
      {profile.links.map((link) => (
        <li key={link.url} className="channel-list__item">
          <a
            className="channel-list__row channel-list__row--link"
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label}: ${link.display} (opens in a new tab)`}
          >
            <span className="channel-list__brand">
              <BrandIcon name={link.icon} />
              <span className="channel-list__value">{link.label}</span>
            </span>
            <span className="channel-list__arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
