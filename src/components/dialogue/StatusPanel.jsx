import { site } from '../../data/site.js';
import Panel from '../common/Panel.jsx';

/**
 * 이야기 화면의 상태 창. 지금 장소와, site.js 의 story.status 에 적은 숫자들을 보여 줍니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {object} props
 * @param {string} props.place 지금 장소 이름
 * @param {string} [props.chapter] 장 이름 (장면의 chapter)
 * @param {object} props.variables 지금 기억하고 있는 숫자들
 * @param {Array<object>} [props.fields] 보여 줄 숫자 목록 (안 주면 site.js 의 story.status)
 */
export default function StatusPanel({ place, chapter, variables, fields: list = site.story.status }) {
  const fields = (list || []).filter((f) => !f.hidden);
  return (
    <Panel title={site.story.statusTitle} className="vn-status" pad>
      {chapter && <p className="vn-status__chapter">{chapter}</p>}
      <p className="vn-status__place">{place}</p>
      {fields.length > 0 && (
        <dl className="vn-status__fields">
          {fields.map((f) => {
            const raw = variables?.[f.var];
            const value = Number(raw) || 0;
            return (
              <div key={f.var} className="vn-status__row">
                <dt>{f.label}</dt>
                <dd>
                  {f.type === 'gauge' && f.max ? (
                    <span className="gauge" role="meter" aria-valuenow={value} aria-valuemin={0} aria-valuemax={f.max}>
                      {Array.from({ length: f.max }, (_, i) => (
                        <i key={i} className={i < value ? 'is-on' : ''} />
                      ))}
                    </span>
                  ) : f.type === 'text' ? (
                    String(raw ?? '')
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
