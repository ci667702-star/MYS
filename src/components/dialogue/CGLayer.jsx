import { AnimatePresence, motion } from 'framer-motion';
import { settings } from '../../data/settings.js';
import SafeImage from '../common/SafeImage.jsx';

/**
 * 대사에 cg 를 적으면 화면을 가득 덮는 이벤트 그림을 띄웁니다.
 * 그림 파일이 없으면 적어 둔 위치를 보여 주는 안내 칸이 대신 나옵니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {object} props
 * @param {string | null} props.cg 그림 위치 (없으면 그림을 닫음)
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
