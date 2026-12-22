import { useCallback, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { endings } from '../data/endings.js';
import { site } from '../data/site.js';
import { useTransition } from '../hooks/useTransition.js';
import VisualNovelPlayer from '../components/dialogue/VisualNovelPlayer.jsx';
import OceanBackground from '../components/effects/OceanBackground.jsx';
import SafeImage from '../components/common/SafeImage.jsx';

/**
 * 엔딩 화면. 1) 엔딩 대사를 비주얼 노벨로 재생 → 2) 엔딩 카드(일러스트 + 제목 + 에필로그)
 * 어떤 엔딩을 보여 줄지는 주소(#/ending/end01)의 id 로 정해집니다.
 *
 * @param {{ param: string | null }} props param = 엔딩 id
 */
export default function EndingPage({ param }) {
  const { navigate } = useTransition();
  const ending = endings[param];
  const [phase, setPhase] = useState('play');

  const scenes = useMemo(
    () =>
      ending
        ? { ending: { background: ending.background, characters: ending.characters || [], bgm: ending.bgm, lines: ending.lines || [] } }
        : {},
    [ending],
  );
  const onEnd = useCallback(() => setPhase('card'), []);

  if (!ending) {
    return (
      <main className="ending-page ending-page--missing">
        <OceanBackground id="abyss" />
        <div className="ending-card">
          <p className="ending-card__code">???</p>
          <button type="button" className="ui-pill" onClick={() => navigate('endings')}>
            {site.ui.back}
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className={`ending-page ending-page--${ending.theme || 'tide'}`}>
      {phase === 'play' && <VisualNovelPlayer scenes={scenes} start="ending" onEnd={onEnd} className="vn--ending" />}

      <AnimatePresence>
        {phase === 'card' && (
          <motion.section
            className="ending-final"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6 }}
          >
            <OceanBackground id={ending.background} />
            <SafeImage src={ending.illustration} className="ending-final__illust" alt="" />
            <div className="ending-final__veil" />

            <div className="ending-card">
              <motion.p
                className="ending-card__code"
                initial={{ opacity: 0, letterSpacing: '0.2em' }}
                animate={{ opacity: 1, letterSpacing: '0.6em' }}
                transition={{ delay: 0.6, duration: 2 }}
              >
                {ending.code}
              </motion.p>
              <motion.h1
                className="ending-card__title"
                initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 1.2, duration: 1.6 }}
              >
                {ending.title}
              </motion.h1>
              {ending.subtitle && (
                <motion.p className="ending-card__sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1.2 }}>
                  {ending.subtitle}
                </motion.p>
              )}
              {ending.epilogue && (
                <motion.p className="ending-card__epilogue" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8, duration: 1.6 }}>
                  {ending.epilogue}
                </motion.p>
              )}
              <motion.div className="ending-card__actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.6, duration: 1 }}>
                <button type="button" className="ui-pill" onClick={() => navigate('story')}>
                  {site.endings.restart}
                </button>
                <button type="button" className="ui-pill ui-pill--ghost" onClick={() => navigate('endings')}>
                  {site.endings.toList}
                </button>
                <button type="button" className="ui-pill ui-pill--ghost" onClick={() => navigate('title')}>
                  {site.endings.toTitle}
                </button>
              </motion.div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
