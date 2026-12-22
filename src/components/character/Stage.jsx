import { AnimatePresence, motion } from 'framer-motion';
import { characters } from '../../data/characters.js';
import { settings } from '../../data/settings.js';
import CharacterStanding from './CharacterStanding.jsx';

/** 자리 이름마다 화면 왼쪽에서 얼마나 떨어져 설지 (0 = 왼쪽 끝, 100 = 오른쪽 끝) */
const POSITION_X = {
  'far-left': 14,
  left: 28,
  center: 50,
  right: 72,
  'far-right': 86,
};

/**
 * 장면 위에 캐릭터들을 세웁니다. 등장, 퇴장, 자리 옮기기를 움직임으로 보여 주고,
 * 말하는 사람이 아닌 캐릭터는 조금 어둡게 해서 누가 말하는지 알기 쉽게 합니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {object} props
 * @param {Record<string, { position: string, expression: string, order: number }>} props.stage 지금 서 있는 캐릭터들과 자리
 * @param {string | null} props.speaker 지금 말하는 캐릭터 이름표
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
              initial={{ opacity: 0, left: `${x}%`, x: fromSide }}
              animate={{ opacity: 1, left: `${x}%`, x: 0 }}
              exit={{ opacity: 0, transition: { duration: d * 0.6 } }}
              transition={{ duration: d, ease: [0.25, 0.8, 0.25, 1] }}
            >
              <div className={def.float ? 'stage__bob' : undefined}>
                <CharacterStanding id={id} expression={info.expression} />
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
