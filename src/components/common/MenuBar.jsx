import { site } from '../../data/site.js';
import { useTransition } from '../../hooks/useTransition.js';
import SoundToggle from './SoundToggle.jsx';

/**
 * 게임 창 맨 위의 메뉴 바. site.js 의 menu 로 자동 생성됩니다.
 * 각 메뉴의 key(단축키 글자)는 밑줄로 표시되고 Alt + 글자로 이동할 수 있습니다.
 */
export default function MenuBar() {
  const { route, navigate } = useTransition();
  return (
    <nav className="menubar" onClick={(e) => e.stopPropagation()}>
      <button type="button" className="menubar__home" onClick={() => navigate('title')}>
        <img className="menubar__icon" src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" />
        {site.title.main}
      </button>
      {site.menu.map((m) => (
        <button
          type="button"
          key={m.page}
          className={`menubar__item ${route.page === m.page ? 'is-active' : ''}`}
          onClick={() => navigate(m.page)}
          title={m.label}
        >
          {m.desc}
          {m.key && (
            <>
              (<u>{m.key}</u>)
            </>
          )}
        </button>
      ))}
      <div className="menubar__tools">
        <SoundToggle />
      </div>
    </nav>
  );
}
