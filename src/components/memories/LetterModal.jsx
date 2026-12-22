import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { bottleAuthors } from '../../data/memories.js';
import { characters } from '../../data/characters.js';
import { site } from '../../data/site.js';
import SafeImage from '../common/SafeImage.jsx';
import BottleSVG from './BottleSVG.jsx';

/**
 * 유리병을 열었을 때의 팝업. 병이 가운데로 떠오른 뒤 마개가 열리고 편지가 펼쳐집니다.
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
          className="letter-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { delay: 0.2 } }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div className="letter-modal__bottle" initial={{ scale: 0.4, y: 120, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} transition={{ duration: 0.5 }}>
            <motion.div
              initial={{ rotate: 0, y: 0, opacity: 1 }}
              animate={{ rotate: [0, -8, 8, -4, 0], y: -30, opacity: 0 }}
              transition={{ duration: 0.9, times: [0, 0.2, 0.4, 0.6, 1], ease: 'easeInOut' }}
            >
              <BottleSVG glass={author.glass} paper={author.paper} uid={`modal-${bottle.id}`} />
            </motion.div>
          </motion.div>

          <motion.article
            className="letter"
            style={{ '--paper': author.paper, '--ink': author.ink, '--glass': author.glass }}
            initial={{ opacity: 0, scaleY: 0.05, y: 40 }}
            animate={{ opacity: 1, scaleY: 1, y: 0 }}
            exit={{ opacity: 0, scaleY: 0.05, y: 30, transition: { duration: 0.4 } }}
            transition={{ delay: 0.7, duration: 0.8, ease: [0.2, 0.9, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div
              className="letter__inner"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3, duration: 0.8 }}
            >
              <header className="letter__head">
                <span className="letter__from">
                  {site.bottles.fromLabel} · {author.label}
                </span>
                {bottle.date && <span className="letter__date">{bottle.date}</span>}
              </header>
              {bottle.title && <h2 className="letter__title">{bottle.title}</h2>}
              {bottle.image && <SafeImage src={bottle.image} className="letter__image" alt="" />}
              <p className="letter__body">{bottle.content}</p>
              {signName && <p className="letter__sign">— {signName}</p>}
              <button type="button" className="letter__close ui-text-button" onClick={onClose}>
                {site.ui.close}
              </button>
            </motion.div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
