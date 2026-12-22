import { AnimatePresence, motion } from 'framer-motion';
import { useTransition } from '../../hooks/useTransition.js';

/**
 * 페이지가 바뀔 때 화면을 위에서 아래로 덮었다가 아래로 걷어 내는 막.
 * 색은 테마의 edge 색. 시간은 settings.js 의 transition.pageCurtain.
 */
export default function PageCurtain() {
  const { covering, curtainDuration } = useTransition();
  const d = curtainDuration / 2000;
  return (
    <AnimatePresence>
      {covering && (
        <motion.div
          className="page-curtain"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(100% 0 0 0)' }}
          transition={{ duration: d, ease: [0.6, 0, 0.4, 1] }}
          aria-hidden
        />
      )}
    </AnimatePresence>
  );
}
