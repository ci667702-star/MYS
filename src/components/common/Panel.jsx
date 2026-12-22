/**
 * 레트로 미연시풍 액자 창. 타이틀 바 + 안쪽 본문으로 이루어집니다.
 * 화면의 거의 모든 칸(장면 창, 대사 창, 상태 창, 프로필 창…)이 이 컴포넌트입니다.
 *
 * @param {object} props
 * @param {React.ReactNode} [props.title] 타이틀 바 글자 (없으면 바를 숨김)
 * @param {React.ReactNode} [props.extra] 타이틀 바 오른쪽에 붙는 작은 글자/버튼
 * @param {'sea' | 'paper' | 'abyss'} [props.variant='sea'] 색 테마
 * @param {boolean} [props.scroll=false] 본문이 넘치면 스크롤
 * @param {boolean} [props.pad=false] 본문 안쪽 여백
 * @param {string} [props.className] 바깥 액자에 붙일 클래스
 * @param {string} [props.bodyClassName] 본문에 붙일 클래스
 * @param {object} [props.style]
 * @param {React.ReactNode} props.children
 */
export default function Panel({
  title,
  extra,
  variant = 'sea',
  scroll = false,
  pad = false,
  className = '',
  bodyClassName = '',
  style,
  children,
  ...rest
}) {
  return (
    <section className={`panel panel--${variant} ${className}`} style={style} {...rest}>
      {title != null && title !== '' && (
        <header className="panel__bar">
          <span className="panel__title">{title}</span>
          {extra != null && <span className="panel__extra">{extra}</span>}
        </header>
      )}
      <div className={`panel__body ${scroll ? 'panel__body--scroll' : ''} ${pad ? 'panel__body--pad' : ''} ${bodyClassName}`}>
        {children}
      </div>
    </section>
  );
}
