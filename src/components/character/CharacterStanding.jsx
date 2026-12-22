import { AnimatePresence, motion } from 'framer-motion';
import { characters } from '../../data/characters.js';
import { settings } from '../../data/settings.js';
import SafeImage from '../common/SafeImage.jsx';
import CharacterPlaceholder from './CharacterPlaceholder.jsx';

/**
 * 캐릭터의 서 있는 그림을 표정에 맞춰 보여 줍니다.
 * 표정이 바뀌면 앞 표정과 자연스럽게 겹쳐지며 바뀌고, 그림이 없으면 사람 모양을 대신 보여 줍니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {object} props
 * @param {string} props.id 캐릭터 이름표 (characters.js)
 * @param {string} [props.expression] 표정 이름 (없으면 그 캐릭터의 기본 표정)
 * @param {string} [props.image] 표정 대신 쓸 그림 위치 (인물 화면에서 씀)
 * @param {string} [props.className] 꾸밈용 이름 (스타일 파일에서 씀)
 */
export default function CharacterStanding({ id, expression, image, className = '' }) {
  const def = characters[id] || {};
  const exp = expression || def.defaultExpression || 'default';
  const standing = def.standing || {};
  const src = image || standing[exp] || standing[def.defaultExpression] || null;
  const placeholder = <CharacterPlaceholder name={def.name || id} color={def.color} expression={exp} />;

  return (
    <div className={`char-standing ${className}`}>
      <AnimatePresence initial={false}>
        <motion.div
          key={src || `ph-${exp}`}
          className="char-standing__frame"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: settings.transition.expressionFade }}
        >
          <SafeImage src={src} alt={`${def.name || id} ${exp}`} className="char-standing__img" fallback={placeholder} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
