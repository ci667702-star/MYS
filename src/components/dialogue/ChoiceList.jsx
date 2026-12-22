import { AnimatePresence, motion } from 'framer-motion';

/**
 * 선택지 버튼 목록. 하나를 고르면 onChoose(choice) 를 부릅니다.
 *
 * @param {object} props
 * @param {Array<{ text: string }>} props.choices 화면에 보일 선택지
 * @param {(choice: object) => void} props.onChoose
 */
export default function ChoiceList({ choices, onChoose }) {
  return (
    <AnimatePresence>
      {choices.length > 0 && (
        <motion.div
          className="choices"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
          onClick={(e) => e.stopPropagation()}
        >
          {choices.map((choice, i) => (
            <motion.button
              type="button"
              key={`${choice.text}-${i}`}
              className="choices__item"
              initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.15 + i * 0.12, duration: 0.6, ease: 'easeOut' }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onChoose(choice)}
            >
              <span className="choices__index">{String(i + 1).padStart(2, '0')}</span>
              <span className="choices__text">{choice.text}</span>
            </motion.button>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
