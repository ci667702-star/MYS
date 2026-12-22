import { AnimatePresence, motion } from 'framer-motion';
import { useTransition } from '../../hooks/useTransition.js';

/**
 * 다른 화면으로 갈 때 화면을 위에서 아래로 가렸다가 걷어 내는 막.
 * 색은 테마의 edge 색, 시간은 settings.js 의 transition.pageCurtain 입니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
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
