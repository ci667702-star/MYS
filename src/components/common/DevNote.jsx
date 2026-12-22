/**
 * 개발 중(npm run dev)에만 보이는 작은 안내 쪽지. 배포본(npm run build)에는 나오지 않습니다.
 * 비어 있는 칸에 "어느 파일의 어디를 채우면 되는지" 알려 줄 때 씁니다.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children 안내 문구
 * @param {string} [props.className]
 */
export default function DevNote({ children, className = '' }) {
  if (!import.meta.env.DEV) return null;
  return <p className={`dev-note ${className}`}>{children}</p>;
}
