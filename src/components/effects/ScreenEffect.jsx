import { AnimatePresence, motion } from 'framer-motion';

/**
 * 대사의 effect 값에 따라 화면 전체에 한 번 재생되는 효과.
 * (흔들림 'shake' 은 VisualNovelPlayer 가 화면 자체에 클래스를 붙여 처리합니다.)
 *
 * @param {object} props
 * @param {{ type: string, key: number } | null} props.effect 엔진 state.effect
 */
export default function ScreenEffect({ effect }) {
  return (
    <AnimatePresence>
      {effect?.type === 'flash' && (
        <motion.div
          key={`flash-${effect.key}`}
          className="screen-fx screen-fx--flash"
          initial={{ opacity: 0.95 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
      )}
      {effect?.type === 'dark' && (
        <motion.div
          key={`dark-${effect.key}`}
          className="screen-fx screen-fx--dark"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
        />
      )}
      {effect?.type === 'ripple' && (
        <motion.div
          key={`ripple-${effect.key}`}
          className="screen-fx screen-fx--ripple"
          initial={{ opacity: 0.8, scale: 0.2 }}
          animate={{ opacity: 0, scale: 2.4 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        />
      )}
    </AnimatePresence>
  );
}
