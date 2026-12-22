import { useLayoutEffect, useState } from 'react';
import { settings } from '../../data/settings.js';
import { baseThemeStyle } from '../../utils/theme.js';

/**
 * 게임 화면 전체를 담는 틀 (기본 가로 1280, 세로 800).
 * 브라우저 창 크기에 맞춰 통째로 늘어나고 줄어들어서, 어느 화면에서 봐도 배치가 똑같습니다.
 * 사이트 기본 색(theme.js 의 defaultTheme)도 여기서 칠합니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {{ children: React.ReactNode }} props 안에 들어갈 화면
 */
export default function GameWindow({ children }) {
  const { width, height } = settings.screen;
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / width, window.innerHeight / height));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [width, height]);

  return (
    <div className="gw-viewport" style={baseThemeStyle()}>
      <div className="gw" style={{ width, height, transform: `translate(-50%, -50%) scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}
