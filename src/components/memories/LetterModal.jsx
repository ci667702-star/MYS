import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { bottleAuthors } from '../../data/memories.js';
import { characters } from '../../data/characters.js';
import { site } from '../../data/site.js';
import SafeImage from '../common/SafeImage.jsx';
import Panel from '../common/Panel.jsx';
import BottleSVG from './BottleSVG.jsx';

/**
 * 유리병을 열었을 때의 팝업. 병이 흔들리며 마개가 열리고, 종이 창(편지)이 펼쳐집니다.
 *
 * @param {object} props
 * @param {object | null} props.bottle 열린 병 (null 이면 닫힘)
 * @param {() => void} props.onClose
 */
export default function LetterModal({ bottle, onClose }) {
  useEffect(() => {
    if (!bottle) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [bottle, onClose]);

  const author = bottle ? bottleAuthors[bottle.author] || {} : {};
  const signName = author.character ? characters[author.character]?.name : author.label;

  return (
    <AnimatePresence>
      {bottle && (
        <motion.div
          className="modal-layer letter-layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { delay: 0.15 } }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            className="letter-layer__bottle"
            initial={{ scale: 0.5, y: 120, opacity: 0 }}
            animate={{ scale: [0.5, 1, 1, 1], y: [120, 0, 0, -40], rotate: [0, 0, -10, 10], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1, times: [0, 0.35, 0.65, 1] }}
          >
            <BottleSVG glass={author.glass} paper={author.paper} uid={`modal-${bottle.id}`} />
          </motion.div>

          <motion.div
            className="letter"
            style={{ '--paper': author.paper, '--paper-ink': author.ink }}
            initial={{ opacity: 0, scaleY: 0.04 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, scaleY: 0.04, transition: { duration: 0.2 } }}
            transition={{ delay: 0.8, duration: 0.35, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <Panel
              variant="paper"
              title={`${site.bottles.fromLabel} · ${author.label}`}
              extra={
                <button type="button" className="cmd cmd--paper cmd--small" onClick={onClose}>
                  {site.ui.close}
                </button>
              }
              scroll
              pad
            >
              {bottle.date && <p className="letter__date">{bottle.date}</p>}
              {bottle.title && <h2 className="letter__title">{bottle.title}</h2>}
              {bottle.image && <SafeImage src={bottle.image} className="letter__image" alt="" />}
              <p className="letter__body">{bottle.content}</p>
              {signName && <p className="letter__sign">— {signName}</p>}
            </Panel>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
