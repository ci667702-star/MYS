import { useLayoutEffect, useState } from 'react';
import { settings } from '../../data/settings.js';
import { baseThemeStyle } from '../../utils/theme.js';

/**
 * 고정 크기(기본 1280×800)의 "게임 창". 브라우저 크기에 맞춰 통째로 확대·축소됩니다.
 * 덕분에 모든 화면을 픽셀 단위로 배치할 수 있고, 어떤 화면에서도 같은 구도로 보입니다.
 * 사이트 기본 테마(theme.js)의 색도 여기서 깔립니다.
 *
 * @param {{ children: React.ReactNode }} props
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
