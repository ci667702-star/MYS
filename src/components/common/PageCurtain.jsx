import { AnimatePresence, motion } from 'framer-motion';
import { useTransition } from '../../hooks/useTransition.js';

/**
 * 페이지가 바뀔 때 화면을 덮었다 걷히는 물결 커튼.
 * useTransition 의 covering 값에 따라 자동으로 움직입니다.
 */
export default function PageCurtain() {
  const { covering, curtainDuration } = useTransition();
  const d = curtainDuration / 2000;
  return (
    <AnimatePresence>
      {covering && (
        <motion.div
          className="page-curtain"
          initial={{ y: '130%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-130%' }}
          transition={{ duration: d, ease: [0.7, 0, 0.3, 1] }}
          aria-hidden
        >
          <svg className="page-curtain__wave page-curtain__wave--top" viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0 60 C240 0 480 120 720 60 C960 0 1200 120 1440 60 L1440 120 L0 120Z" />
          </svg>
          <div className="page-curtain__glow" />
          <svg className="page-curtain__wave page-curtain__wave--bottom" viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0 60 C240 0 480 120 720 60 C960 0 1200 120 1440 60 L1440 0 L0 0Z" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
