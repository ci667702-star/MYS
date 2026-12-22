import { themeStyle } from '../../utils/theme.js';

/**
 * 창 하나. 입체 테두리 + 타이틀 바 + 안쪽 본문으로 이루어집니다.
 * 화면의 거의 모든 칸(장면 창, 대사 창, 상태 창, 소개 창…)이 이 컴포넌트입니다.
 *
 * @param {object} props
 * @param {React.ReactNode} [props.title] 타이틀 바 글자 (비우면 타이틀 바 없음)
 * @param {React.ReactNode} [props.extra] 타이틀 바 오른쪽 작은 글자나 버튼
 * @param {string | object} [props.theme] 이 창만 다른 색으로: theme.js 의 테마 id 또는 색 객체
 * @param {boolean} [props.scroll=false] 본문이 넘치면 스크롤
 * @param {boolean} [props.pad=false] 본문 안쪽 여백
 * @param {string} [props.className] 바깥 창에 붙일 클래스
 * @param {string} [props.bodyClassName] 본문에 붙일 클래스
 * @param {object} [props.style]
 * @param {React.ReactNode} props.children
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
      {title != null && title !== '' && (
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
