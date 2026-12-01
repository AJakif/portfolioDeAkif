import { useEffect } from 'react';

import useReducedMotion from '../../hooks/useReducedMotion.js';
import useSoundEnabled from '../../hooks/useSoundEnabled.js';
import { unlockWipeSound } from '../../lib/wipeSound.js';
import './SoundToggle.css';

/**
 * SoundToggle — a speaker button that turns the page-change sound on or off.
 *
 * The sound belongs to the wipe animation, so visitors who asked for
 * reduced motion (no wipe) don't see the button at all.
 */
export default function SoundToggle() {
  const [on, setOn] = useSoundEnabled();
  const reducedMotion = useReducedMotion();

  // Some browsers (Safari on iPhone) only start audio during a tap or key
  // press. While sound is on, wake the audio engine on each one, so it is
  // ready when the menu click starts a wipe.
  useEffect(() => {
    if (!on) return undefined;
    window.addEventListener('pointerdown', unlockWipeSound, true);
    window.addEventListener('keydown', unlockWipeSound, true);
    return () => {
      window.removeEventListener('pointerdown', unlockWipeSound, true);
      window.removeEventListener('keydown', unlockWipeSound, true);
    };
  }, [on]);

  if (reducedMotion) return null;

  function handleClick() {
    const next = !on;
    setOn(next);
    if (next) unlockWipeSound(); // this click counts as the tap browsers ask for
  }

  return (
    <button
      type="button"
      className="sound-toggle"
      aria-pressed={on}
      aria-label="Page change sound"
      title={on ? 'Sound on' : 'Sound off'}
      onClick={handleClick}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path className="sound-toggle__speaker" d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" />
        {on ? (
          <>
            <path d="M15.5 9.5a3.5 3.5 0 0 1 0 5" />
            <path d="M18 7a7 7 0 0 1 0 10" />
          </>
        ) : (
          <path d="M16 9.5l5 5M21 9.5l-5 5" />
        )}
      </svg>
    </button>
  );
}
