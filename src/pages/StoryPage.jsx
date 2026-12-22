import { useCallback, useMemo } from 'react';
import { scenes, storyStart, initialVariables } from '../data/story.js';
import { site } from '../data/site.js';
import { useTransition } from '../hooks/useTransition.js';
import { unlockEnding } from '../utils/storage.js';
import VisualNovelPlayer from '../components/dialogue/VisualNovelPlayer.jsx';

/** 이야기 화면. 내용은 전부 src/data/story.js 에서 가져옵니다. 이야기가 끝나면 엔딩 화면으로 넘어갑니다. */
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

  const commands = useMemo(() => [{ label: site.ui.home, onClick: () => navigate('title') }], [navigate]);

  return (
    <VisualNovelPlayer
      scenes={scenes}
      start={storyStart}
      initialVariables={initialVariables}
      onEnd={handleEnd}
      commands={commands}
    />
  );
}
