import { themeStyle } from '../../utils/theme.js';

/**
 * 창 하나. 입체 테두리, 맨 위 이름 띠, 안쪽 칸으로 이루어집니다.
 * 장면 창, 대사 창, 상태 창, 소개 창 등 화면의 거의 모든 칸이 이 창입니다.
 * 색은 theme.js 의 테마를 따릅니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {object} props
 * @param {React.ReactNode} [props.title] 이름 띠에 적을 글자 (비우면 띠가 없음)
 * @param {React.ReactNode} [props.extra] 이름 띠 오른쪽의 작은 글자나 버튼
 * @param {string | object} [props.theme] 이 창만 다른 색으로 칠할 때: 테마 이름 또는 직접 적은 색
 * @param {boolean} [props.scroll=false] 내용이 넘치면 위아래로 굴려 볼 수 있게
 * @param {boolean} [props.pad=false] 안쪽 칸에 여백을 줄지
 * @param {string} [props.className] 꾸밈용 이름 (스타일 파일에서 씀)
 * @param {string} [props.bodyClassName] 안쪽 칸의 꾸밈용 이름
 * @param {object} [props.style] 바로 적는 꾸밈
 * @param {React.ReactNode} props.children 창 안에 들어갈 내용
 */
export default function Panel({
  title,
  extra,
  theme,
  scroll = false,
  pad = false,
  className = '',
  bodyClassName = '',
  style,
  children,
  ...rest
}) {
  return (
    <section className={`panel ${className}`} style={{ ...themeStyle(theme), ...style }} {...rest}>
      {((title != null && title !== '') || (extra != null && extra !== '')) && (
        <header className="panel__bar">
          <span className="panel__title">{title}</span>
          {extra != null && extra !== '' && <span className="panel__extra">{extra}</span>}
        </header>
      )}
      <div className={`panel__body ${scroll ? 'panel__body--scroll' : ''} ${pad ? 'panel__body--pad' : ''} ${bodyClassName}`}>
        {children}
      </div>
    </section>
  );
}
