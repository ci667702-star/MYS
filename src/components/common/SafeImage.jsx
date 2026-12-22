import { useEffect, useState } from 'react';
import { resolveAsset } from '../../utils/assets.js';

/**
 * 이미지가 없거나 불러오기에 실패해도 화면이 깨지지 않는 <img>.
 * 데이터 파일의 경로 문자열을 그대로 넘기면 됩니다.
 *
 * @param {object} props
 * @param {string | null | undefined} props.src 데이터 파일 경로 (src/assets 기준)
 * @param {string} [props.alt] 대체 텍스트
 * @param {React.ReactNode} [props.fallback] 이미지가 없을 때 대신 보여 줄 요소 (없으면 아무것도 표시 안 함)
 * @param {string} [props.className]
 * @param {object} [props.style]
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
