/**
 * ==================================================================
 *  story.js — 스토리 (장면 / 대사 / 선택지)
 * ==================================================================
 *  스토리는 "장면(scene)"의 묶음이고, 장면은 "대사(line)"의 목록입니다.
 *  모든 장면은 id(객체의 key)로 연결됩니다.
 *
 *  ┌─ 장면(scene) 필드 ───────────────────────────────────────────
 *  │ title        (선택) 장면 창 타이틀 바에 표시할 장소/장면 이름
 *  │              (없으면 배경의 label 이 표시됨)
 *  │ chapter      (선택) 타이틀 바 오른쪽 작은 글씨 (예: '제1장')
 *  │ background   장면 시작 배경 id (backgrounds.js)
 *  │ characters   장면 시작 시 무대에 서 있는 캐릭터
 *  │              [{ id: 'girl', position: 'left', expression: 'smile' }]
 *  │              (생략하면 이전 장면의 무대를 그대로 이어받음)
 *  │ bgm          (선택) 배경음 경로. null 이면 정지, 생략하면 이전 음악 유지
 *  │ lines        대사 목록 (아래 참고)
 *  │
 *  │ 대사가 모두 끝난 뒤 어디로 갈지 — 셋 중 하나를 적습니다
 *  │ choices      선택지 목록 → 플레이어가 고름
 *  │ next         다음 장면 id (문자열) 또는 조건 분기 배열 (아래 참고)
 *  │ ending       바로 엔딩으로 이동: 'end01' 등 endings.js 의 id
 *  └──────────────────────────────────────────────────────────────
 *
 *  ┌─ 대사(line) 필드 ─ text 외에는 전부 선택 ─────────────────────
 *  │ speaker      말하는 캐릭터 id. 생략하면 나레이션
 *  │ name         이름표를 직접 지정 (예: '???'). speaker 이름보다 우선
 *  │ text         대사 내용
 *  │ expression   speaker 의 표정을 바꿈 (characters.js 의 standing 이름)
 *  │ enter        캐릭터 등장: { id, position, expression } 또는 그 배열
 *  │              position: 'far-left' | 'left' | 'center' | 'right' | 'far-right'
 *  │ exit         캐릭터 퇴장: 'girl' 또는 ['girl', 'mermaid']
 *  │ move         위치 이동: { id: 'girl', position: 'center' }
 *  │ expressions  여러 캐릭터 표정 동시 변경: { girl: 'blush', mermaid: 'smile' }
 *  │ background   배경을 바꿈 (페이드 전환)
 *  │ cg           화면 전체에 이벤트 일러스트 표시 (경로). null 이면 닫기
 *  │ effect       화면 효과: 'shake' | 'flash' | 'dark' | 'ripple'
 *  │ bgm / sfx    배경음 변경 / 효과음 1회 재생 (경로)
 *  │ set / add    변수 변경 (아래 '변수' 참고)
 *  └──────────────────────────────────────────────────────────────
 *
 *  ┌─ 선택지(choice) 필드 ────────────────────────────────────────
 *  │ text     버튼 문구
 *  │ next     이동할 장면 id (또는 조건 분기 배열)
 *  │ ending   선택 즉시 엔딩으로 (next 대신)
 *  │ add      숫자 변수 더하기   예) add: { affection: 1 }
 *  │ set      변수 값 지정       예) set: { tookHand: true }
 *  │ if       이 조건을 만족할 때만 선택지가 보임  예) if: (v) => v.affection >= 2
 *  └──────────────────────────────────────────────────────────────
 *
 *  ┌─ 조건 분기 (next 에 배열을 쓰면 위에서부터 처음 맞는 것으로 이동) ─
 *  │ next: [
 *  │   { if: (v) => v.affection >= 2, ending: 'end01' },
 *  │   { if: (v) => v.fear >= 2,      scene: 'bad_route' },
 *  │   { ending: 'end02' },             // if 가 없으면 '그 외 전부'
 *  │ ]
 *  └──────────────────────────────────────────────────────────────
 *
 *  ※ 아래 내용은 레이아웃과 기능 확인용 더미 데이터입니다. 자유롭게 지우고 새로 쓰세요.
 * ==================================================================
 */

/** 스토리를 시작할 장면 id */
export const storyStart = 'prologue';

/** 스토리에서 쓸 변수와 처음 값. 선택지의 add / set 과 조건(if)에서 사용합니다. */
export const initialVariables = {
  affection: 0, // 호감
  fear: 0, // 두려움
};

export const scenes = {
  prologue: {
    title: '해변',
    chapter: 'PROLOGUE',
    background: 'shore',
    characters: [],
    lines: [
      { text: '[더미 나레이션] 이곳은 첫 장면입니다. 화면을 클릭하면 다음 대사로 넘어갑니다.' },
      { text: '대사는 src/data/story.js 에서 수정할 수 있습니다.' },
      {
        speaker: 'girl',
        enter: { id: 'girl', position: 'center', expression: 'default' },
        text: '[소녀 대사] 등장과 동시에 말하는 예시입니다.',
      },
      { speaker: 'girl', expression: 'surprised', effect: 'ripple', text: '[소녀 대사] 표정이 바뀌는 예시입니다.' },
      { name: '???', text: '[이름을 숨긴 대사] 이름표를 ??? 로 지정한 예시입니다.' },
    ],
    next: 'meet',
  },

  meet: {
    title: '얕은 바다',
    chapter: 'CHAPTER 1',
    background: 'sea_surface',
    characters: [{ id: 'girl', position: 'left', expression: 'default' }],
    lines: [
      { text: '[더미 나레이션] 장면이 바뀌면 배경이 부드럽게 전환됩니다.' },
      {
        speaker: 'mermaid',
        enter: { id: 'mermaid', position: 'right', expression: 'default' },
        effect: 'shake',
        text: '[인어 대사] 오른쪽에서 등장하며 화면이 흔들리는 예시입니다.',
      },
      { speaker: 'girl', expression: 'blush', text: '[소녀 대사] 대화 상대가 말하는 동안 다른 캐릭터는 살짝 어두워집니다.' },
      { speaker: 'mermaid', expression: 'smile', text: '[인어 대사] 이제 선택지가 나옵니다.' },
    ],
    choices: [
      { text: '[선택지 A] 호감 +1', add: { affection: 1 }, next: 'deep_talk' },
      { text: '[선택지 B] 두려움 +1', add: { fear: 1 }, next: 'deep_talk' },
    ],
  },

  deep_talk: {
    title: '심해',
    chapter: 'CHAPTER 2',
    background: 'deep_sea',
    lines: [
      { text: '[더미 나레이션] 선택한 결과는 변수에 기록됩니다.', effect: 'dark' },
      { speaker: 'mermaid', expression: 'dark', text: '[인어 대사] 심해 배경과 어두운 표정의 예시입니다.' },
      { speaker: 'girl', expression: 'surprised', text: '[소녀 대사] 다음 선택지 중 하나는 호감이 1 이상일 때만 보입니다.' },
    ],
    choices: [
      { text: '[선택지 C] 호감 +1', add: { affection: 1 }, next: 'final' },
      { text: '[선택지 D] 두려움 +1', add: { fear: 1 }, next: 'final' },
      {
        text: '[호감 1 이상일 때만 보이는 선택지] 바로 END 01',
        if: (v) => v.affection >= 1,
        ending: 'end01',
      },
    ],
  },

  final: {
    title: '심연',
    chapter: 'CHAPTER 3',
    background: 'abyss',
    lines: [
      { exit: 'girl', text: '[더미 나레이션] 캐릭터가 퇴장하는 예시입니다.' },
      { move: { id: 'mermaid', position: 'center' }, speaker: 'mermaid', text: '[인어 대사] 가운데로 이동하는 예시입니다.' },
      { speaker: 'mermaid', text: '[인어 대사] 지금까지의 호감에 따라 엔딩이 결정됩니다. (호감 2 이상 → END 01, 그 외 → END 02)' },
    ],
    next: [
      { if: (v) => v.affection >= 2, ending: 'end01' },
      { ending: 'end02' },
    ],
  },
};
