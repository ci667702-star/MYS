import { useEffect, useState } from 'react';
import { resolveAsset } from '../../utils/assets.js';

/**
 * 그림이 없거나 경로가 틀려도 화면이 깨지지 않게 그림을 보여 줍니다.
 * data 파일에 적은 그림 위치를 그대로 넘기면 됩니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {object} props
 * @param {string | null | undefined} props.src 그림 위치 (src/assets 뒤부터)
 * @param {string} [props.alt] 그림이 안 보일 때나 화면 읽기 프로그램이 읽을 설명
 * @param {React.ReactNode} [props.fallback] 그림이 없을 때 대신 보여 줄 것 (없으면 아무것도 안 보임)
 * @param {string} [props.className] 꾸밈용 이름 (스타일 파일에서 씀)
 * @param {object} [props.style] 바로 적는 꾸밈
 */
export default function SafeImage({ src, alt = '', fallback = null, className, style, ...rest }) {
  const url = resolveAsset(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [url]);

  if (!url || failed) return fallback;
  return (
    <img
      src={url}
      alt={alt}
      className={className}
      style={style}
      draggable={false}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
