import { useEffect, useState } from 'react';
import { isMuted, setMuted, subscribeMuted } from '../../utils/audio.js';
import { site } from '../../data/site.js';

/** 사운드 켜기/끄기 버튼. */
export default function SoundToggle({ className = '' }) {
  const [muted, setState] = useState(isMuted());
  useEffect(() => subscribeMuted(setState), []);
  return (
    <button
      type="button"
      className={`sound-toggle ${muted ? 'is-off' : ''} ${className}`}
      onClick={(e) => {
        e.stopPropagation();
        setMuted(!muted);
      }}
      aria-pressed={!muted}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
    >
      <span className="sound-icon" aria-hidden>
        <i />
        <i />
        <i />
      </span>
      {muted ? site.ui.soundOff : site.ui.sound}
    </button>
  );
}
