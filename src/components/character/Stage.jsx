import { AnimatePresence, motion } from 'framer-motion';
import { characters } from '../../data/characters.js';
import { settings } from '../../data/settings.js';
import CharacterStanding from './CharacterStanding.jsx';

/** 위치 이름 → 화면 가로 위치(%) */
const POSITION_X = {
  'far-left': 14,
  left: 28,
  center: 50,
  right: 72,
  'far-right': 86,
};

/**
 * 무대 위의 캐릭터들을 배치합니다. 등장 / 퇴장 / 위치 이동 / 말하는 사람 강조를 처리합니다.
 *
 * @param {object} props
 * @param {Record<string, { position: string, expression: string, order: number }>} props.stage 엔진 state.stage
 * @param {string | null} props.speaker 지금 말하는 캐릭터 id
 */
export default function Stage({ stage, speaker }) {
  const entries = Object.entries(stage).sort((a, b) => a[1].order - b[1].order);
  const d = settings.transition.characterEnter;

  return (
    <div className="stage">
      <AnimatePresence>
        {entries.map(([id, info]) => {
          const def = characters[id] || {};
          const x = POSITION_X[info.position] ?? 50;
          const fromSide = x < 50 ? -60 : x > 50 ? 60 : 0;
          const isSpeaking = speaker === id;
          const dimmed = speaker && !isSpeaking;
          return (
            <motion.div
              key={id}
              className={`stage__slot ${isSpeaking ? 'is-speaking' : ''} ${dimmed ? 'is-dimmed' : ''}`}
              style={{ '--scale': def.scale ?? 1, '--offset-y': `${def.offsetY ?? 0}%`, zIndex: isSpeaking ? 5 : 1 }}
              initial={{ opacity: 0, left: `${x}%`, x: fromSide, y: 30, filter: 'blur(8px)' }}
              animate={{ opacity: 1, left: `${x}%`, x: 0, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: 40, filter: 'blur(10px)', transition: { duration: d * 0.8 } }}
              transition={{ duration: d, ease: [0.25, 0.8, 0.25, 1] }}
            >
              <div className="stage__bob">
                <CharacterStanding id={id} expression={info.expression} />
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
