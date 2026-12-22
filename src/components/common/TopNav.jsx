import { motion } from 'framer-motion';
import { site } from '../../data/site.js';
import { useTransition } from '../../hooks/useTransition.js';
import SoundToggle from './SoundToggle.jsx';

/**
 * 상단 메뉴. site.js 의 menu 배열로 자동 생성됩니다.
 *
 * @param {object} props
 * @param {'default' | 'minimal'} [props.variant='default'] minimal 은 스토리 화면용(메뉴 숨김)
 * @param {React.ReactNode} [props.extra] 오른쪽에 추가로 넣을 버튼
 */
export default function TopNav({ variant = 'default', extra = null }) {
  const { route, navigate } = useTransition();
  return (
    <motion.header
      className={`top-nav top-nav--${variant}`}
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      onClick={(e) => e.stopPropagation()}
    >
      <button type="button" className="top-nav__home" onClick={() => navigate('title')}>
        <span className="top-nav__mark" aria-hidden />
        {site.title.main}
      </button>
      {variant === 'default' && (
        <nav className="top-nav__menu">
          {site.menu.map((item) => (
            <button
              type="button"
              key={item.page}
              className={`top-nav__link ${route.page === item.page ? 'is-active' : ''}`}
              onClick={() => navigate(item.page)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
      <div className="top-nav__tools">
        {extra}
        <SoundToggle />
      </div>
    </motion.header>
  );
}
