import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { characters } from '../../data/characters.js';
import { backgrounds } from '../../data/backgrounds.js';
import { settings } from '../../data/settings.js';
import { site } from '../../data/site.js';
import { useStoryEngine } from '../../hooks/useStoryEngine.js';
import { useTypewriter } from '../../hooks/useTypewriter.js';
import { playBgm, playSfx } from '../../utils/audio.js';
import { preloadImages } from '../../utils/assets.js';
import { themeStyle } from '../../utils/theme.js';
import Panel from '../common/Panel.jsx';
import SceneBackground from '../effects/SceneBackground.jsx';
import ScreenEffect from '../effects/ScreenEffect.jsx';
import Stage from '../character/Stage.jsx';
import Portrait from '../character/Portrait.jsx';
import StatusPanel from './StatusPanel.jsx';
import TextWindow from './TextWindow.jsx';
import BacklogPanel from './BacklogPanel.jsx';
import CGLayer from './CGLayer.jsx';

/**
 * 이야기 화면 전체를 조립합니다. 이야기 화면과 엔딩 화면이 함께 씁니다.
 * 창 배치는 site.js 의 layout, 색은 theme.js 를 따릅니다. (장면이나 대사에 theme 를 적으면 그때부터 바뀝니다)
 *
 *  ┌ 상태 ──┐┌──────── 장면 창 (배경 + 캐릭터 + 이벤트 그림) ──┐
 *  │ 명령   ││                                               │
 *  │ 얼굴   │└───────────────────────────────────────────────┘
 *  │        │┌──────── 대사 창 / 선택지 ───────────────────────┐
 *  └────────┘└───────────────────────────────────────────────┘
 *
 * 조작: 클릭·Space·Enter = 다음 대사 / 휠 위로·L = 기록 / A = 자동 / S = 빨리감기
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {object} props
 * @param {Record<string, object>} props.scenes 장면들 (story.js 의 scenes 와 같은 모양)
 * @param {string} props.start 시작할 장면 이름표
 * @param {object} [props.initialVariables] 기억할 숫자들의 처음 값
 * @param {(result: { type: string, id?: string }, variables: object) => void} [props.onEnd] 이야기가 끝났을 때 할 일
 * @param {Array<{ label: string, onClick: () => void }>} [props.commands] 명령 창에 더 넣을 버튼
 * @param {string | object} [props.theme] 처음 창 색 (장면·대사의 theme 가 있으면 그쪽을 씀)
 * @param {Array<object>} [props.statusFields] 상태 창에 보일 숫자 (안 주면 site.js 의 story.status)
 */
export default function VisualNovelPlayer({ scenes, start, initialVariables, onEnd, commands = [], theme, statusFields }) {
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

  /** 화면을 눌렀을 때: 글자가 찍히는 중이면 문장을 한 번에 다 보여 주고, 다 찍혔으면 다음 대사로 */
  const proceed = useCallback(() => {
    if (logOpen || state.phase !== 'line') return;
    if (skip) setSkip(false);
    if (!done) complete();
    else advance();
  }, [logOpen, state.phase, done, complete, advance, skip]);

  // 키보드: Space·Enter 다음 대사, L 기록, A 자동, S 빨리감기, Esc 기록 닫기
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

  // 자동 진행과 빨리감기: 대사가 다 찍히면 정해진 시간 뒤 다음 대사로 (시간은 settings.js)
  useEffect(() => {
    if ((!auto && !skip) || !done || logOpen || state.phase !== 'line') return undefined;
    const len = Array.from(line?.text || '').length;
    const delay = skip ? settings.skip.interval : settings.auto.baseDelay + len * settings.auto.perCharDelay;
    const t = setTimeout(advance, delay);
    return () => clearTimeout(t);
  }, [auto, skip, done, logOpen, state.phase, state.tick, line, advance]);

  // 선택지가 나오면 빨리감기를 끕니다 (선택지를 지나쳐 버리지 않게)
  useEffect(() => {
    if (state.phase !== 'line') setSkip(false);
  }, [state.phase]);

  // 배경음: 장면·대사에 적은 bgm 을 먼저 쓰고, 없으면 배경에 적은 bgm 을 씁니다
  const bgm = state.bgm !== undefined ? state.bgm : backgrounds[state.background]?.bgm;
  useEffect(() => playBgm(bgm), [bgm]);
  useEffect(() => {
    if (state.sfx) playSfx(state.sfx.path);
  }, [state.sfx]);

  // 이 장면에서 쓸 그림을 미리 불러와서, 캐릭터가 나올 때 깜빡이지 않게 합니다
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

  // 이야기가 끝나면 한 번만 알립니다 (그러면 엔딩 화면으로 넘어갑니다)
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
  // 버튼을 마우스로 누른 뒤 Space 를 치면 그 버튼이 또 눌리는 문제를 막습니다
  const noFocus = (e) => e.preventDefault();

  const layout = { side: 'left', sideWidth: 248, sidePanels: ['status', 'commands', 'portrait'], textHeight: 212, namePlate: 'inline', text: 'below', ...site.layout };
  const side = layout.side === 'none' ? [] : layout.sidePanels;

  const sidePanels = {
    status: <StatusPanel key="status" place={place} chapter={scene?.chapter} variables={state.variables} fields={statusFields} />,
    commands: (
      <Panel key="commands" title={site.story.commandTitle} className="vn-commands" pad>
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
    ),
    portrait: (
      <Panel key="portrait" title={portraitTitle} className="vn-portrait">
        <Portrait id={speaker} expression={portraitExpression} />
      </Panel>
    ),
  };

  // 옆 칸 없이 대사 창을 띄우면, 장면 창이 테두리·이름 띠 없이 메뉴 줄 아래를 꽉 채웁니다
  const full = side.length === 0 && layout.text === 'float';

  // 명령 창이 없으면 같은 버튼을 대사 창 맨 위 띠에 작은 글자로 둡니다
  const tools = side.includes('commands') ? undefined : (
    <span className="vn-tools">
      <button type="button" className="vn-tool" onMouseDown={noFocus} onClick={stop(() => setLogOpen(true))}>
        {site.ui.log}
      </button>
      <button type="button" className={`vn-tool ${auto ? 'is-on' : ''}`} aria-pressed={auto} onMouseDown={noFocus} onClick={stop(() => setAuto((v) => !v))}>
        {site.ui.auto}
      </button>
      <button type="button" className={`vn-tool ${skip ? 'is-on' : ''}`} aria-pressed={skip} onMouseDown={noFocus} onClick={stop(() => setSkip((v) => !v))}>
        {site.ui.skip}
      </button>
      {commands.map((c) => (
        <button type="button" key={c.label} className="vn-tool" onMouseDown={noFocus} onClick={stop(c.onClick)}>
          {c.label}
        </button>
      ))}
    </span>
  );

  return (
    <div
      className={`vn vn--side-${side.length ? layout.side : 'none'} vn--text-${layout.text === 'float' ? 'float' : 'below'} ${full ? 'vn--full' : ''} ${layout.textStyle === 'clear' ? 'vn--text-clear' : ''}`}
      style={{
        ...themeStyle(state.theme || theme),
        '--side-w': `${layout.sideWidth}px`,
        '--text-h': `${layout.textHeight}px`,
      }}
      onClick={proceed}
      onWheel={(e) => {
        if (e.deltaY < 0 && !logOpen && state.history.length) setLogOpen(true);
      }}
    >
      {side.length > 0 && <aside className="vn-side">{side.map((id) => sidePanels[id]).filter(Boolean)}</aside>}

      <Panel title={full ? undefined : place} extra={full ? undefined : scene?.chapter} className={`vn-scene ${full ? 'panel--bare' : ''}`}>
        <div key={shakeKey} className={`vn-scene__world ${shakeKey ? 'fx-shake' : ''}`}>
          <SceneBackground id={state.background} />
          <Stage stage={state.stage} speaker={speaker} />
          <CGLayer cg={state.cg} />
        </div>
        <ScreenEffect effect={state.effect} />
      </Panel>

      {/* 옆 칸이 없을 때 상태 상자를 장면 왼쪽 위에 띄움 (site.js 의 layout.statusFloat) */}
      {full && layout.statusFloat && (
        <StatusPanel place={place} chapter={scene?.chapter} variables={state.variables} fields={statusFields} floating />
      )}

      <TextWindow
        line={state.phase === 'end' ? undefined : line}
        shown={shown}
        done={done}
        choices={choices}
        onChoose={choose}
        namePlate={layout.namePlate}
        tools={tools}
      />

      <BacklogPanel open={logOpen} history={state.history} onClose={() => setLogOpen(false)} />
    </div>
  );
}
