import { useCallback, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { endings } from '../data/endings.js';
import { site } from '../data/site.js';
import { paperTheme } from '../data/theme.js';
import { useTransition } from '../hooks/useTransition.js';
import { themeStyle } from '../utils/theme.js';
import VisualNovelPlayer from '../components/dialogue/VisualNovelPlayer.jsx';
import SceneBackground from '../components/effects/SceneBackground.jsx';
import SafeImage from '../components/common/SafeImage.jsx';
import Panel from '../components/common/Panel.jsx';

/**
 * 엔딩 화면. 1) 엔딩 대사를 비주얼 노벨로 재생 → 2) 엔딩 카드(그림 + 제목 + 마무리 글)
 * 어떤 엔딩인지는 주소(#/ending/엔딩id)로 정해집니다. 내용은 data/endings.js
 *
 * @param {{ param: string | null }} props param = 엔딩 id
 */
export default function EndingPage({ param }) {
  const { navigate } = useTransition();
  const ending = endings[param];
  const [phase, setPhase] = useState(ending?.lines?.length ? 'play' : 'card');

  const scenes = useMemo(
    () =>
      ending
        ? {
            ending: {
              title: ending.title,
              chapter: ending.code,
              background: ending.background,
              characters: ending.characters || [],
              bgm: ending.bgm,
              lines: ending.lines || [],
            },
          }
        : {},
    [ending],
  );
  const onEnd = useCallback(() => setPhase('card'), []);
  const commands = useMemo(() => [{ label: site.ui.home, onClick: () => navigate('title') }], [navigate]);

  if (!ending) {
    return (
      <div className="screen ending-screen">
        <Panel title={site.endings.title} pad className="ending-screen__card">
          <p>{site.endings.lockedHint}</p>
          <button type="button" className="cmd" onClick={() => navigate('endings')}>
            {site.endings.toList}
          </button>
        </Panel>
      </div>
    );
  }

  if (phase === 'play') {
    return <VisualNovelPlayer scenes={scenes} start="ending" onEnd={onEnd} commands={commands} theme={ending.theme} statusFields={[]} />;
  }

  const heading = [ending.code, ending.title].filter(Boolean);

  return (
    <div className="screen ending-screen" style={themeStyle(ending.theme)}>
      <Panel title={ending.title} extra={ending.code} className="ending-screen__scene">
        <SceneBackground id={ending.background} />
        <SafeImage src={ending.illustration} className="ending-screen__illust" alt="" />
      </Panel>

      <motion.div
        className="ending-screen__card"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        <Panel theme={paperTheme} pad>
          {heading.length > 1 && <p className="ending-card__code">{ending.code}</p>}
          <h1 className="ending-card__title">{ending.title || ending.code}</h1>
          {ending.subtitle && <p className="ending-card__sub">{ending.subtitle}</p>}
          {ending.epilogue && <p className="ending-card__epilogue">{ending.epilogue}</p>}
          <div className="ending-card__actions">
            <button type="button" className="cmd" onClick={() => navigate('story')}>
              {site.endings.restart}
            </button>
            <button type="button" className="cmd" onClick={() => navigate('endings')}>
              {site.endings.toList}
            </button>
            <button type="button" className="cmd" onClick={() => navigate('title')}>
              {site.endings.toTitle}
            </button>
          </div>
        </Panel>
      </motion.div>
    </div>
  );
}
