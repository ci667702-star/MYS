import { useCallback, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { endings } from '../data/endings.js';
import { site } from '../data/site.js';
import { useTransition } from '../hooks/useTransition.js';
import VisualNovelPlayer from '../components/dialogue/VisualNovelPlayer.jsx';
import OceanBackground from '../components/effects/OceanBackground.jsx';
import SafeImage from '../components/common/SafeImage.jsx';
import Panel from '../components/common/Panel.jsx';

/**
 * 엔딩 화면. 1) 엔딩 대사를 비주얼 노벨로 재생 → 2) 엔딩 카드(일러스트 + 제목 + 에필로그)
 * 어떤 엔딩인지는 주소(#/ending/end01)의 id 로 정해집니다.
 *
 * @param {{ param: string | null }} props param = 엔딩 id
 */
export default function EndingPage({ param }) {
  const { navigate } = useTransition();
  const ending = endings[param];
  const [phase, setPhase] = useState('play');
  const variant = ending?.theme === 'abyss' ? 'abyss' : 'sea';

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
        <Panel title="???" pad className="ending-screen__card">
          <button type="button" className="cmd" onClick={() => navigate('endings')}>
            {site.ui.back}
          </button>
        </Panel>
      </div>
    );
  }

  if (phase === 'play') {
    return <VisualNovelPlayer scenes={scenes} start="ending" onEnd={onEnd} commands={commands} variant={variant} statusFields={[]} />;
  }

  return (
    <div className={`screen ending-screen ending-screen--${variant}`}>
      <Panel title={`${ending.code} — ${ending.title}`} variant={variant} className="ending-screen__scene">
        <OceanBackground id={ending.background} />
        <SafeImage src={ending.illustration} className="ending-screen__illust" alt="" />
      </Panel>

      <motion.div
        className="ending-screen__card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <Panel title={ending.code} variant={variant === 'abyss' ? 'abyss' : 'paper'} pad>
          <motion.h1
            className="ending-card__title"
            initial={{ opacity: 0, letterSpacing: '0.6em' }}
            animate={{ opacity: 1, letterSpacing: '0.12em' }}
            transition={{ delay: 0.9, duration: 1.2 }}
          >
            {ending.title}
          </motion.h1>
          {ending.subtitle && <p className="ending-card__sub">{ending.subtitle}</p>}
          {ending.epilogue && (
            <motion.p className="ending-card__epilogue" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 1 }}>
              {ending.epilogue}
            </motion.p>
          )}
          <div className="ending-card__actions">
            <button type="button" className={`cmd ${variant === 'abyss' ? '' : 'cmd--paper'}`} onClick={() => navigate('story')}>
              {site.endings.restart}
            </button>
            <button type="button" className={`cmd ${variant === 'abyss' ? '' : 'cmd--paper'}`} onClick={() => navigate('endings')}>
              {site.endings.toList}
            </button>
            <button type="button" className={`cmd ${variant === 'abyss' ? '' : 'cmd--paper'}`} onClick={() => navigate('title')}>
              {site.endings.toTitle}
            </button>
          </div>
        </Panel>
      </motion.div>
    </div>
  );
}
