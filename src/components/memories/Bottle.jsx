import { motion } from 'framer-motion';
import { bottleAuthors } from '../../data/memories.js';
import { settings } from '../../data/settings.js';
import SafeImage from '../common/SafeImage.jsx';
import BottleSVG from './BottleSVG.jsx';

/**
 * 편지 화면에 떠 있는 유리병 하나. 천천히 흔들리고, 누르면 편지가 열립니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {object} props
 * @param {object} props.bottle 이 병의 편지 내용 (memories.js)
 * @param {number} props.index 몇 번째 병인지 (나타나는 순서에 씀)
 * @param {{ x: number, y: number }} props.position 화면 속 자리 (왼쪽 위 0 ~ 오른쪽 아래 100)
 * @param {(bottle: object) => void} props.onOpen 병을 눌렀을 때 할 일
 */
export default function Bottle({ bottle, index, position, onOpen }) {
  const author = bottleAuthors[bottle.author] || {};
  const size = bottle.size ?? 1;
  const tilt = ((index * 47) % 30) - 15;

  return (
    <motion.button
      type="button"
      className="bottle"
      style={{ left: `${position.x}%`, top: `${position.y}%`, '--size': size, '--tilt': `${tilt}deg`, '--glass': author.glass, '--i': index }}
      initial={{ opacity: 0, y: 80, scale: 0.6 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ delay: 0.4 + index * settings.bottles.enterStagger, duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
      whileHover={{ scale: 1.08, y: -10 }}
      whileTap={{ scale: 0.96 }}
      onClick={() => onOpen(bottle)}
      aria-label={[author.label, bottle.title].filter(Boolean).join(', ')}
    >
      <span className="bottle__float">
        <SafeImage
          src={bottle.bottleImage}
          className="bottle__img"
          alt=""
          fallback={<BottleSVG glass={author.glass} paper={author.paper} uid={bottle.id} />}
        />
      </span>
      <span className="bottle__ripple" aria-hidden />
      <span className="bottle__tag">
        <small>{author.label}</small>
        {bottle.title}
      </span>
    </motion.button>
  );
}
