import { useCallback } from 'react';
import { scenes, storyStart, initialVariables } from '../data/story.js';
import { site } from '../data/site.js';
import { useTransition } from '../hooks/useTransition.js';
import { unlockEnding } from '../utils/storage.js';
import VisualNovelPlayer from '../components/dialogue/VisualNovelPlayer.jsx';
import SoundToggle from '../components/common/SoundToggle.jsx';

/** 스토리 화면 — 내용은 전부 data/story.js 에서 읽어 옵니다. */
export default function StoryPage() {
  const { navigate } = useTransition();

  const handleEnd = useCallback(
    (result) => {
      if (result.type === 'ending') {
        unlockEnding(result.id);
        navigate('ending', result.id);
      } else {
        navigate('endings');
      }
    },
    [navigate],
  );

  return (
    <main className="story-page">
      <VisualNovelPlayer
        scenes={scenes}
        start={storyStart}
        initialVariables={initialVariables}
        onEnd={handleEnd}
        toolbarExtra={
          <>
            <button type="button" className="ui-text-button" onClick={() => navigate('title')}>
              {site.ui.home}
            </button>
            <SoundToggle />
          </>
        }
      />
    </main>
  );
}
