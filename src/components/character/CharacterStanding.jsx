import { AnimatePresence, motion } from 'framer-motion';
import { characters } from '../../data/characters.js';
import { settings } from '../../data/settings.js';
import SafeImage from '../common/SafeImage.jsx';
import CharacterPlaceholder from './CharacterPlaceholder.jsx';

/**
 * 캐릭터 id + 표정 이름으로 스탠딩 일러스트를 그립니다.
 * 표정이 바뀌면 이전 표정과 크로스페이드됩니다.
 * 이미지가 없으면 실루엣 대체 이미지를 보여 줍니다.
 *
 * @param {object} props
 * @param {string} props.id characters.js 의 캐릭터 id
 * @param {string} [props.expression] 표정 이름 (없으면 defaultExpression)
 * @param {string} [props.image] 표정 대신 직접 지정할 이미지 경로 (소개 화면용)
 * @param {string} [props.className]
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
