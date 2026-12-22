import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

/**
 * 스크롤해서 화면에 들어오면 아래에서 떠오르듯 나타나는 래퍼.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {number} [props.delay=0] 나타나기 전 지연 (초)
 * @param {number} [props.y=40] 떠오르는 거리 (px)
 * @param {string} [props.as='div'] 감쌀 태그 이름
 * @param {string} [props.className]
 */
export default function Reveal({ children, delay = 0, y = 40, as = 'div', className, ...rest }) {
  const reduced = useReducedMotion();
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: reduced ? 0.3 : 1.1, delay, ease: [0.2, 0.7, 0.2, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
