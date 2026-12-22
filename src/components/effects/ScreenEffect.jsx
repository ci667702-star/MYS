import { AnimatePresence, motion } from 'framer-motion';

/**
 * 대사에 effect 를 적으면 화면 전체에 한 번 나오는 효과 ('flash' 번쩍, 'dark' 어두워짐, 'ripple' 물결).
 * ('shake' 흔들림은 이야기 화면 쪽에서 따로 처리합니다)
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {object} props
 * @param {{ type: string, key: number } | null} props.effect 지금 낼 효과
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
