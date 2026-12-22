import { useEffect, useState } from 'react';
import { isMuted, setMuted, subscribeMuted } from '../../utils/audio.js';
import { site } from '../../data/site.js';

/**
 * 소리 켜기·끄기 버튼. 버튼 글자는 site.js 의 ui.sound, ui.soundOff 에서 바꿉니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 */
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
    >
      {muted ? site.ui.soundOff : site.ui.sound}
    </button>
  );
}
