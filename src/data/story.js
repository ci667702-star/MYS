/**
 * ==================================================================
 *  story.js — 스토리 (장면 / 대사 / 선택지)
 * ==================================================================
 *  스토리는 장면(scene)들의 묶음이고, 장면은 대사(line) 목록입니다.
 *  장면끼리는 id(객체의 key)로 연결됩니다. 아래 두 장면은 동작 확인용 예시이니
 *  지우고 새로 쓰세요. 쓰는 법은 README 6~7장에 예제와 함께 있습니다.
 *
 *  ┌─ 장면(scene) ────────────────────────────────────────────────
 *  │ title        장면 창 타이틀 바에 보일 장소 이름 (없으면 배경 label)
 *  │ chapter      타이틀 바 오른쪽 작은 글씨
 *  │ background   배경 id (backgrounds.js)
 *  │ theme        창 색 테마 id (theme.js). 이 장면부터 바뀜
 *  │ characters   시작할 때 서 있는 캐릭터 [{ id, position, expression }]
 *  │              생략하면 앞 장면 그대로
 *  │ bgm          배경음 경로. null 이면 정지
 *  │ lines        대사 목록
 *  │
 *  │ 대사가 끝난 뒤 (셋 중 하나)
 *  │ choices      선택지
 *  │ next         다음 장면 id, 또는 조건 분기 배열
 *  │ ending       엔딩 id. 'auto' 라고 쓰면 endings.js 의 condition 으로 자동 결정
 *  └──────────────────────────────────────────────────────────────
 *
 *  ┌─ 대사(line) ─ text 외에는 전부 선택 ─────────────────────────
 *  │ speaker      말하는 캐릭터 id (없으면 나레이션)
 *  │ name         이름표를 직접 지정 (예: '???')
 *  │ text         대사
 *  │ expression   말하는 캐릭터의 표정
 *  │ expressions  여러 캐릭터 표정 한 번에 { char1: 'smile' }
 *  │ enter        등장 { id, position, expression } (배열 가능)
 *  │              position: 'far-left' | 'left' | 'center' | 'right' | 'far-right'
 *  │ exit         퇴장 'char1' 또는 ['char1', 'char2']
 *  │ move         이동 { id, position }
 *  │ background   배경 바꾸기
 *  │ theme        창 색 테마 바꾸기
 *  │ cg           화면 가득 이벤트 그림 (null 이면 닫기)
 *  │ effect       'shake' | 'flash' | 'dark' | 'ripple'
 *  │ bgm / sfx    배경음 바꾸기 / 효과음 한 번
 *  │ add / set    변수 바꾸기
 *  └──────────────────────────────────────────────────────────────
 *
 *  ┌─ 선택지(choice) ─────────────────────────────────────────────
 *  │ text     버튼 글자
 *  │ next     이동할 장면 id (또는 조건 분기 배열)
 *  │ ending   선택하자마자 엔딩으로 (엔딩 id 또는 'auto')
 *  │ add      숫자 변수 더하기  add: { score: 1 }
 *  │ set      변수 값 정하기    set: { met: true }
 *  │ if       조건이 맞을 때만 보임  if: (v) => v.score >= 2
 *  └──────────────────────────────────────────────────────────────
 *
 *  조건 분기: next 에 배열을 쓰면 위에서부터 처음 맞는 곳으로 갑니다.
 *    next: [
 *      { if: (v) => v.score >= 3, scene: 'good' },
 *      { if: (v) => v.met, ending: 'ending_a' },
 *      { scene: 'normal' },   // if 가 없으면 '그 외 전부'
 *    ]
 * ==================================================================
 */

/** 처음 시작할 장면 id */
export const storyStart = 'start';

/** 스토리에서 쓸 변수와 처음 값. 이름과 개수는 자유입니다. */
export const initialVariables = {
  score: 0,
};

export const scenes = {
  start: {
    background: 'sea',
    characters: [{ id: 'char1', position: 'left' }],
    lines: [
      { text: '첫 대사입니다. 화면을 누르면 다음 대사로 넘어갑니다.' },
      { speaker: 'char1', text: '캐릭터가 말하는 대사는 speaker 에 캐릭터 id 를 적습니다.' },
      {
        speaker: 'char2',
        enter: { id: 'char2', position: 'right' },
        text: '이 줄에서 캐릭터 2가 오른쪽에 등장했습니다.',
      },
      { text: '아래 선택지는 변수 score 를 바꿉니다.' },
    ],
    choices: [
      { text: 'score 를 1 올린다', add: { score: 1 }, next: 'end_check' },
      { text: '그대로 둔다', next: 'end_check' },
    ],
  },

  end_check: {
    lines: [{ text: '어떤 엔딩으로 갈지는 endings.js 에 적은 조건이 정합니다.' }],
    ending: 'auto',
  },
};
