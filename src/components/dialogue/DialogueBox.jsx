import { AnimatePresence, motion } from 'framer-motion';
import { characters } from '../../data/characters.js';
import { site } from '../../data/site.js';
import { getSpeakerName } from '../../hooks/useStoryEngine.js';

/**
 * 비주얼 노벨 대화창. 이름표 + 타이핑된 대사 + 다음 표시(▼)를 그립니다.
 * 타이핑 로직은 부모(VisualNovelPlayer)가 useTypewriter 로 관리합니다.
 *
 * @param {object} props
 * @param {object | undefined} props.line 현재 대사 데이터
 * @param {string} props.shown 지금까지 찍힌 글자
 * @param {boolean} props.done 타이핑이 끝났는지
 * @param {boolean} [props.hidden] 선택지가 나올 때 등 대화창 숨김
 */
export default function DialogueBox({ line, shown, done, hidden = false }) {
  const name = getSpeakerName(line, site.ui.narrator, site.ui.unknownSpeaker);
  const color = line?.speaker && !line?.name ? characters[line.speaker]?.color : undefined;
  const isNarration = !line?.speaker && !line?.name;

  return (
    <AnimatePresence>
      {!hidden && line && (
        <motion.div
          className={`dialogue ${isNarration ? 'dialogue--narration' : ''}`}
          style={{ '--speaker-color': color || 'var(--c-aqua)' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="dialogue__glass" aria-hidden>
            <span className="dialogue__shine" />
          </div>
          <AnimatePresence mode="wait">
            {name && (
              <motion.div
                key={name}
                className="dialogue__name"
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.3 }}
              >
                <span>{name}</span>
              </motion.div>
            )}
          </AnimatePresence>
          <p className="dialogue__text" aria-live="polite">
            {shown}
            {!done && <span className="dialogue__caret" aria-hidden />}
          </p>
          <span className={`dialogue__next ${done ? 'is-visible' : ''}`} aria-label={site.ui.clickToContinue}>
            <i />
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
