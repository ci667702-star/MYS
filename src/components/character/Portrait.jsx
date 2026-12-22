import { AnimatePresence, motion } from 'framer-motion';
import { characters } from '../../data/characters.js';
import SafeImage from '../common/SafeImage.jsx';
import CharacterPlaceholder from './CharacterPlaceholder.jsx';

/**
 * 초상화(얼굴) 창 내용. 캐릭터의 face 이미지가 있으면 그것을, 없으면
 * 스탠딩 이미지의 얼굴 부분(faceCrop)을 확대해 보여 줍니다.
 *
 * @param {object} props
 * @param {string | null} props.id 캐릭터 id (null 이면 빈 창)
 * @param {string} [props.expression] 표정 이름
 */
export default function Portrait({ id, expression }) {
  const def = id ? characters[id] : null;
  const exp = expression || def?.defaultExpression || 'default';
  const face = def?.face?.[exp] || def?.face?.[def?.defaultExpression];
  const standing = def?.standing?.[exp] || def?.standing?.[def?.defaultExpression];
  const crop = { x: 50, y: 25, zoom: 2.4, ...(def?.faceCrop || {}) };

  return (
    <div className="portrait" style={{ '--c': def?.color || 'var(--c-aqua)' }}>
      <AnimatePresence initial={false}>
        <motion.div
          key={`${id}-${exp}`}
          className="portrait__frame"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {!def ? (
            <div className="portrait__empty" aria-hidden>
              <span />
            </div>
          ) : face ? (
            <SafeImage src={face} className="portrait__face" alt="" fallback={<CharacterPlaceholder name={def.name} color={def.color} />} />
          ) : (
            <SafeImage
              src={standing}
              alt=""
              className="portrait__crop"
              style={{ transformOrigin: `${crop.x}% ${crop.y}%`, transform: `scale(${crop.zoom})`, objectPosition: `${crop.x}% ${crop.y}%` }}
              fallback={<CharacterPlaceholder name={def.name} color={def.color} />}
            />
          )}
        </motion.div>
      </AnimatePresence>
      <div className="portrait__scan" aria-hidden />
    </div>
  );
}
