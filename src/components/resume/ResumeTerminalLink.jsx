import { resume } from '../../data/resume.js';
import './ResumeTerminalLink.css';

/**
 * ResumeTerminalLink — downloads the resume, styled as a command line:
 *   ~/akif $ get resume.pdf▌
 * The cursor blinks; on hover it turns apricot and the cursor "runs".
 *
 * The file and its details come from src/data/resume.js.
 */
export default function ResumeTerminalLink({ className = '' }) {
  return (
    <a
      className={`resume-term ${className}`}
      href={resume.file}
      download={resume.downloadName}
      aria-label={`Download my resume (PDF, ${resume.pages} pages)`}
    >
      <span className="resume-term__path" aria-hidden="true">~/akif $</span>
      <span aria-hidden="true">get resume.pdf</span>
      <span className="resume-term__caret" aria-hidden="true" />
    </a>
  );
}
