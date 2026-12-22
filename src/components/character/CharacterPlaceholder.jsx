/**
 * 스탠딩 이미지가 없을 때 보여 주는 빈 자리. 캐릭터 색의 단색 실루엣 + 이름.
 *
 * @param {object} props
 * @param {string} [props.name] 표시할 이름
 * @param {string} [props.color] 실루엣 색 (없으면 테마의 dim 색)
 * @param {string} [props.expression] 표정 이름 (개발 중에만 작게 표시)
 */
export default function CharacterPlaceholder({ name = '', color, expression }) {
  return (
    <div className="char-placeholder" style={color ? { '--c': color } : undefined}>
      <svg viewBox="0 0 300 600" preserveAspectRatio="xMidYMax meet" aria-hidden shapeRendering="crispEdges">
        <path d="M110 70h80v20h20v80h-20v20h-80v-20h-20v-80h20z M70 230h160v20h20v350h-200v-350h20z" />
      </svg>
      <span className="char-placeholder__label">
        {name}
        {import.meta.env.DEV && expression && <small>{expression}</small>}
      </span>
    </div>
  );
}
