import { site } from '../../data/site.js';
import Panel from '../common/Panel.jsx';

/**
 * 스토리 화면 왼쪽 위 상태 창. site.js 의 story.status 에 적은 변수들을 보여 줍니다.
 *
 * @param {object} props
 * @param {string} props.place 현재 장소 이름
 * @param {string} [props.chapter] 장 이름
 * @param {object} props.variables 엔진 변수
 * @param {'sea' | 'abyss'} [props.variant]
 * @param {Array<object>} [props.fields] 보여 줄 변수 목록 (기본: site.story.status)
 */
export default function StatusPanel({ place, chapter, variables, variant = 'sea', fields: list = site.story.status }) {
  const fields = (list || []).filter((f) => !f.hidden);
  return (
    <Panel title={site.story.statusTitle} variant={variant} className="vn-status" pad>
      {chapter && <p className="vn-status__chapter">{chapter}</p>}
      <p className="vn-status__place">{place}</p>
      {fields.length > 0 && (
        <dl className="vn-status__fields">
          {fields.map((f) => {
            const value = Number(variables?.[f.var]) || 0;
            return (
              <div key={f.var} className="vn-status__row">
                <dt>{f.label}</dt>
                <dd>
                  {f.type === 'gauge' && f.max ? (
                    <span className="gauge" aria-label={`${value} / ${f.max}`}>
                      {Array.from({ length: f.max }, (_, i) => (
                        <i key={i} className={i < value ? 'is-on' : ''} />
                      ))}
                    </span>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      )}
    </Panel>
  );
}
