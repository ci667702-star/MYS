import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { characters } from '../../data/characters.js';
import { site } from '../../data/site.js';
import { getSpeakerName } from '../../hooks/useStoryEngine.js';

/**
 * 지나온 대사를 다시 볼 수 있는 기록(LOG) 패널.
 *
 * @param {object} props
 * @param {boolean} props.open
 * @param {Array<object>} props.history 엔진 state.history
 * @param {() => void} props.onClose
 */
export default function BacklogPanel({ open, history, onClose }) {
  const listRef = useRef(null);
  useEffect(() => {
    if (open && listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="backlog"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          <motion.div
            className="backlog__panel"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <header className="backlog__head">
              <h2>{site.ui.logTitle}</h2>
              <button type="button" className="ui-text-button" onClick={onClose}>
                {site.ui.close}
              </button>
            </header>
            <ol className="backlog__list" ref={listRef}>
              {history.length === 0 && <li className="backlog__empty">{site.ui.logEmpty}</li>}
              {history.map((item, i) =>
                item.choice ? (
                  <li key={i} className="backlog__choice">▸ {item.text}</li>
                ) : (
                  <li key={i} className="backlog__item" style={{ '--c': characters[item.speaker]?.color }}>
                    <span className="backlog__name">{getSpeakerName(item, '', site.ui.unknownSpeaker)}</span>
                    <p>{item.text}</p>
                  </li>
                ),
              )}
            </ol>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
