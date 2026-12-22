import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { characters } from '../../data/characters.js';
import { site } from '../../data/site.js';
import { getSpeakerName } from '../../hooks/useStoryEngine.js';
import Panel from '../common/Panel.jsx';

/**
 * 지나온 대사를 다시 볼 수 있는 기록 창. [기록] 버튼, L 키, 마우스 휠을 위로 굴리면 열립니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {object} props
 * @param {boolean} props.open 창이 열려 있는지
 * @param {Array<object>} props.history 지나온 대사와 고른 선택지 목록
 * @param {() => void} props.onClose 닫을 때 할 일
 */
export default function BacklogPanel({ open, history, onClose }) {
  const listRef = useRef(null);
  useEffect(() => {
    if (open && listRef.current) listRef.current.parentElement.scrollTop = 1e9;
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          <motion.div
            className="backlog"
            initial={{ scaleY: 0.1 }}
            animate={{ scaleY: 1 }}
            exit={{ scaleY: 0.1 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Panel
              title={site.ui.logTitle}
              extra={
                <button type="button" className="cmd cmd--small" onClick={onClose}>
                  {site.ui.close}
                </button>
              }
              scroll
              pad
            >
              <ol className="backlog__list" ref={listRef}>
                {history.length === 0 && <li className="backlog__empty">{site.ui.logEmpty}</li>}
                {history.map((item, i) =>
                  item.choice ? (
                    <li key={i} className="backlog__choice">
                      ▶ {item.text}
                    </li>
                  ) : (
                    <li key={i} className="backlog__item" style={{ '--c': characters[item.speaker]?.color }}>
                      {getSpeakerName(item, '', site.ui.unknownSpeaker) && (
                        <span className="backlog__name">【{getSpeakerName(item, '', site.ui.unknownSpeaker)}】</span>
                      )}
                      <p>{item.text}</p>
                    </li>
                  ),
                )}
              </ol>
            </Panel>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
