import Panel from './Panel.jsx';

/**
 * 바탕화면 위에 떠 있는 창. 맨 위 이름 띠를 마우스로 끌면 옮겨집니다.
 * 관계 화면에서 씁니다. 처음 자리와 크기는 src/data/relationship.js 의 windows 에서 정합니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {object} props
 * @param {React.ReactNode} props.title 이름 띠에 적을 글자
 * @param {{ x: number, y: number, w: number, h: number }} props.rect 자리와 크기 (화면 점 단위)
 * @param {number} [props.z] 겹쳤을 때의 순서. 클수록 위
 * @param {boolean} [props.movable=true] 끌어서 옮길 수 있는지
 * @param {(pos: { x: number, y: number }) => void} [props.onMove] 옮겨졌을 때 할 일
 * @param {() => void} [props.onFocus] 창을 눌렀을 때 할 일 (맨 위로 올리기)
 * @param {React.ReactNode} props.children 창 안의 내용
 */
export default function FloatWindow({ title, rect, z = 1, movable = true, onMove, onFocus, className = '', children, ...rest }) {
  const onPointerDown = (e) => {
    onFocus?.();
    if (!movable || e.button !== 0 || !e.target.closest('.panel__bar')) return;
    e.preventDefault();

    // 게임 화면이 브라우저 크기에 맞춰 늘거나 줄어 있으니, 마우스가 움직인 거리를 그 배율로 나눕니다
    const area = e.currentTarget.parentElement;
    const scale = area.getBoundingClientRect().width / area.offsetWidth || 1;
    const startX = e.clientX;
    const startY = e.clientY;

    const move = (ev) => {
      const x = rect.x + (ev.clientX - startX) / scale;
      const y = rect.y + (ev.clientY - startY) / scale;
      // 창이 화면 밖으로 완전히 나가지 않게 막습니다
      onMove?.({
        x: Math.round(Math.min(Math.max(x, 60 - rect.w), area.offsetWidth - 60)),
        y: Math.round(Math.min(Math.max(y, 0), area.offsetHeight - 24)),
      });
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  return (
    <Panel
      title={title}
      className={`float-window ${movable ? 'float-window--movable' : ''} ${className}`}
      style={{ left: rect.x, top: rect.y, width: rect.w, height: rect.h, zIndex: z }}
      onPointerDown={onPointerDown}
      {...rest}
    >
      {children}
    </Panel>
  );
}
