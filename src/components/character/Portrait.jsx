import { AnimatePresence, motion } from 'framer-motion';
import { characters } from '../../data/characters.js';
import SafeImage from '../common/SafeImage.jsx';
import CharacterPlaceholder from './CharacterPlaceholder.jsx';

/**
 * 옆 칸 얼굴 창에 들어가는 그림.
 * 캐릭터에 얼굴 그림(face)이 있으면 그것을, 없으면 서 있는 그림의 얼굴 부분(faceCrop)을 확대해서 보여 줍니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {object} props
 * @param {string | null} props.id 캐릭터 이름표 (없으면 빈 창)
 * @param {string} [props.expression] 표정 이름
 */
export default function Portrait({ id, expression }) {
  const def = id ? characters[id] : null;
  const exp = expression || def?.defaultExpression || 'default';
  const face = def?.face?.[exp] || def?.face?.[def?.defaultExpression];
  const standing = def?.standing?.[exp] || def?.standing?.[def?.defaultExpression];
  const crop = { x: 50, y: 22, zoom: 1.8, ...(def?.faceCrop || {}) };
  const placeholder = def ? <CharacterPlaceholder name={def.name} color={def.color} /> : null;

  return (
    <div className="portrait">
      <AnimatePresence initial={false}>
        <motion.div
          key={`${id}-${exp}`}
          className="portrait__frame"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {!def ? null : face ? (
            <SafeImage src={face} className="portrait__face" alt="" fallback={placeholder} />
          ) : (
            <SafeImage
              src={standing}
              alt=""
              className="portrait__crop"
              style={{ transformOrigin: `${crop.x}% ${crop.y}%`, transform: `scale(${crop.zoom})`, objectPosition: `${crop.x}% ${crop.y}%` }}
              fallback={placeholder}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
