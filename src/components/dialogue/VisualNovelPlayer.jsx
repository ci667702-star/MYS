import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { characters } from '../../data/characters.js';
import { backgrounds } from '../../data/backgrounds.js';
import { settings } from '../../data/settings.js';
import { site } from '../../data/site.js';
import { useStoryEngine } from '../../hooks/useStoryEngine.js';
import { useTypewriter } from '../../hooks/useTypewriter.js';
import { playBgm, playSfx } from '../../utils/audio.js';
import { preloadImages } from '../../utils/assets.js';
import Panel from '../common/Panel.jsx';
import OceanBackground from '../effects/OceanBackground.jsx';
import ScreenEffect from '../effects/ScreenEffect.jsx';
import Stage from '../character/Stage.jsx';
import Portrait from '../character/Portrait.jsx';
import StatusPanel from './StatusPanel.jsx';
import TextWindow from './TextWindow.jsx';
import BacklogPanel from './BacklogPanel.jsx';
import CGLayer from './CGLayer.jsx';

/**
 * 비주얼 노벨 화면 전체를 조립한 컴포넌트. 스토리 화면과 엔딩 화면이 함께 씁니다.
 *
 *  ┌ 상태 창 ┐┌──────── 장면 창 (배경 + 캐릭터 + CG) ────────┐
 *  │ 명령    ││                                               │
 *  │ 메뉴    │└───────────────────────────────────────────────┘
 *  ┌ 초상화 ┐┌──────── 대사 창 / 선택지 ───────────────────────┐
 *  └────────┘└───────────────────────────────────────────────┘
 *
 * 조작: 클릭 / Space / Enter = 다음, 휠 위로·L = 기록, A = 자동, S = 빨리감기
 *
 * @param {object} props
 * @param {Record<string, object>} props.scenes 장면 데이터 (story.js 형식)
 * @param {string} props.start 시작 장면 id
 * @param {object} [props.initialVariables] 변수 초기값
 * @param {(result: { type: string, id?: string }, variables: object) => void} [props.onEnd] 끝났을 때
 * @param {Array<{ label: string, onClick: () => void }>} [props.commands] 명령 메뉴에 추가할 버튼
 * @param {'sea' | 'abyss'} [props.variant='sea'] 창 색 테마
 * @param {Array<object>} [props.statusFields] 상태 창에 보일 변수 (기본: site.story.status)
 */
export default function VisualNovelPlayer({ scenes, start, initialVariables, onEnd, commands = [], variant = 'sea', statusFields }) {
  const config = useMemo(() => ({ scenes, start, initialVariables }), [scenes, start, initialVariables]);
  const { state, scene, line, choices, advance, choose } = useStoryEngine(config);
  const [auto, setAuto] = useState(false);
  const [skip, setSkip] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  const charCount = useRef(0);

  const blip = line?.speaker ? characters[line.speaker]?.voiceBlip : null;
  const { shown, done, complete } = useTypewriter(line?.text || '', {
    resetKey: state.tick,
    instant: skip,
    onChar: blip
      ? () => {
          charCount.current += 1;
          if (charCount.current % 3 === 0) playSfx(blip, 0.25);
        }
      : undefined,
  });

  /** 클릭: 타이핑 중이면 전부 표시, 다 찍혔으면 다음 대사 */
  const proceed = useCallback(() => {
    if (logOpen || state.phase !== 'line') return;
    if (skip) setSkip(false);
    if (!done) complete();
    else advance();
  }, [logOpen, state.phase, done, complete, advance, skip]);

  // 키보드
  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const k = e.key.toLowerCase();
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        proceed();
      } else if (k === 'l') setLogOpen((v) => !v);
      else if (k === 'a') setAuto((v) => !v);
      else if (k === 's') setSkip((v) => !v);
      else if (e.key === 'Escape') setLogOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [proceed]);

  // 자동 진행 / 빨리감기
  useEffect(() => {
    if ((!auto && !skip) || !done || logOpen || state.phase !== 'line') return undefined;
    const len = Array.from(line?.text || '').length;
    const delay = skip ? settings.skip.interval : settings.auto.baseDelay + len * settings.auto.perCharDelay;
    const t = setTimeout(advance, delay);
    return () => clearTimeout(t);
  }, [auto, skip, done, logOpen, state.phase, state.tick, line, advance]);

  // 선택지에 도착하면 빨리감기 해제
  useEffect(() => {
    if (state.phase !== 'line') setSkip(false);
  }, [state.phase]);

  // 사운드: 장면/대사의 bgm 우선, 없으면 배경의 bgm
  const bgm = state.bgm !== undefined ? state.bgm : backgrounds[state.background]?.bgm;
  useEffect(() => playBgm(bgm), [bgm]);
  useEffect(() => {
    if (state.sfx) playSfx(state.sfx.path);
  }, [state.sfx]);

  // 이미지 미리 불러오기
  useEffect(() => {
    const sc = scenes[state.sceneId];
    if (!sc) return;
    const ids = new Set(Object.keys(state.stage));
    (sc.lines || []).forEach((l) => {
      if (l.speaker) ids.add(l.speaker);
      [l.enter].flat().filter(Boolean).forEach((e) => ids.add(typeof e === 'string' ? e : e.id));
    });
    const paths = [...ids].flatMap((id) => [
      ...Object.values(characters[id]?.standing || {}),
      ...Object.values(characters[id]?.face || {}),
    ]);
    (sc.lines || []).forEach((l) => l.cg && paths.push(l.cg));
    preloadImages(paths);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.sceneId, scenes]);

  // 끝났을 때 알리기
  const endedRef = useRef(false);
  useEffect(() => {
    if (state.phase === 'end' && state.result && !endedRef.current) {
      endedRef.current = true;
      onEnd?.(state.result, state.variables);
    }
  }, [state.phase, state.result, state.variables, onEnd]);

  const place = scene?.title || backgrounds[state.background]?.label || '';
  const speaker = state.phase === 'line' ? line?.speaker || null : null;
  const speakerOnStage = speaker ? state.stage[speaker] : null;
  const portraitExpression = (speaker && line?.expression) || speakerOnStage?.expression;
  const portraitTitle = speaker && !line?.name ? characters[speaker]?.name : line?.name || site.story.narratorTitle;
  const shakeKey = state.effect?.type === 'shake' ? state.effect.key : 0;

  const stop = (fn) => (e) => {
    e.stopPropagation();
    fn();
  };
  // 버튼이 포커스를 가져가면 Space 가 버튼을 눌러 버리므로, 마우스 클릭 시 포커스를 주지 않음
  const noFocus = (e) => e.preventDefault();

  return (
    <div
      className={`vn vn--${variant}`}
      onClick={proceed}
      onWheel={(e) => {
        if (e.deltaY < 0 && !logOpen && state.history.length) setLogOpen(true);
      }}
    >
      <aside className="vn-side">
        <StatusPanel place={place} chapter={scene?.chapter} variables={state.variables} variant={variant} fields={statusFields} />

        <Panel title={site.story.commandTitle} variant={variant} className="vn-commands" pad>
          <div className="vn-commands__grid">
            <button type="button" className="cmd" onMouseDown={noFocus} onClick={stop(() => setLogOpen(true))}>
              {site.ui.log}
            </button>
            <button type="button" onMouseDown={noFocus} className={`cmd ${auto ? 'is-on' : ''}`} aria-pressed={auto} onClick={stop(() => setAuto((v) => !v))}>
              {site.ui.auto}
            </button>
            <button type="button" onMouseDown={noFocus} className={`cmd ${skip ? 'is-on' : ''}`} aria-pressed={skip} onClick={stop(() => setSkip((v) => !v))}>
              {site.ui.skip}
            </button>
            {commands.map((c) => (
              <button type="button" key={c.label} className="cmd" onMouseDown={noFocus} onClick={stop(c.onClick)}>
                {c.label}
              </button>
            ))}
          </div>
        </Panel>

        <Panel title={portraitTitle} variant={variant} className="vn-portrait">
          <Portrait id={speaker} expression={portraitExpression} />
        </Panel>
      </aside>

      <Panel title={place} extra={scene?.chapter} variant={variant} className="vn-scene">
        <div key={shakeKey} className={`vn-scene__world ${shakeKey ? 'fx-shake' : ''}`}>
          <OceanBackground id={state.background} />
          <Stage stage={state.stage} speaker={speaker} />
          <CGLayer cg={state.cg} />
        </div>
        <ScreenEffect effect={state.effect} />
        {(auto || skip) && <span className="vn-scene__mode">{skip ? `▶▶ ${site.ui.skip}` : `▶ ${site.ui.auto}`}</span>}
      </Panel>

      <TextWindow line={state.phase === 'end' ? undefined : line} shown={shown} done={done} choices={choices} onChoose={choose} variant={variant} />

      <BacklogPanel open={logOpen} history={state.history} onClose={() => setLogOpen(false)} />
    </div>
  );
}
