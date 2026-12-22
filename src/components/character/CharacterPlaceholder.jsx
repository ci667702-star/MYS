/**
 * 캐릭터 그림이 아직 없을 때 대신 보여 주는 사람 모양.
 * 캐릭터 색으로 칠한 단순한 모양 위에 이름이 적힙니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {object} props
 * @param {string} [props.name] 모양 위에 적을 이름
 * @param {string} [props.color] 모양 색 (없으면 테마의 흐린 글자 색)
 * @param {string} [props.expression] 표정 이름 (작업 중에만 작게 보임)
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
