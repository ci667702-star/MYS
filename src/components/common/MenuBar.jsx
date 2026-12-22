import { site } from '../../data/site.js';
import { useTransition } from '../../hooks/useTransition.js';
import SoundToggle from './SoundToggle.jsx';

/**
 * 게임 화면 맨 위의 메뉴 줄. site.js 의 menu 에 적은 대로 만들어집니다.
 * 메뉴마다 단축키 글자에 밑줄이 그어지고, Alt 를 누른 채 그 글자를 누르면 이동합니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 */
export default function MenuBar() {
  const { route, navigate } = useTransition();
  return (
    <nav className="menubar" onClick={(e) => e.stopPropagation()}>
      <button type="button" className="menubar__home" onClick={() => navigate('title')}>
        <PixelDisk />
        {site.title.main}
      </button>
      {site.menu.map((m) => (
        <button
          type="button"
          key={m.page}
          className={`menubar__item ${route.page === m.page ? 'is-active' : ''}`}
          onClick={() => navigate(m.page)}
          aria-keyshortcuts={m.key ? `Alt+${m.key}` : undefined}
        >
          {m.label}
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

/** 제목 왼쪽의 작은 픽셀 플로피 디스크 아이콘 */
function PixelDisk() {
  return (
    <svg className="menubar__icon" viewBox="0 0 12 12" width="20" height="20" shapeRendering="crispEdges" aria-hidden>
      <path fill="currentColor" d="M0 0h10l2 2v10H0z" />
      <path fill="var(--bar)" d="M3 1h5v3H3zM2 7h8v4H2z" />
      <path fill="currentColor" d="M6 1h1v2H6zM3 8h6v1H3z" />
    </svg>
  );
}
