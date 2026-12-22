import { AnimatePresence, motion } from 'framer-motion';
import { settings } from '../../data/settings.js';
import SafeImage from '../common/SafeImage.jsx';

/**
 * 대사의 cg 값이 있으면 화면 전체에 이벤트 일러스트를 띄웁니다.
 * 이미지 파일이 없으면 경로를 적은 안내 패널이 대신 보입니다.
 *
 * @param {object} props
 * @param {string | null} props.cg 이미지 경로
 */
export default function CGLayer({ cg }) {
  return (
    <AnimatePresence>
      {cg && (
        <motion.div
          key={cg}
          className="cg-layer"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: settings.transition.cgFade }}
        >
          <SafeImage
            src={cg}
            className="cg-layer__img"
            fallback={<div className="cg-layer__missing">CG · {cg}</div>}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
